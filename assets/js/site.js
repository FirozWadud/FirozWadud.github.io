/* Progressive enhancement only: every page works without this file.
   Theme, menu, email, copy buttons, scroll reveal, waypoints (the rover), filters, the journey map, the photo viewer, the letter. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* a polite screen-reader announcer */
  const live = Object.assign(document.createElement("div"), { className: "sr-only" });
  live.setAttribute("role", "status");
  document.body.append(live);
  const announce = (msg) => {
    live.textContent = "";
    setTimeout(() => (live.textContent = msg), 30);
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.append(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      ta.remove();
      return ok;
    }
  };

  /* ───── theme: bright by default, dark on request, remembered on this device ───── */
  const themeBtn = $("[data-theme-toggle]");
  const setTheme = (t, save) => {
    if (t === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    themeBtn?.setAttribute("aria-pressed", String(t === "dark"));
    $('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0E1812" : "#F7F3E9");
    if (save) { try { localStorage.setItem("fw-theme", t); } catch {} }
  };
  setTheme(root.dataset.theme === "dark" ? "dark" : "light");
  themeBtn?.addEventListener("click", () => {
    root.classList.add("theme-anim");
    setTimeout(() => root.classList.remove("theme-anim"), 450);
    setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });

  /* ───── header and menu ───── */
  const header = $("[data-header]");
  const onScroll = () => header?.classList.toggle("scrolled", scrollY > 6);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const menuBtn = $("[data-menu-toggle]");
  const menu = $("[data-menu]");
  const setMenu = (open) => {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
  };
  menuBtn?.addEventListener("click", () => setMenu(menu.hidden));
  menu?.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("click", (e) => { if (menu && !menu.hidden && !e.target.closest("[data-header]")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia("(min-width: 981px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* ───── email: assembled here so the address is not sitting in the page source ───── */
  $$("[data-email]").forEach((a) => {
    const addr = `${a.dataset.user}@${a.dataset.host}`;
    a.href = `mailto:${addr}`;
    if (a.hasAttribute("data-show")) {
      const slot = $("[data-addr]", a);
      if (slot) slot.textContent = addr;
      else a.textContent = addr;
    }
  });
  const flash = (btn, label = "Copied") => {
    const span = $("span", btn);
    const old = span?.textContent;
    const icon = $("use", btn);
    const oldHref = icon?.getAttribute("href");
    if (span) span.textContent = label;
    icon?.setAttribute("href", "#i-check");
    setTimeout(() => {
      if (span) span.textContent = old;
      icon?.setAttribute("href", oldHref);
    }, 1800);
  };
  $$("[data-copy-email]").forEach((b) =>
    b.addEventListener("click", async () => {
      const a = $("[data-email]", b.parentElement) || $("[data-email]");
      if (await copy(`${a.dataset.user}@${a.dataset.host}`)) { flash(b); announce("Email address copied"); }
    })
  );
  $$("[data-copy-text]").forEach((b) =>
    b.addEventListener("click", async () => {
      if (await copy(b.dataset.copyText)) { flash(b); announce("Citation copied"); }
    })
  );

  /* ───── reveal on scroll ───── */
  if ("IntersectionObserver" in window && !reduce) {
    root.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    const parents = new Set($$(".reveal").map((el) => el.parentElement));
    parents.forEach((p) => [...p.children].filter((c) => c.classList.contains("reveal")).forEach((c, i) => c.style.setProperty("--d", Math.min(i, 5) * 70 + "ms")));
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ───── waypoints: a little rover rides along the table of contents, the page rail and the timeline ───── */
  const waypoints = [];
  const initWaypoints = (box) => {
    const all = $$("a[data-wp]", box)
      .map((a) => ({ a, t: document.getElementById(decodeURIComponent(a.hash.slice(1))) }))
      .filter((p) => p.t);
    if (!all.length) return;
    const rover = $(".wp-rover", box);
    let pts = [];
    const measure = () => {
      const cb = box.getBoundingClientRect();
      pts = all
        .filter((p) => p.t.offsetParent !== null && p.a.offsetParent !== null)
        .map((p) => {
          const r = p.a.getBoundingClientRect();
          return { a: p.a, top: p.t.getBoundingClientRect().top + scrollY, c: r.top - cb.top + r.height / 2 };
        });
    };
    const update = () => {
      if (!pts.length) return;
      const y = scrollY + innerHeight * 0.38;
      let i = 0;
      while (i < pts.length - 1 && y >= pts[i + 1].top) i++;
      const started = y >= pts[0].top;
      let pos = pts[0].c;
      if (started && i < pts.length - 1) {
        const t = Math.min(1, Math.max(0, (y - pts[i].top) / (pts[i + 1].top - pts[i].top)));
        pos = pts[i].c + t * (pts[i + 1].c - pts[i].c);
      } else if (started) pos = pts[i].c;
      rover?.style.setProperty("--y", pos.toFixed(1) + "px");
      all.forEach((p) => p.a.classList.remove("is-active"));
      const cur = started ? pts[i] : null;
      if (cur) {
        cur.a.classList.add("is-active");
        const list = cur.a.closest(".wp-list");
        if (list && list.scrollWidth > list.clientWidth + 4 && getComputedStyle(list).display === "flex")
          list.scrollTo({ left: cur.a.offsetLeft - list.clientWidth / 2 + cur.a.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
      }
    };
    waypoints.push({ measure, update });
    measure();
    update();
  };
  const refresh = () => waypoints.forEach((w) => { w.measure(); w.update(); });
  let tick = false;
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; waypoints.forEach((w) => w.update()); }); } }, { passive: true });
  addEventListener("resize", refresh);
  addEventListener("load", refresh);
  addEventListener("fw:layout", () => requestAnimationFrame(refresh));
  document.fonts?.ready.then(refresh);

  // the page rail on the home page: one stop per section
  const stops = $$("[data-rail]");
  if (stops.length >= 3) {
    const nav = Object.assign(document.createElement("nav"), { className: "rail" });
    nav.setAttribute("aria-label", "Sections on this page");
    nav.innerHTML = `<ol class="rail-list" data-waypoints>${stops
      .map((s) => `<li><a data-wp href="#${s.id}"><span>${s.dataset.rail}</span></a></li>`)
      .join("")}<li class="wp-rover" aria-hidden="true"><svg class="ico rover" aria-hidden="true" focusable="false"><use href="#i-rover-top"/></svg></li></ol>`;
    document.body.append(nav);
  }
  $$("[data-waypoints]").forEach(initWaypoints);

  /* ───── filters (work, courses, timeline) ───── */
  $$("[data-filter-bar]").forEach((bar) => {
    const target = $(bar.dataset.filterTarget);
    if (!target) return;
    const items = $$("[data-filter-item]", target);
    const sections = $$("[data-filter-section]", target);
    const empty = $("[data-filter-empty]", target);
    const count = $("[data-filter-count]", bar);
    const noun = bar.dataset.noun || "items";
    const apply = (key) => {
      let shown = 0;
      items.forEach((it) => {
        const ok = key === "all" || it.dataset.tags.split(" ").includes(key);
        it.hidden = !ok;
        if (ok) shown++;
      });
      sections.forEach((s) => (s.hidden = !$$("[data-filter-item]", s).some((i) => !i.hidden)));
      if (empty) empty.hidden = shown !== 0;
      if (count) count.textContent = key === "all" ? `${items.length} ${noun}` : `Showing ${shown} of ${items.length} ${noun}`;
      $$("[data-filter]", bar).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
      dispatchEvent(new Event("fw:layout"));
    };
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (b) apply(b.dataset.filter);
    });
    apply("all");
  });

  /* ───── the journey map ───── */
  $$("[data-map]").forEach((ui) => {
    ui.classList.add("has-js");
    const views = $$("[data-view]", ui);
    const viewBtns = $$("[data-map-view]", ui);
    const cards = $$("[data-place-card]", ui);
    const tabs = $$(".place-tabs [data-place]", ui);
    const pins = $$(".pin[data-place]", ui);
    let current = null;
    const hasPin = (view, key) => !!$(`.pin[data-place="${key}"]`, view);
    const setView = (name) => {
      views.forEach((v) => (v.hidden = v.dataset.view !== name));
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mapView === name)));
    };
    const show = (key, { user = false } = {}) => {
      current = key;
      cards.forEach((c) => c.classList.toggle("is-active", c.dataset.placeCard === key));
      tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.place === key)));
      pins.forEach((p) => p.classList.toggle("is-active", p.dataset.place === key));
      const shownView = views.find((v) => !v.hidden);
      if (shownView && !hasPin(shownView, key)) {
        const other = views.find((v) => hasPin(v, key));
        if (other) setView(other.dataset.view);
      }
      if (user) {
        const card = $(`[data-place-card="${key}"]`, ui);
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) card.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
      }
    };
    viewBtns.forEach((b) => b.addEventListener("click", () => setView(b.dataset.mapView)));
    ui.addEventListener("click", (e) => {
      const t = e.target.closest("[data-place]");
      if (t) show(t.dataset.place, { user: true });
    });
    const fromHash = decodeURIComponent(location.hash).replace("#place-", "");
    show(cards.some((c) => c.dataset.placeCard === fromHash) ? fromHash : cards[0]?.dataset.placeCard);
  });

  /* ───── photo viewer ───── */
  const lbLinks = $$("a.lb");
  if (lbLinks.length && typeof HTMLDialogElement === "function") {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Photo viewer");
    const ico = (n) => `<svg class="ico" aria-hidden="true" focusable="false"><use href="#i-${n}"/></svg>`;
    dlg.innerHTML = `<div class="lb-frame"><button class="lb-btn lb-close" type="button" aria-label="Close">${ico("close")}</button><button class="lb-btn lb-prev" type="button" aria-label="Previous photo">${ico("arrow-left")}</button><button class="lb-btn lb-next" type="button" aria-label="Next photo">${ico("arrow")}</button><img alt=""><p class="lb-cap"></p></div>`;
    document.body.append(dlg);
    const img = $("img", dlg), cap = $(".lb-cap", dlg), frame = $(".lb-frame", dlg);
    let group = [], idx = 0, opener = null;
    const render = () => {
      const a = group[idx];
      img.src = a.href;
      img.alt = a.dataset.alt || "";
      cap.textContent = a.dataset.caption || "";
      $(".lb-prev", dlg).hidden = $(".lb-next", dlg).hidden = group.length < 2;
      [1, -1].forEach((d) => { const n = group[(idx + d + group.length) % group.length]; if (n) new Image().src = n.href; });
    };
    const step = (d) => { idx = (idx + d + group.length) % group.length; render(); };
    lbLinks.forEach((a) =>
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        opener = a;
        group = $$("a.lb", a.closest("[data-gallery]") || document);
        idx = group.indexOf(a);
        render();
        dlg.showModal();
        document.body.style.overflow = "hidden";
      })
    );
    $(".lb-close", dlg).addEventListener("click", () => dlg.close());
    $(".lb-prev", dlg).addEventListener("click", () => step(-1));
    $(".lb-next", dlg).addEventListener("click", () => step(1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === frame) dlg.close(); });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
    dlg.addEventListener("close", () => { document.body.style.overflow = ""; opener?.focus(); });
  }

  /* ───── the letter ───── */
  const form = $("[data-letter]");
  if (form) {
    const field = (n) => form.querySelector(`[name="${n}"]`);
    const out = $("[data-letter-name]", form);
    const err = $("[data-letter-error]", form);
    const compose = () => {
      const name = field("name").value.trim();
      const org = field("org").value.trim();
      const role = field("role").value;
      const topic = field("topic").value;
      const msg = field("msg").value.trim();
      const who = name || "[your name]";
      return {
        name, msg,
        subject: `${name ? "Hello from " + name : "Hello"}: ${topic}`,
        body: `Dear Firoz,\n\nI'm ${who}${org ? " from " + org : ""}, writing as ${role} about ${topic}.\n\n${msg}\n\nBest regards,\n${who}`,
      };
    };
    form.addEventListener("input", () => {
      out.textContent = field("name").value.trim() || "your name";
      err.hidden = true;
    });
    const problem = (c) => (!c.name ? ["Please add your name so I know who to reply to.", "name"] : !c.msg ? ["Please write a few lines in the message.", "msg"] : null);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const c = compose();
      const p = problem(c);
      if (p) { err.textContent = p[0]; err.hidden = false; field(p[1]).focus(); return; }
      location.href = `mailto:${form.dataset.user}@${form.dataset.host}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}`;
    });
    const copyBtn = $("[data-copy-letter]", form);
    copyBtn.addEventListener("click", async () => {
      const c = compose();
      const p = problem(c);
      if (p) { err.textContent = p[0]; err.hidden = false; field(p[1]).focus(); return; }
      if (await copy(`Subject: ${c.subject}\n\n${c.body}`)) { flash(copyBtn); announce("Message copied"); }
    });
  }
})();
