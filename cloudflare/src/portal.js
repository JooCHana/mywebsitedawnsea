const base = '/portal';
const sections = [
  { path: base, title: '门户首页' },
  { path: base + '/notices', title: '通知公告' },
  { path: base + '/links', title: '常用入口' },
];

function panel(title, body, href) {
  return `<section class="panel">
    <header class="panel-heading"><h2>${title}</h2>${href ? `<a href="${href}" aria-label="查看${title}">查看全部</a>` : ''}</header>
    ${body}
  </section>`;
}

function portalHome() {
  return `<main id="main" class="portal-home">
    <aside class="sidebar" aria-label="快捷导航">
      ${panel('快速访问', `<ul class="quick-links">
        <li><a href="${base}/notices">通知公告</a></li>
        <li><a href="${base}/links">常用入口</a></li>
        <li><a href="/">返回凌晨的海</a></li>
      </ul>`)}
    </aside>
    <div class="portal-content">
      <div class="feature"><img src="/sea-day.png" alt="海边日景"></div>
      ${panel('站点动态', '<p class="empty">暂无动态</p>')}
      ${panel('通知公告', '<p class="empty">暂无公告</p>', base + '/notices')}
      ${panel('常用入口', '<p class="empty">暂无入口</p>', base + '/links')}
    </div>
  </main>`;
}

function portalSection(section) {
  const isNotices = section.path === base + '/notices';
  return `<main id="main" class="portal-section">
    <header class="section-heading">
      <h2>${section.title}</h2>
      <a href="${base}">返回门户首页</a>
    </header>
    ${isNotices
      ? `<table class="notice-table">
        <thead><tr><th scope="col">标题</th><th scope="col">发布日期</th></tr></thead>
        <tbody><tr><td class="empty" colspan="2">暂无公告</td></tr></tbody>
      </table>`
      : '<div class="entry-list"><p class="empty">暂无入口</p></div>'}
  </main>`;
}

export function renderPortal(path) {
  const section = sections.find((item) => item.path === path);
  if (!section) return null;
  const navigation = sections.map(({ path: href, title }) =>
    `<a href="${href}"${href === path ? ' aria-current="page"' : ''}>${title}</a>`
  ).join('');

  return new Response(`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${section.title} · 凌晨的海</title>
  <link rel="stylesheet" href="/portal.css">
</head>
<body>
  <header class="masthead">
    <div class="masthead-inner">
      <a class="brand" href="${base}">
        <span class="brand-mark" aria-hidden="true"></span>
        <h1>凌晨的海<span>DAWNSEA</span></h1>
      </a>
      <span class="portal-label">站点门户</span>
    </div>
  </header>
  <nav class="portal-nav" aria-label="门户导航">
    <div class="nav-inner">${navigation}<a class="site-return" href="/">返回主站</a></div>
  </nav>
  ${path === base ? portalHome() : portalSection(section)}
  <footer class="portal-footer">凌晨的海 · DAWNSEA</footer>
</body>
</html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
