/* Sem-3 timeline. Same card fields as before, plus an optional Learn more picture. */
(function (global) {
  let bound = false;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hasMore(b) {
    return !!String((b && (b.learnMore || b.more)) || "").trim();
  }

  function domId(s) {
    return String(s || "tl").replace(/[^A-Za-z0-9_-]/g, "") || "tl";
  }

  function prefersReducedMotion() {
    try {
      return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch {
      return false;
    }
  }

  function moreHtml(b, uid) {
    if (!hasMore(b)) return "";
    const panelId = `tl-more-${uid}`;
    const btnId = `tl-more-btn-${uid}`;
    const name = esc(b.name || "this milestone");
    const year = esc(b.year || "");
    return `<div class="tl-more" data-open="0">
      <button type="button" class="tl-more-btn" id="${btnId}" data-tl-more data-who="${name}" aria-expanded="false" aria-controls="${panelId}" aria-label="Learn more about ${name}${year ? ", " + year : ""}">
        <span class="tl-more-glyph" aria-hidden="true">+</span>
        <span class="tl-more-label">Learn more</span>
      </button>
      <div class="tl-more-panel" id="${panelId}" role="region" aria-labelledby="${btnId}" hidden inert>
        <div class="tl-more-inner"><div class="tl-more-body">${b.learnMore || b.more}</div></div>
      </div>
    </div>`;
  }

  function railToolsHtml(beats) {
    if (!(beats || []).some(hasMore)) return "";
    return `<div class="tl-rail-bar">
      <button type="button" class="tl-expand-all" data-tl-expand-all aria-pressed="false" aria-label="Expand all Learn more sections">
        <span class="tl-more-glyph" aria-hidden="true">+</span>
        <span class="tl-expand-label">Expand all</span>
      </button>
    </div>`;
  }

  function paintMore(block, open) {
    const btn = block.querySelector("[data-tl-more]");
    if (!btn) return;
    const name = btn.getAttribute("data-who") || "this milestone";
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", `${open ? "Show less about" : "Learn more about"} ${name}`);
    const glyph = btn.querySelector(".tl-more-glyph");
    const label = btn.querySelector(".tl-more-label");
    if (glyph) glyph.textContent = open ? "\u2212" : "+";
    if (label) label.textContent = open ? "Show less" : "Learn more";
  }

  function setMoreOpen(block, open) {
    const panel = block.querySelector(".tl-more-panel");
    if (!panel) return;
    const want = open ? "1" : "0";
    if (block.dataset.open === want) return;
    block.dataset.open = want;
    paintMore(block, open);
    const seq = String(Date.now()) + Math.random();
    block.dataset.seq = seq;
    if (open) {
      panel.hidden = false;
      panel.removeAttribute("inert");
      try { panel.inert = false; } catch { /* ignore */ }
      if (prefersReducedMotion()) {
        block.classList.add("is-open");
        return;
      }
      global.requestAnimationFrame(() => {
        global.requestAnimationFrame(() => {
          if (block.dataset.seq === seq && block.dataset.open === "1") block.classList.add("is-open");
        });
      });
      return;
    }
    block.classList.remove("is-open");
    const finish = () => {
      if (block.dataset.seq !== seq || block.dataset.open === "1") return;
      panel.hidden = true;
      try { panel.inert = true; } catch { panel.setAttribute("inert", ""); }
    };
    if (prefersReducedMotion()) {
      finish();
      return;
    }
    const onEnd = (ev) => {
      if (ev.target !== panel) return;
      panel.removeEventListener("transitionend", onEnd);
      finish();
    };
    panel.addEventListener("transitionend", onEnd);
    global.setTimeout(finish, 420);
  }

  function syncExpandAll(section) {
    const btn = section.querySelector("[data-tl-expand-all]");
    if (!btn) return;
    const blocks = [...section.querySelectorAll(".tl-more")];
    const allOpen = blocks.length > 0 && blocks.every((b) => b.dataset.open === "1");
    btn.setAttribute("aria-pressed", allOpen ? "true" : "false");
    btn.setAttribute("aria-label", allOpen ? "Collapse all Learn more sections" : "Expand all Learn more sections");
    const glyph = btn.querySelector(".tl-more-glyph");
    const label = btn.querySelector(".tl-expand-label");
    if (glyph) glyph.textContent = allOpen ? "\u2212" : "+";
    if (label) label.textContent = allOpen ? "Collapse all" : "Expand all";
  }

  function bindChrome() {
    if (bound) return;
    if (typeof document === "undefined" || !document.addEventListener) return;
    bound = true;
    document.addEventListener("click", (e) => {
      const moreBtn = e.target.closest("[data-tl-more]");
      if (moreBtn) {
        const block = moreBtn.closest(".tl-more");
        const section = moreBtn.closest(".evo");
        if (block) setMoreOpen(block, block.dataset.open !== "1");
        if (section) syncExpandAll(section);
        return;
      }
      const allBtn = e.target.closest("[data-tl-expand-all]");
      if (!allBtn) return;
      const section = allBtn.closest(".evo");
      if (!section) return;
      const open = allBtn.getAttribute("aria-pressed") !== "true";
      section.querySelectorAll(".tl-more").forEach((block) => setMoreOpen(block, open));
      syncExpandAll(section);
    });
  }

  function renderForTopic(topicId) {
    const data = (global.LLB && global.LLB.timelines && global.LLB.timelines[topicId]) || null;
    if (!data || !(data.beats || []).length) return "";
    const prefix = domId(topicId);
    const beats = (data.beats || [])
      .map((b, i) => `<li>
          <span class="tl-node" aria-hidden="true"></span>
          <article class="tl-card">
            <dl class="tl-fields">
              <div class="tl-field"><dt>Era / Year</dt><dd><span class="tl-year">${esc(b.year)}</span></dd></div>
              <div class="tl-field"><dt>Who</dt><dd><strong>${esc(b.name)}</strong></dd></div>
              <div class="tl-field"><dt>Landmark</dt><dd>${esc(b.work || "")}</dd></div>
              <div class="tl-field"><dt>What they said</dt><dd>${esc(b.doctrine || "")}</dd></div>
              <div class="tl-field"><dt>What they pushed back against</dt><dd>${esc(b.shift || "")}</dd></div>
            </dl>
            ${moreHtml(b, prefix + "-" + i)}
          </article>
        </li>`)
      .join("");
    const title = data.title ? `<h2 class="section-title">${esc(data.title)}</h2>` : `<h2 class="section-title">Timeline</h2>`;
    bindChrome();
    return `<section class="evo">${title}${railToolsHtml(data.beats)}<ol class="timeline">${beats}</ol></section>`;
  }

  function searchBlob(topicId) {
    const data = (global.LLB && global.LLB.timelines && global.LLB.timelines[topicId]) || null;
    if (!data) return "";
    return JSON.stringify(data).replace(/<[^>]+>/g, " ").toLowerCase();
  }

  global.LLBTimeline = { renderForTopic, searchBlob };
})(window);
