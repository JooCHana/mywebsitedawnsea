import {escape as e} from './security.js';

// 使用用户提供的原图；局部光影与波纹是 CSS 图层，不改动图片文件。
export const scene = `<div class="seascape photo-scene" aria-hidden="true"><div class="scene-art"><div class="photo-layer photo-day"></div><div class="photo-layer photo-night"></div><div class="night-effects"><div class="sign-glow"></div><div class="beacon-glow"></div><div class="water-shimmer"></div></div></div><div class="photo-shade"></div></div>`;

const brand = '<a class="profile-brand" href="/">凌晨的海<span>DAWNSEA / PERSONAL SPACE</span></a>';

function navigation(homepage) {
  const items = [
    ['/', '◈', '主页 / 推文'],
    ['/discussions', '◎', '海边讨论'],
    ['/work', '▤', '我的工作'],
    ['/portal', '▦', '站点门户'],
    ['/diary', '◷', '每日日记'],
    ['/essays', '✎', '观点随笔'],
    ['/observations', '↗', '所见所闻'],
  ];
  return `<nav class="side-nav" aria-label="网站导航">${items.map(([href, icon, title]) =>
    `<a href="${href}"${homepage && href === '/' ? ' aria-current="page"' : ''}>${homepage ? '' : icon + ' '}${title}</a>`
  ).join('')}</nav>`;
}

function profile(settings, heading) {
  return `<img class="portrait" src="/avatar.png" alt="dawnsea 海边头像">
    <${heading} class="profile-name">dawnsea<span class="online-dot"></span></${heading}>
    <p class="bio">${e(settings.description || '收集日常微光，记录每一次潮起潮落。')}</p>
    <div class="location">⌁ 在海风里，保持好奇</div>`;
}

const contacts = `<div class="contacts">
  <a href="https://github.com/JooCHana" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
  <button data-copy="qiyuexiatian">抖音 · qiyuexiatian ⧉</button>
  <a href="mailto:hanjiachenstudio@163.com">hanjiachenstudio@163.com ↗</a>
  <small id="copy-status" role="status"></small>
</div>`;

const themeButtons = `<div class="theme-buttons" aria-label="外观">
  <button data-theme-mode="auto">自动</button>
  <button data-theme-mode="day">☀ 日间</button>
  <button data-theme-mode="night">☾ 夜间</button>
</div>`;

function accountLinks(user) {
  if (!user) return '<a class="pill" href="/login">登录 / 注册 ↗</a>';
  return `<a href="/account">${e(user.username)}</a>
    ${user.role === 'admin' ? '<a class="pill" href="/admin">管理后台</a>' : ''}
    <form action="/logout" method="post"><button>退出</button></form>`;
}

const authDialog = `<dialog id="auth-dialog">
  <form method="dialog"><button class="dialog-close" aria-label="关闭">×</button></form>
  <p class="eyebrow">欢迎来到凌晨的海</p>
  <h2>让交流，从一个名字开始。</h2>
  <p>所有讨论都可以自由浏览。登录后，即可发起话题和发表评论。</p>
  <a class="button" href="/login">登录</a> <a class="button" href="/register">注册账号</a>
</dialog>`;

export function shell(title, body, user, settings = {}, {homepage = false} = {}) {
  const footer = `<footer>© ${new Date().getFullYear()} HJC · 凌晨的海 <span>${e(settings.icp || '')}</span></footer>`;
  const account = accountLinks(user);
  const nav = navigation(homepage);
  const content = homepage
    ? `<header class="home-masthead">
        <div class="home-masthead-inner">
          <div>${brand}<span class="home-motto">生活 / 灵感 / 不期而遇</span></div>
          <div class="home-account">${account}</div>
        </div>
      </header>
      <div class="home-navigation">${nav}</div>
      <div class="home-frame">
        <aside class="home-sidebar" aria-label="个人资料与联系方式">
          <section class="home-panel">
            <h2 class="home-panel-title">个人资料</h2>
            <div class="home-profile">${profile(settings, 'p')}${themeButtons}</div>
          </section>
          <section class="home-panel">
            <h2 class="home-panel-title">联系方式</h2>
            ${contacts}
          </section>
        </aside>
        <main class="home-main">${body}</main>
      </div>
      ${footer}`
    : `${scene}<aside class="profile">${brand}${profile(settings, 'h1')}${nav}${contacts}${themeButtons}</aside>
      <div class="site-main">
        <header class="topbar"><span>生活 / 灵感 / 不期而遇</span><div>${account}</div></header>
        <main>${body}</main>${footer}
      </div>`;

  return new Response(`<!doctype html>
<html lang="zh-CN"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${e(title)} · 凌晨的海</title>
  <script src="/theme.js"></script>
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/app.css">
  <link rel="stylesheet" href="/home.css">
  ${homepage ? '<link rel="stylesheet" href="/front-page.css">' : ''}
  <script src="/home.js" defer></script>
</head><body${homepage ? ' class="front-page"' : ''}>${content}${authDialog}</body></html>`, {
    headers: {'Content-Type': 'text/html; charset=utf-8'},
  });
}

export const badge = u => u.role === 'admin' ? '<span class="admin-badge">管理员</span>' : '';
