/*
 * Навігатор репо: бокове меню зліва, будується з _nav/tree.js.
 *
 * Підключення на сторінці (data-root — шлях від сторінки до кореня репо):
 *   <link rel="stylesheet" href="../_nav/nav.css">
 *   <script src="../_nav/nav.js" data-root="../" defer></script>
 *
 * Працює і з диска (file://), і на GitHub Pages: дерево підвантажується тегом <script>, без fetch.
 */
(function () {
  var me = document.currentScript;
  var root = (me && me.getAttribute("data-root")) || "./";
  if (root.slice(-1) !== "/") root += "/";

  function normalize(href) {
    var u = new URL(href, location.href);
    var p = u.pathname;
    if (p.slice(-1) === "/") p += "index.html";
    return u.protocol + "//" + u.host + decodeURIComponent(p);
  }

  var here = normalize(location.href);
  var anchorLinks = [];

  // Підвкладка з якорем активна, коли збігається #id; сторінка без якоря — коли збігається шлях.
  function markAnchors() {
    var h = decodeURIComponent(location.hash);
    var anyAnchor = false;
    anchorLinks.forEach(function (a) {
      var on = normalize(a.href) === here && a.hash && decodeURIComponent(a.hash) === h;
      if (on) anyAnchor = true;
      a.classList.toggle("is-current", !!on);
      if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    document.querySelectorAll(".upnav__link[data-page]").forEach(function (a) {
      a.classList.toggle("is-parent-of-current", anyAnchor);
      a.classList.toggle("is-current", !anyAnchor);
    });
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function pageItem(page, depth) {
    var li = el("li", "upnav__item");
    var a = el("a", "upnav__link", page.title);
    a.href = page.url || root + page.path;
    a.style.setProperty("--depth", depth);
    if (page.url) {
      // Зовнішнє посилання (напр. .md на GitHub): Pages не рендерить Markdown.
      a.target = "_blank";
      a.rel = "noopener";
      a.appendChild(el("span", "upnav__ext", " ↗"));
    } else if (a.hash) {
      anchorLinks.push(a);
    } else if (normalize(a.href) === here) {
      a.setAttribute("data-page", "");
      a.classList.add("is-current");
      a.setAttribute("aria-current", "page");
    }
    li.appendChild(a);
    if (page.children && page.children.length) {
      var ul = el("ul", "upnav__list");
      page.children.forEach(function (c) { ul.appendChild(pageItem(c, depth + 1)); });
      li.appendChild(ul);
    }
    return li;
  }

  function build() {
    var tree = window.NAV_TREE || [];
    var nav = el("nav", "upnav");
    nav.setAttribute("aria-label", "Навігатор репо");
    nav.appendChild(el("div", "upnav__title", "Up to Us · репо"));

    var list = el("ul", "upnav__list");
    tree.forEach(function (node) {
      if (node.branch) {
        // Гілка — дропдаун. Відкрита, якщо в ній поточна сторінка або її відкрили вручну.
        var li = el("li", "upnav__branch");
        var det = el("details", "upnav__group");
        det.appendChild(el("summary", "upnav__branch-title", node.branch));
        var ul = el("ul", "upnav__list");
        (node.pages || []).forEach(function (p) { ul.appendChild(pageItem(p, 1)); });
        det.appendChild(ul);
        var key = "upnav:" + node.branch;
        var saved = null;
        try { saved = localStorage.getItem(key); } catch (e) {}
        det.open = saved ? saved === "1" : !!ul.querySelector("[data-page]");
        // Запам'ятовуємо лише клік людини (toggle спрацьовує й від det.open вище).
        det.firstChild.addEventListener("click", function () {
          try { localStorage.setItem(key, det.open ? "0" : "1"); } catch (e) {}
        });
        li.appendChild(det);
        list.appendChild(li);
      } else {
        list.appendChild(pageItem(node, 0));
      }
    });
    nav.appendChild(list);

    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add("has-upnav");
    markAnchors();
    window.addEventListener("hashchange", markAnchors);
  }

  var s = document.createElement("script");
  s.src = root + "_nav/tree.js?v=" + Date.now(); // свіже дерево без кешу браузера
  s.onload = function () {
    if (document.body) build();
    else document.addEventListener("DOMContentLoaded", build);
  };
  s.onerror = function () { console.error("Навігатор: не знайдено " + s.src + " — перевір data-root"); };
  document.head.appendChild(s);
})();
