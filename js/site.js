(() => {
  const c = window.VISION_CONTENT;

  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  function setText(selector, text) {
    $$(selector).forEach(el => el.textContent = text);
  }

  function setHref(selector, href) {
    $$(selector).forEach(el => el.href = href);
  }

  function toast(message) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(window.__visionToast);
    window.__visionToast = setTimeout(() => el.classList.remove("show"), 1800);
  }

  setText("[data-server-name]", c.server.name);
  setText("[data-server-ip]", c.server.ip);
  setText("[data-server-version]", c.server.version);
  setText("[data-year]", new Date().getFullYear());
  setHref("[data-discord-link]", c.server.discord);

  $$("[data-copy-ip]").forEach(btn => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(c.server.ip);
        toast("Server IP copied!");
      } catch {
        toast(c.server.ip);
      }
    });
  });

  const featureGrid = $("#features-grid");
  if (featureGrid) {
    featureGrid.innerHTML = c.features.map(f => `
      <article class="card">
        <div class="feature-icon">${f.icon}</div>
        <h3>${f.title}</h3>
        <p>${f.text}</p>
      </article>
    `).join("");
  }

  const rankGrid = $("#rank-grid");
  if (rankGrid) {
    rankGrid.innerHTML = c.ranks.map(rank => {
      const available = rank.buyUrl && rank.buyUrl !== "#";
      return `
        <article class="card rank-card ${rank.featured ? "featured" : ""}">
          ${rank.featured ? '<span class="rank-badge">Popular</span>' : ""}
          <div>
            <span class="eyebrow">${rank.name}</span>
            <div class="rank-price">${rank.price}</div>
          </div>
          <ul class="perk-list">
            ${rank.perks.map(p => `<li>${p}</li>`).join("")}
          </ul>
          <a class="btn ${available ? "btn-primary" : "btn-secondary"}"
             href="${available ? rank.buyUrl : "#"}"
             ${available ? 'target="_blank" rel="noopener"' : 'aria-disabled="true"'}>
             ${available ? "Buy " + rank.name : "Coming Soon"}
          </a>
        </article>
      `;
    }).join("");

    $$('a[aria-disabled="true"]', rankGrid).forEach(a => {
      a.addEventListener("click", e => e.preventDefault());
    });
  }

  const compare = $("#rank-compare-body");
  if (compare) {
    compare.innerHTML = c.ranks.map(rank => `
      <tr>
        <td><strong>${rank.name}</strong></td>
        <td>${rank.homeSlots}</td>
        <td>${rank.auctionSlots}</td>
        <td>${rank.orderSlots}</td>
        <td>${rank.enderChest}</td>
        <td>${rank.price}</td>
      </tr>
    `).join("");
  }

  const rules = $("#rules-list");
  if (rules) {
    rules.innerHTML = c.rules.map(rule => `
      <article class="card rule">
        <div>
          <h3>${rule.title}</h3>
          <p>${rule.text}</p>
        </div>
      </article>
    `).join("");
  }

  ["money", "kills", "playtime"].forEach(type => {
    const board = $(`#board-${type}`);
    if (!board) return;
    board.innerHTML = c.leaderboards[type].map((row, index) => `
      <div class="board-row">
        <div><span class="board-pos">#${index + 1}</span>${row.name}</div>
        <strong>${row.value}</strong>
      </div>
    `).join("");
  });
})();