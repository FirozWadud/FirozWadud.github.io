/* Progressive enhancement only: every page works without this file.
   Theme, email, copy buttons, holding the little animations until they are in view, the photo viewer, the journey map, folds that open from a link, the message composer. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PAPER = { light: "#F6F7F3", dark: "#151A21" };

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
    $('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? PAPER.dark : PAPER.light);
    if (save) { try { localStorage.setItem("fw-theme", t); } catch {} }
  };
  setTheme(root.dataset.theme === "dark" ? "dark" : "light");
  themeBtn?.addEventListener("click", () => {
    root.classList.add("theme-anim");
    setTimeout(() => root.classList.remove("theme-anim"), 450);
    setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });

  /* ───── tabs: on a narrow screen they lie in a row, so bring the current one into view ───── */
  const onTab = $(".nb-tab.on");
  const tabRow = onTab?.parentElement;
  if (tabRow && tabRow.scrollWidth > tabRow.clientWidth) tabRow.scrollLeft = onTab.offsetLeft - tabRow.clientWidth / 2 + onTab.clientWidth / 2;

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

  /* ───── things that are taped down, drawn or written when they come into view ─────
     The moves are plain CSS (04-motion.css) and start when the page paints, so what is above the fold needs no script.
     Here we only hold back what is below the fold, and let it go once it scrolls into view. */
  if ("IntersectionObserver" in window && !reduce) {
    const hold = (selector, threshold) => {
      // held: less than `threshold` of it is on screen right now
      const below = $$(selector).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height * threshold > innerHeight;
      });
      if (!below.length) return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.removeAttribute("data-wait");
            io.unobserve(e.target);
          }
        },
        { threshold, rootMargin: "0px 0px -6% 0px" }
      );
      below.forEach((el) => {
        el.setAttribute("data-wait", "");
        io.observe(el);
      });
    };
    hold(".nb-rover", 0.45);
    hold(".nb-art, .on-photo, .nb-map", 0.3);
    hold(".print, .nb-outcomes li, .nb-result, .nb-log li, .nb-note", 0.15);
  }

  /* ───── a link that points into a closed fold opens it ───── */
  const openFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (!el) return;
    const d = el.tagName === "DETAILS" ? el : el.closest("details");
    if (d && !d.open) {
      d.open = true;
      el.scrollIntoView({ block: "start" });
    }
  };
  addEventListener("hashchange", openFromHash);
  openFromHash();

  /* ───── the journey map: pins, place buttons and one card at a time ───── */
  $$("[data-map]").forEach((ui) => {
    ui.classList.add("is-ready");
    const views = $$("[data-view]", ui);
    const viewBtns = $$("[data-map-view]", ui);
    const cards = $$("[data-place-card]", ui);
    const tabs = $$(".nb-placetabs [data-place]", ui);
    const pins = $$("button.nb-pin[data-place]", ui);
    const labels = $$(".nb-plabel", ui);
    const hasPin = (view, key) => !!$(`.nb-pin[data-place="${key}"]`, view);
    const keys = cards.map((c) => c.dataset.placeCard);

    const setView = (name) => {
      views.forEach((v) => (v.hidden = v.dataset.view !== name));
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mapView === name)));
    };
    const show = (key, { user = false } = {}) => {
      cards.forEach((c) => c.classList.toggle("is-open", c.dataset.placeCard === key));
      tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.place === key)));
      pins.forEach((p) => {
        p.classList.toggle("is-active", p.dataset.place === key);
        p.setAttribute("aria-pressed", String(p.dataset.place === key));
      });
      labels.forEach((l) => l.classList.toggle("is-active", l.dataset.for === key));
      const shown = views.find((v) => !v.hidden);
      if (shown && !hasPin(shown, key)) {
        const other = views.find((v) => hasPin(v, key));
        if (other) setView(other.dataset.view);
      }
      if (user) {
        const card = $(`[data-place-card="${key}"]`, ui);
        card.focus({ preventScroll: true });
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.bottom > innerHeight) card.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", "#place-" + key);
      }
    };
    viewBtns.forEach((b) =>
      b.addEventListener("click", () => {
        setView(b.dataset.mapView);
        const shown = views.find((v) => !v.hidden);
        const cur = cards.find((c) => c.classList.contains("is-open"))?.dataset.placeCard;
        // keep the card and the map in step: if the open place is not on this map, open the first one that is
        if (shown && cur && !hasPin(shown, cur)) {
          const first = keys.find((k) => hasPin(shown, k) && k === "stockholm") || keys.find((k) => hasPin(shown, k));
          if (first) show(first);
        }
      })
    );
    ui.addEventListener("click", (e) => {
      const t = e.target.closest("[data-place]");
      if (t) show(t.dataset.place, { user: true });
    });
    const fromHash = decodeURIComponent(location.hash).replace("#place-", "");
    show(keys.includes(fromHash) ? fromHash : keys.includes("stockholm") ? "stockholm" : keys[0]);
    addEventListener("hashchange", () => {
      const k = decodeURIComponent(location.hash).replace("#place-", "");
      if (keys.includes(k)) show(k, { user: true });
    });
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

  /* ───── the message composer: tick what fits, write a few lines, your email app does the rest ───── */
  const form = $("[data-compose]");
  if (form) {
    const field = (n) => form.querySelector(`[name="${n}"]`);
    const err = $(".cp-error", form);
    const hello = "just saying hello";
    const list = (arr) => (arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1]);
    const compose = () => {
      const name = field("name").value.trim();
      const org = field("org").value.trim();
      const msg = field("msg").value.trim();
      const picked = $$('input[name="topic"]:checked', form).map((i) => i.value);
      const topics = picked.filter((t) => t !== hello);
      const sayHello = picked.includes(hello);
      let about = "";
      if (topics.length) about = ` I’m writing about ${list(topics)}${sayHello ? ", and to say hello" : ""}.`;
      else if (sayHello) about = " I’m writing to say hello.";
      return {
        name, msg,
        subject: `Hello from ${name || "a visitor"}${topics.length ? ": " + list(topics) : ""}`,
        body: `Hi Firoz,\n\nI’m ${name || "[your name]"}${org ? " from " + org : ""}.${about}\n\n${msg}\n\n${name || "[your name]"}`,
      };
    };
    const problem = (c) => (!c.name ? ["Please add your name so I know who to reply to.", "name"] : !c.msg ? ["Please write a few lines.", "msg"] : null);
    const complain = (p) => { err.textContent = p[0]; err.hidden = false; field(p[1]).focus(); };
    form.addEventListener("input", () => { err.hidden = true; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const c = compose();
      const p = problem(c);
      if (p) return complain(p);
      announce("Opening your email app");
      location.href = `mailto:${form.dataset.user}@${form.dataset.host}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}`;
    });
    const copyBtn = $("[data-copy-compose]", form);
    copyBtn?.addEventListener("click", async () => {
      const c = compose();
      const p = problem(c);
      if (p) return complain(p);
      if (await copy(`To: ${form.dataset.user}@${form.dataset.host}\nSubject: ${c.subject}\n\n${c.body}`)) { flash(copyBtn); announce("Message copied"); }
    });
  }
})();
