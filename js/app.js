/* ============================================================
   O Mundinho de Milton e Mirian — app controller
   Tiny screen router + render functions + micro-interactions.
   ============================================================ */
(function () {
  "use strict";

  const app = document.getElementById("app");
  const pawCurtain = document.getElementById("pawCurtain");
  const heartsLayer = document.getElementById("heartsLayer");
  const D = window.DATA;
  const C = window.Corgi;

  let current = null;
  let busy = false;

  /* ---------- helpers ---------- */
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function backBar(title) {
    return `<header class="topbar">
      <button class="back-btn" data-nav="menu" aria-label="Voltar ao menu">
        ${C.pawPrint("back-paw")}<span>voltar</span>
      </button>
      <span class="topbar-title">${title || ""}</span>
      <span class="topbar-spacer"></span>
    </header>`;
  }

  function meters(list) {
    return `<div class="meters">${list
      .map(
        (m) => `
      <div class="meter meter--${m.tone}">
        <div class="meter-head">
          <span class="meter-label">${m.icon} ${m.label}</span>
          <span class="meter-num">${m.value}/10</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill" style="--w:${m.value * 10}%"></div>
        </div>
      </div>`
      )
      .join("")}</div>`;
  }

  /* Spawn a few floating hearts from a point (client coords). */
  function burstHearts(x, y, n) {
    n = n || 6;
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "float-heart";
      h.textContent = Math.random() > 0.5 ? "♥" : "🐾";
      const dx = (Math.random() - 0.5) * 90;
      const dur = 1100 + Math.random() * 900;
      h.style.left = x + "px";
      h.style.top = y + "px";
      h.style.setProperty("--dx", dx + "px");
      h.style.setProperty("--dur", dur + "ms");
      h.style.fontSize = 12 + Math.random() * 14 + "px";
      heartsLayer.appendChild(h);
      setTimeout(() => h.remove(), dur);
    }
  }

  /* ---------- screen builders ---------- */
  const screens = {
    intro() {
      return `
      <section class="screen screen--intro" data-screen="intro">
        <div class="intro-sky"></div>
        <div class="intro-inner">
          <p class="intro-kicker">um presentinho digital 🐾</p>
          <h1 class="intro-title">O Mundinho de<br><span>Milton &amp; Mirian</span></h1>
          <p class="intro-sub">Patinhas curtas, personalidades enormes e muito amor.</p>
          ${C.sleepingPair()}
          <button class="btn-primary" id="enterBtn">
            <span>Entrar no mundinho</span>
            <i class="btn-shine"></i>
          </button>
          <p class="intro-hint">toque para acordar os dois</p>
        </div>
      </section>`;
    },

    menu() {
      const cards = D.menu
        .map(
          (c, i) => `
        <button class="home-card home-card--${c.tone}" data-nav="${c.id}" style="--i:${i}">
          <span class="home-card-emoji">${c.icon}</span>
          <span class="home-card-text">
            <span class="home-card-title">${c.title}</span>
            <span class="home-card-sub">${c.sub}</span>
          </span>
          <span class="home-card-go">${C.pawPrint("")}</span>
        </button>`
        )
        .join("");
      return `
      <section class="screen screen--menu" data-screen="menu">
        <header class="menu-header">
          <div class="menu-corgis">
            ${C.one("milton", { className: "corgi--mini" })}
            ${C.one("mirian", { className: "corgi--mini" })}
          </div>
          <h2 class="menu-title">Bem-vinda ao mundinho</h2>
          <p class="menu-sub">Escolha por onde começar 💛</p>
        </header>
        <div class="home-grid">${cards}</div>
        <footer class="menu-foot">feito com amor para a humana favorita</footer>
      </section>`;
    },

    milton() {
      const m = D.milton;
      return profile(m, "milton");
    },

    mirian() {
      const m = D.mirian;
      return profile(m, "mirian", true);
    },

    jeito() {
      const j = D.jeito;
      const cards = j.cards
        .map(
          (c, i) => `
        <button class="flip-card" data-flip style="--i:${i}">
          <span class="flip-emoji">${c.emoji}</span>
          <span class="flip-front">${c.front}</span>
          <span class="flip-back">${c.back}</span>
          <span class="flip-hint">toque para ver mais</span>
        </button>`
        )
        .join("");
      return `
      <section class="screen screen--list" data-screen="jeito">
        ${backBar("Jeito Corgi")}
        <div class="section-head">
          <h2 class="section-title">${j.title}</h2>
          <p class="section-sub">Toque em cada cartinha 🐾</p>
        </div>
        <div class="flip-grid">${cards}</div>
      </section>`;
    },

    dizem() {
      const d = D.dizem;
      const cards = d.cards
        .map(
          (c, i) => `
        <div class="say-card" data-say style="--i:${i}">
          <span class="say-emoji">${c.emoji}</span>
          <p class="say-text">${c.text}</p>
          <p class="say-soft">${c.soft}</p>
          <span class="say-paws">${C.pawPrint("")}${C.pawPrint("")}</span>
        </div>`
        )
        .join("");
      return `
      <section class="screen screen--list" data-screen="dizem">
        ${backBar("Sem falar")}
        <div class="section-head">
          <h2 class="section-title">${d.title}</h2>
          <p class="section-sub">O amor mora nos detalhes 💞</p>
        </div>
        <div class="say-grid">${cards}</div>
      </section>`;
    },

    momentos() {
      const mo = D.momentos;
      const cards = mo.cards
        .map(
          (c, i) => `
        <button class="moment-card" data-expand style="--i:${i}">
          <span class="moment-emoji">${c.emoji}</span>
          <span class="moment-title">${c.title}</span>
          <span class="moment-text">${c.text}</span>
        </button>`
        )
        .join("");
      return `
      <section class="screen screen--list" data-screen="momentos">
        ${backBar("Momentos")}
        <div class="section-head">
          <h2 class="section-title">${mo.title}</h2>
          <p class="section-sub">Toque para reviver cada uma ✨</p>
        </div>
        <div class="moment-grid">${cards}</div>
      </section>`;
    },

    cartinhas() {
      const ca = D.cartinhas;
      const letters = ca.letters
        .map(
          (l, i) => `
        <div class="letter" data-letter style="--i:${i}">
          <div class="letter-flap"></div>
          <button class="letter-closed" data-open-letter aria-label="Abrir cartinha de ${l.author}">
            <span class="letter-seal">${l.from === "mirian" ? "👑" : l.from === "both" ? "🐾" : "🍗"}</span>
            <span class="letter-tag">Para a humana favorita</span>
            <span class="letter-cta">toque para abrir 💌</span>
          </button>
          <div class="letter-open">
            <p class="letter-body">“${l.text}”</p>
            <p class="letter-sign">— ${l.author}</p>
          </div>
        </div>`
        )
        .join("");
      return `
      <section class="screen screen--list" data-screen="cartinhas">
        ${backBar("Cartinhas")}
        <div class="section-head">
          <h2 class="section-title">${ca.title}</h2>
          <p class="section-sub">Cada uma foi escrita com a patinha 💌</p>
        </div>
        <div class="letter-grid">${letters}</div>
      </section>`;
    },

    manual() {
      const ma = D.manual;
      const rules = ma.rules
        .map(
          (r, i) => `
        <div class="rule-card" style="--i:${i}">
          <span class="rule-emoji">${r.emoji}</span>
          <span class="rule-text">${r.text}</span>
          <span class="rule-check">🐾</span>
        </div>`
        )
        .join("");
      return `
      <section class="screen screen--list" data-screen="manual">
        ${backBar("Manual")}
        <div class="section-head">
          <h2 class="section-title">${ma.title}</h2>
          <p class="section-sub">Assinado pela diretoria de fofura 🐾</p>
        </div>
        <div class="rule-grid">${rules}</div>
      </section>`;
    },

    certificado() {
      const ce = D.certificado;
      return `
      <section class="screen screen--cert" data-screen="certificado">
        ${backBar("Certificado")}
        <div class="cert" id="certCard">
          <div class="cert-ribbon">🏅</div>
          <div class="cert-corgis">
            ${C.one("milton", { className: "corgi--mini" })}
            ${C.one("mirian", { className: "corgi--mini", heart: true })}
          </div>
          <h2 class="cert-title">${ce.title}</h2>
          <div class="cert-rule"></div>
          <p class="cert-main">${ce.main}</p>
          <p class="cert-sub">${ce.sub}</p>
          <div class="cert-signs">
            ${ce.signatures
              .map(
                (s) => `
              <div class="cert-sign">
                ${C.pawPrint("sign-paw")}
                <span class="cert-sign-name">${s}</span>
                <span class="cert-sign-line"></span>
              </div>`
              )
              .join("")}
          </div>
          <button class="btn-primary cert-btn" id="certCelebrate">
            <span>Receber meu carinho</span>
          </button>
        </div>
      </section>`;
    }
  };

  function profile(m, variant, withHeart) {
    return `
    <section class="screen screen--profile profile--${variant}" data-screen="${variant}">
      ${backBar(m.name)}
      <div class="profile-hero">
        ${C.one(variant, { className: "corgi--hero", heart: !!withHeart })}
        <h2 class="profile-name">${m.name}</h2>
      </div>
      <p class="profile-desc">${m.desc}</p>

      <div class="info-card">
        <h3 class="info-h"><span>🏷️</span> Apelidos</h3>
        <div class="chip-row">
          ${m.nicknames.map((n) => `<span class="chip">${n}</span>`).join("")}
        </div>
      </div>

      <div class="info-row">
        <div class="info-card info-card--half">
          <h3 class="info-h"><span>🍽️</span> Comida favorita</h3>
          <p class="info-p">${m.food}</p>
        </div>
        <div class="info-card info-card--half">
          <h3 class="info-h"><span>💗</span> Mania mais fofa</h3>
          <p class="info-p">${m.quirk}</p>
        </div>
      </div>

      <div class="info-card">
        <h3 class="info-h"><span>📊</span> Medidores oficiais</h3>
        ${meters(m.meters)}
      </div>
    </section>`;
  }

  /* ---------- navigation ---------- */
  function go(name, opts) {
    if (busy || !screens[name]) return;
    opts = opts || {};
    busy = true;

    const reveal = () => {
      app.innerHTML = "";
      const node = el(screens[name]());
      app.appendChild(node);
      app.scrollTop = 0;
      current = name;
      wire(name, node);
      // animate meters / entrances after paint
      requestAnimationFrame(() => node.classList.add("is-in"));
      busy = false;
    };

    if (opts.instant) {
      reveal();
      return;
    }

    // paw-print curtain transition
    pawCurtain.classList.add("active");
    pawCurtain.innerHTML =
      C.pawPrint("c1") + C.pawPrint("c2") + C.pawPrint("c3") + C.pawPrint("c4");
    setTimeout(reveal, 360);
    setTimeout(() => pawCurtain.classList.remove("active"), 760);
    setTimeout(() => (pawCurtain.innerHTML = ""), 1000);
  }

  /* ---------- per-screen wiring ---------- */
  function wire(name, root) {
    // generic nav buttons
    root.querySelectorAll("[data-nav]").forEach((b) => {
      b.addEventListener("click", () => go(b.getAttribute("data-nav")));
    });

    // make corgis react to taps everywhere
    root.querySelectorAll(".corgi").forEach((svg) => {
      svg.addEventListener("click", (e) => {
        svg.classList.remove("is-poked");
        void svg.offsetWidth;
        svg.classList.add("is-poked");
        const r = svg.getBoundingClientRect();
        burstHearts(r.left + r.width / 2, r.top + r.height * 0.35, 4);
      });
    });

    if (name === "intro") wireIntro(root);
    if (name === "jeito") {
      root.querySelectorAll("[data-flip]").forEach((c) =>
        c.addEventListener("click", () => c.classList.toggle("is-flipped"))
      );
    }
    if (name === "momentos") {
      root.querySelectorAll("[data-expand]").forEach((c) =>
        c.addEventListener("click", () => c.classList.toggle("is-open"))
      );
    }
    if (name === "dizem") {
      root.querySelectorAll("[data-say]").forEach((c) =>
        c.addEventListener("click", (e) => {
          c.classList.add("is-pulse");
          setTimeout(() => c.classList.remove("is-pulse"), 600);
          burstHearts(e.clientX, e.clientY, 4);
        })
      );
    }
    if (name === "cartinhas") {
      root.querySelectorAll("[data-letter]").forEach((c) => {
        const btn = c.querySelector("[data-open-letter]");
        btn.addEventListener("click", (e) => {
          c.classList.toggle("is-open");
          if (c.classList.contains("is-open")) {
            const r = c.getBoundingClientRect();
            burstHearts(r.left + r.width / 2, r.top + 30, 5);
          }
        });
      });
    }
    if (name === "manual") {
      root.querySelectorAll(".rule-card").forEach((c) =>
        c.addEventListener("click", () => {
          c.classList.toggle("is-checked");
        })
      );
    }
    if (name === "certificado") wireCert(root);
  }

  function wireIntro(root) {
    const btn = root.querySelector("#enterBtn");
    const pair = root.querySelector("#sleepPair");
    btn.addEventListener("click", () => {
      if (busy) return;
      btn.disabled = true;
      // wake the corgis up gently
      pair.classList.add("is-waking");
      pair.querySelectorAll(".corgi").forEach((c) => c.classList.remove("is-sleeping"));
      const r = pair.getBoundingClientRect();
      setTimeout(() => burstHearts(r.left + r.width / 2, r.top + r.height / 2, 6), 500);
      // then drift into the menu
      setTimeout(() => go("menu"), 1300);
    });
  }

  function wireCert(root) {
    const btn = root.querySelector("#certCelebrate");
    const card = root.querySelector("#certCard");
    btn.addEventListener("click", (e) => {
      card.classList.add("is-celebrate");
      const r = card.getBoundingClientRect();
      // a shower of hearts across the certificate
      for (let i = 0; i < 18; i++) {
        setTimeout(
          () =>
            burstHearts(
              r.left + Math.random() * r.width,
              r.top + r.height * 0.25,
              1
            ),
          i * 60
        );
      }
      setTimeout(() => card.classList.remove("is-celebrate"), 1200);
    });
  }

  /* ---------- boot ---------- */
  go("intro", { instant: true });
})();
