const page = document.body.dataset.page || "home";
const lang = document.body.dataset.lang || "ja";
const isEn = lang === "en";
const root = document.body.dataset.root || "";
const assetRoot = `${root}assets/`;

const paths = {
  ja: {
    home: root,
    developer: `${root}developer/`,
    apps: `${root}apps/`,
    app: `${root}apps/animerge/`,
    privacy: `${root}privacy/`,
    terms: `${root}terms/`,
  },
  en: {
    home: `${root}en/`,
    developer: `${root}en/developer/`,
    apps: `${root}en/apps/`,
    app: `${root}en/apps/animerge/`,
    privacy: `${root}privacy/`,
    terms: `${root}terms/`,
  }
};

const t = isEn ? {
  menu: "Menu",
  developer: "About the Developer",
  apps: "Apps",
  contact: "Contact",
  share: "Share",
  lang: "日本語",
  homeKicker: "Apps by SoftGallop",
  homeTitle: "Small ideas.<br>Delightful apps.",
  homeLead: "Tools that make everyday life a little easier, and games you can lose yourself in.",
  latest: "Latest App",
  explore: "Explore AniMerge",
  developerKicker: "About SoftGallop",
  developerTitle: "Building “wouldn’t it be nice?”",
  appKicker: "Animal × Merge Puzzle",
  appTagline: "The self-proclaimed loudest puzzle game in the world!",
  contactKicker: "Contact",
  contactTitle: "Feedback is always welcome.",
  contactLead: "For questions, feedback, or inquiries, please contact us at the address below.",
  preparing: "Contact address: TODO (preparing)",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  copyright: "© SoftGallop. All rights reserved.",
  shared: "Page URL copied.",
} : {
  menu: "メニュー",
  developer: "開発者紹介",
  apps: "アプリ紹介",
  contact: "お問い合わせ",
  share: "共有",
  lang: "EN",
  homeKicker: "Apps by SoftGallop",
  homeTitle: "小さなひらめきを、<br>楽しいアプリへ。",
  homeLead: "日常がちょっと便利になるツールと、時間を忘れて熱中できるゲームをお届けします。",
  latest: "開発アプリ",
  explore: "AniMergeを詳しく見る",
  developerKicker: "About SoftGallop",
  developerTitle: "「あったらいいな」を形に。",
  appKicker: "動物 × マージパズル",
  appTagline: "自称・世界で一番うるさいパズルゲーム！",
  contactKicker: "Contact",
  contactTitle: "感想・ご意見をお待ちしています。",
  contactLead: "アプリに関するご質問、フィードバック、その他のお問い合わせは、下記窓口よりお願いいたします。",
  preparing: "お問い合わせ先：TODO（準備中）",
  privacy: "プライバシーポリシー",
  terms: "利用規約",
  copyright: "© SoftGallop. All rights reserved.",
  shared: "ページURLをコピーしました。",
};

function languagePath() {
  if (!isEn && (page === "privacy" || page === "terms")) return paths.en.home;
  const target = isEn ? paths.ja : paths.en;
  return target[page] || target.home;
}

function header() {
  return `
    <header class="site-header">
      <button class="icon-button menu-button" type="button" aria-label="${t.menu}" aria-expanded="false">
        <span class="menu-lines" aria-hidden="true"></span>
      </button>
      <a class="brand" href="${(isEn ? paths.en : paths.ja).home}" aria-label="SoftGallop home">
        <img src="${assetRoot}softgallop-icon.png" alt="SoftGallop">
      </a>
      <div class="header-actions">
        <button class="icon-button share-button" type="button" aria-label="${t.share}" title="${t.share}"><span aria-hidden="true">↗</span></button>
        <a class="lang-button" href="${languagePath()}" aria-label="${t.lang}">${t.lang}</a>
      </div>
    </header>
    <aside class="drawer" aria-hidden="true">
      <p class="drawer-kicker">SoftGallop</p>
      <nav aria-label="${t.menu}">
        <a href="${(isEn ? paths.en : paths.ja).developer}">${t.developer}</a>
        <a href="${(isEn ? paths.en : paths.ja).apps}">${t.apps}</a>
        <a href="${(isEn ? paths.en : paths.ja).privacy}">${t.privacy}</a>
        <a href="${(isEn ? paths.en : paths.ja).terms}">${t.terms}</a>
        <a href="https://forms.gle/hNQwWH6ZR9PbLTzt9">${t.contact}</a>
      </nav>
    </aside>
    <div class="scrim" aria-hidden="true"></div>
  `;
}

function footer() {
  return `<footer class="site-footer"><p>${t.copyright}</p></footer>`;
}

const developerJa = [
  "はじめまして！個人でアプリ開発をしている SoftGallop と申します。",
  "「あったらいいな」を形にするため、日々AIと一緒にコードを書いています。主に日常がちょっと便利になる便利ツールや、時間を忘れて熱中できるようなゲームアプリを中心に開発・企画をしています。",
  "個人開発だからこそできる、ユーザーの皆さんの声に寄り添った「フットワークの軽いアップデート」と「ニッチだけど刺さる機能」を大切にしています。",
  "「このアプリ、使いやすい！」「こういうゲームがやりたかった！」と言っていただけるような作品を目指して、これからも新しいアプリをお届けしていきます。ぜひ実際に触ってみて、感想やフィードバックをいただけると嬉しいです！"
];

const developerEn = [
  "Hello! I’m SoftGallop, an independent app developer.",
  "I write code with AI every day to turn “wouldn’t it be nice?” ideas into reality. I mainly plan and develop handy tools that make everyday life a little easier, as well as games that are easy to lose track of time playing.",
  "As an independent developer, I value nimble updates shaped by user feedback and niche features that truly resonate with the people who need them.",
  "I’ll keep creating apps that make people say, “This is so easy to use!” or “This is the game I wanted!” Please give them a try—your thoughts and feedback are always welcome."
];

function hero(kicker, title, lead = "") {
  return `<section class="hero"><div class="hero-inner"><p class="eyebrow">${kicker}</p><h1>${title}</h1>${lead ? `<p>${lead}</p>` : ""}</div></section>`;
}

function homePage() {
  const appPath = (isEn ? paths.en : paths.ja).app;
  return `
    ${hero(t.homeKicker, t.homeTitle, t.homeLead)}
    <main class="main">
      <p class="eyebrow">${t.latest}</p>
      <h2 class="section-heading">AniMerge</h2>
      <a class="app-card" href="${appPath}">
        <img class="app-card-image" src="${assetRoot}appsyoukai.png" alt="AniMerge">
        <div class="app-card-copy">
          <p class="eyebrow">Puzzle Game</p>
          <h2>AniMerge</h2>
          <p>${t.appTagline}</p>
          <span class="text-link">${t.explore} →</span>
        </div>
      </a>
    </main>`;
}

function appsPage() {
  const appPath = (isEn ? paths.en : paths.ja).app;
  const title = isEn ? "Choose an app" : "アプリを選択";
  const lead = isEn
    ? "Discover apps and games created by SoftGallop."
    : "SoftGallopが開発したアプリやゲームをご紹介します。";
  return `
    ${hero(isEn ? "SoftGallop Apps" : "SoftGallopのアプリ", title, lead)}
    <main class="main">
      <div class="app-selection-grid">
        <a class="app-selection-card" href="${appPath}">
          <img src="${assetRoot}appsyoukai.png" alt="AniMerge">
          <div>
            <p class="eyebrow">Puzzle Game</p>
            <h2>AniMerge</h2>
            <p>${t.appTagline}</p>
            <span class="text-link">${t.explore} →</span>
          </div>
        </a>
        <article class="app-selection-card app-coming-soon" aria-label="${isEn ? "Future app placeholder" : "今後追加するアプリ"}">
          <div class="coming-soon-symbol" aria-hidden="true">＋</div>
          <div>
            <p class="eyebrow">Coming Soon</p>
            <h2>${isEn ? "More apps coming" : "新しいアプリを追加予定"}</h2>
            <p>${isEn ? "Future SoftGallop apps will appear here." : "今後リリースするアプリはこちらに追加されます。"}</p>
          </div>
        </article>
      </div>
    </main>`;
}

function developerPage() {
  const paragraphs = (isEn ? developerEn : developerJa).map(p => `<p>${p}</p>`).join("");
  return `${hero(t.developerKicker, t.developerTitle)}
    <main class="main"><article class="content-card">${paragraphs}</article></main>`;
}

function appPage() {
  const copy = isEn ? [
    ["The self-proclaimed loudest puzzle game in the world is here!", "Its name is “AniMerge”!"],
    ["Playing is wonderfully simple!", "Just merge matching animals!"],
    ["Every game earns you coins and a chance to unlock new skins!", "Change skins and create a puzzle game that feels uniquely yours."],
    ["Beat your high score and aim for the top of the rankings!", "High-ranking players can earn a huge haul of coins."],
    ["Start a brand-new puzzle life with “AniMerge” today!", ""]
  ] : [
    ["自称・世界で一番うるさいパズルゲームが登場！", "その名も「AniMerge」！"],
    ["遊び方はとっても簡単！", "同じ動物を合体させて行くだけ！"],
    ["ゲームをする度にコインが貯まって新しいスキンのゲットチャンス！", "スキンを変更して自分だけのパズルゲームを作ろう！"],
    ["ハイスコアを更新してハイランカーを目指そう！", "ハイランカーになれば大量のコインが貰えちゃう！"],
    ["さぁ、みんなも「AniMerge」で新しいパズルライフを始めよう！", ""]
  ];
  const highlightName = value => value.replaceAll("AniMerge", '<span class="app-name-accent">AniMerge</span>');
  const blocks = copy.map((item, i) => `
    <section class="showcase-block${i === 4 ? " showcase-finale" : ""}">
      <div class="showcase-copy"><p class="eyebrow">0${i + 1}</p><h2>${highlightName(item[0])}</h2><p>${highlightName(item[1])}</p></div>
      ${i < 4 ? `<img class="phone-shot" src="${assetRoot}appsyoukai${i + 1}_${isEn ? "en" : "jp"}.jpg" alt="AniMerge ${i + 1}">` : ""}
    </section>`).join("");
  const faqQ = isEn ? "Q1. How do I transfer my game data?" : "Q1.ゲームデータの引き継ぎ方法は？";
  const faqA = isEn
    ? "Open Settings → Account Link, then complete Google linking to transfer your game data."
    : "設定→アカウント連携→Google連携を完了しますと、お客様のゲームデータを引き継ぐ事が出来ます。";
  const storeTitle = isEn ? "App release information" : "アプリ配信情報";
  const storeText = isEn ? "The store URL will be announced here when available." : "アプリストアのURLは公開時にこちらでお知らせします。";
  const comingSoon = isEn ? "Coming soon" : "公開準備中";
  const faqTitle = isEn ? "Frequently Asked Questions" : "よくある質問";
  return `
    <main class="main">
      <div class="app-intro">
        <img class="app-icon" src="${assetRoot}animerge-icon.png" alt="AniMerge app icon">
        <div><p class="eyebrow">${t.appKicker}</p><h1>AniMerge</h1><p>${t.appTagline}</p></div>
      </div>
      <div class="showcase">${blocks}</div>
      <section class="download-panel"><h2>${storeTitle}</h2><p>${storeText}</p><span class="disabled-store">${comingSoon}</span></section>
      <section class="faq"><p class="eyebrow">FAQ</p><h2 class="section-heading">${faqTitle}</h2><details open><summary>${faqQ}</summary><p>${faqA}</p></details></section>
    </main>`;
}

function contactPage() {
  return `${hero(t.contactKicker, t.contactTitle, t.contactLead)}
    <main class="main"><section class="content-card contact-box"><p>${t.preparing}</p><span class="button-link">${isEn ? "Contact form coming soon" : "お問い合わせフォーム準備中"}</span></section></main>`;
}

function legalPage() {
  return `<main class="main"><article class="content-card legal legal-document"><p>読み込み中です…</p></article></main>`;
}

const views = {
  home: homePage,
  apps: appsPage,
  developer: developerPage,
  app: appPage,
  contact: contactPage,
  privacy: legalPage,
  terms: legalPage,
};

document.body.innerHTML = `${header()}${(views[page] || homePage)()}${footer()}`;

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(https:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  let html = "";
  let listType = "";
  const closeList = () => {
    if (listType) html += `</${listType}>`;
    listType = "";
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { closeList(); continue; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html += `<h${level}>${inlineMarkdown(heading[2])}</h${level}>`;
      continue;
    }
    const ordered = line.match(/^(\d+)\.\s+(.+)$/);
    const bullet = line.match(/^\*\s+(.+)$/);
    if (ordered || bullet) {
      const nextType = ordered ? "ol" : "ul";
      if (listType !== nextType) { closeList(); html += `<${nextType}>`; listType = nextType; }
      html += `<li>${inlineMarkdown((ordered || bullet)[ordered ? 2 : 1])}</li>`;
      continue;
    }
    closeList();
    html += `<p>${inlineMarkdown(line)}</p>`;
  }
  closeList();
  return html;
}

if (page === "privacy" || page === "terms") {
  fetch(`${assetRoot}${page}-ja.md`)
    .then(response => {
      if (!response.ok) throw new Error("Document could not be loaded.");
      return response.text();
    })
    .then(markdown => {
      document.querySelector(".legal-document").innerHTML = renderMarkdown(markdown);
    })
    .catch(() => {
      document.querySelector(".legal-document").innerHTML = "<p>文書を読み込めませんでした。</p>";
    });
}

const menuButton = document.querySelector(".menu-button");
const drawer = document.querySelector(".drawer");
const scrim = document.querySelector(".scrim");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  drawer.setAttribute("aria-hidden", String(!open));
}
menuButton.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
scrim.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => { if (event.key === "Escape") setMenu(false); });

document.querySelector(".share-button").addEventListener("click", async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      alert(t.shared);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      prompt(isEn ? "Copy this URL:" : "このURLをコピーしてください：", location.href);
    }
  }
});
