const $ = (s) => document.querySelector(s),
  many = (s) => [...document.querySelectorAll(s)];
const apps = [
  [
    "hanmeimei",
    "韩梅梅",
    "网页双语阅读、桌面截图翻译与本地离线翻译",
    "Bilingual browsing, screenshot translation and offline desktop translation",
    "hanmeimei-extension",
    "12",
  ],
  [
    "openbridge",
    "OpenBridge",
    "让 AI 助手操作你的 Chrome 浏览器",
    "Let your AI assistant use Chrome",
    "openBridge",
    "1",
    "mdoemfmcfdgoehpcnjiecocecjcmmblh",
  ],
  [
    "shima",
    "拾码",
    "识别网页和图片中的二维码",
    "Scan QR codes on pages and images",
    "shima-qr",
    "1",
    "ipkomdojlfflbaglalhckjhnhjnjljbc",
  ],
  [
    "bilibili",
    "Bilibili Speed Master",
    "用快捷键控制 B 站视频播放速度",
    "Change Bilibili playback speed with hotkeys",
    "bilibili-speed-master",
    "1",
    "mphoolaadobkjnpcdjilphaagoihjonk",
  ],
  [
    "pasto",
    "Pasto",
    "搜索、收藏和复用剪贴板历史",
    "Search, pin and reuse clipboard history",
    "pasto",
    "2",
  ],
  [
    "netspeed",
    "NetSpeed",
    "在 macOS 菜单栏查看实时网速",
    "Live network speeds in your Mac menu bar",
    "net-speed",
    "2",
  ],
  [
    "closeall",
    "CloseAll",
    "一键退出 Mac 应用，保留 Finder",
    "Quit Mac apps in one click, keeping Finder open",
    "close-all",
    "2",
  ],
  [
    "rightenhance",
    "RightEnhance",
    "为 Finder 右键菜单增加常用操作",
    "Add useful actions to the Finder context menu",
    "right-enhance",
    "2",
  ],
  [
    "req",
    "Req",
    "本地优先的 API 请求工具 · 开发预览版",
    "Local-first API client · Developer preview",
    "REQ",
    "2",
  ],
];
function read(k) {
  try {
    return localStorage.getItem("60ke." + k);
  } catch {}
}
function save(k, v) {
  try {
    localStorage.setItem("60ke." + k, v);
  } catch {}
}
function track(action, app = "apps") {
  if (
    location.origin !== "https://60ke.github.io" ||
    navigator.globalPrivacyControl ||
    navigator.doNotTrack === "1"
  )
    return;
  let visitor = "";
  if (action === "view" && app === "apps") {
    const day = new Date(Date.now() + 28800000).toISOString().slice(0, 10);
    visitor = read("day") === day ? read("visitor") : "";
    if (!visitor) {
      visitor = crypto.randomUUID();
      save("visitor", visitor);
      save("day", day);
    }
  }
  fetch("https://sixtyke-apps-stats.i505125461.workers.dev/event", {
    method: "POST",
    body: ["web", app, action, visitor].join("|"),
    keepalive: true,
    referrerPolicy: "no-referrer",
    credentials: "omit",
  }).catch(() => {});
}
let en = (read("lang") || navigator.language).startsWith("en"),
  dark = read("theme") === "dark",
  n = 0,
  f = 0;
const t = (cn, eng) => (en ? eng : cn),
  name = (i) =>
    en && [0, 2].includes(i)
      ? i === 0
        ? "Hanmeimei"
        : "Shima QR"
      : apps[i][1],
  desc = (i) => apps[i][en ? 3 : 2],
  dialog = $("dialog");
function hero() {
  $("h1").textContent = name(n);
  $("section p").textContent = desc(n);
  $("figure img").src = "icons/" + n + ".png";
  $("footer span").textContent = n + 1 + " / " + apps.length;
  const a = $("section a");
  a.href = "#" + apps[n][0];
  a.dataset.product = apps[n][0];
  a.textContent = t("查看详情", "View app") + "　→";
}
function list() {
  const v = $("input").value.toLowerCase().trim();
  $("article").innerHTML =
    apps
      .map(([id, title, cn, eng, repo, type], i) =>
        (!f || type.includes(f)) &&
        [
          title,
          cn,
          eng,
          repo,
          id,
          i === 0 ? "Windows macOS Linux DEB RPM AppImage Chrome" : "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(v)
          ? '<a href="#' +
            id +
            '" data-product="' +
            id +
            '" data-action="details"><img alt="" src="icons/' +
            i +
            '.png"><em>↗</em><b>' +
            name(i) +
            "</b><p>" +
            desc(i) +
            "</p></a>"
          : "",
      )
      .join("") || t("未找到相关应用", "No matches");
}
function render() {
  document.body.classList.toggle("dark", dark);
  document.documentElement.lang = t("zh-CN", "en");
  $("#lang").textContent = t("EN", "中文");
  $("#theme").textContent = dark ? "☀" : "☾";
  $("#theme").ariaLabel = t("切换明暗主题", "Switch theme");
  $("small").textContent = t("精选应用", "FEATURED");
  $("aside h2").textContent = t("全部应用", "Apps");
  $("address a").textContent = t("隐私说明", "Privacy");
  $("input").placeholder = t("搜索应用或功能", "Search apps");
  $("input").ariaLabel = $("input").placeholder;
  $("footer button").ariaLabel = t("上一款", "Previous");
  $("footer button:last-child").ariaLabel = t("下一款", "Next");
  $("dialog button").ariaLabel = t("关闭", "Close");
  many("aside button").forEach((b, i) => {
    b.textContent = t(
      ["全部", "浏览器扩展", "桌面应用"],
      ["All", "Extensions", "Desktop"],
    )[i];
    b.classList.toggle("active", f === i);
    b.ariaPressed = f === i;
  });
  hero();
  list();
}
function hanmeimeiDownloads(extension) {
  const repo = "https://github.com/60ke/hanmeimei";
  const latest = repo + "/releases/latest";
  const link = (action, url, label) =>
    `<a data-action="${action}" data-product="hanmeimei" href="${url}">${label}</a>`;
  const groups = [
    ["Windows", [["x64 · ZIP", "windows-x64.zip"]]],
    [
      "macOS",
      [
        ["Apple Silicon", "macos-arm64.tar.gz"],
        ["Intel", "macos-x64.tar.gz"],
      ],
    ],
    [
      "Linux",
      [
        ["DEB", "linux-amd64.deb"],
        ["RPM", "linux-x86_64.rpm"],
        ["AppImage", "x86_64.AppImage"],
        ["tar.gz", "linux-x86_64.tar.gz"],
      ],
    ],
  ];
  const rows = groups
    .map(
      ([os, files]) =>
        `<dt>${os}</dt><dd>${files
          .map(([label, file]) =>
            link("download", latest + "/download/hanmeimei-" + file, label),
          )
          .join("")}</dd>`,
    )
    .join("");
  return `<h3>${t("桌面版", "Desktop")}</h3>
    <dl>${rows}</dl>
    <div class="resources">
      ${link("releases", latest, t("版本与校验值", "Release & checksums"))}
      ${link("source", repo + "/blob/main/desktop/README.md", t("安装指南", "Installation guide"))}
    ${link("source", repo, t("桌面源码", "Source"))}
    </div>
    <h3>${t("浏览器扩展", "Browser extension")}</h3>
    ${link("releases", extension + "/releases/latest", t("下载 Chrome 扩展", "Download Chrome extension"))}
    <div class="resources">
      ${link("source", extension, t("扩展源码", "Extension source"))}
      ${link("privacy", "privacy.html", t("隐私说明", "Privacy"))}
    </div>`;
}
function route() {
  const i = apps.findIndex((a) => "#" + a[0] === location.hash);
  if (i < 0) {
    dialog.close();
    return;
  }
  const [id, , , , repo, , store] = apps[i],
    gh = "https://github.com/60ke/" + repo,
    links = [];
  if (store)
    links.push([
      "store",
      t("前往 Chrome 应用商店", "Chrome Web Store"),
      "https://chromewebstore.google.com/detail/" + store,
    ]);
  if (i === 1)
    links.push([
      "site",
      t("使用指南", "Getting started"),
      "https://60ke.github.io/openBridge/",
    ]);
  if ([5, 6].includes(i))
    links.push([
      "releases",
      t("下载 macOS 版", "Download for macOS"),
      gh + "/releases/latest",
    ]);
  links.push([
    "source",
    t("GitHub 源码与安装说明", "GitHub and installation"),
    gh,
  ]);
  $("dialog img").src = "icons/" + i + ".png";
  $("#appName").textContent = name(i);
  $("dialog p").textContent = desc(i);
  dialog.classList.toggle("downloads", i === 0);
  $("dialog div").innerHTML =
    i === 0
      ? hanmeimeiDownloads(gh)
      : links
          .map(
            ([action, label, url]) =>
              '<a data-action="' +
              action +
              '" data-product="' +
              id +
              '" href="' +
              url +
              '">' +
              label +
              "</a>",
          )
          .join("");
  dialog.showModal();
  track("view", id);
}
function log(e) {
  const b = e.target.closest("[data-action]");
  if (b) track(b.dataset.action, b.dataset.product);
}
document.addEventListener("click", log, true);
document.addEventListener("auxclick", (e) => {
  if (e.button === 1) log(e);
});
$("#lang").onclick = () => {
  en = !en;
  save("lang", t("zh", "en"));
  render();
};
$("#theme").onclick = () => {
  dark = !dark;
  save("theme", dark ? "dark" : "light");
  render();
};
many("footer button").forEach(
  (b, i) =>
    (b.onclick = () => {
      n = (n + apps.length + (i ? 1 : -1)) % apps.length;
      hero();
    }),
);
many("aside button").forEach(
  (b, i) =>
    (b.onclick = () => {
      f = i;
      render();
    }),
);
$("input").oninput = list;
$("input").onchange = () => track("search");
$("dialog button").onclick = () => dialog.close();
dialog.onclose = () => {
  if (location.hash)
    history.replaceState(null, "", location.pathname + location.search);
};
window.onhashchange = route;
render();
track("view");
route();
