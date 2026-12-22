/**
 * ============================================================
 * RISHI THE EDITOR — DYNAMIC PORTFOLIO ENGINE & EDIT STUDIO
 * ============================================================
 * Reads from window.PORTFOLIO_CONFIG (portfolio-config.js)
 * plus any live edits saved in localStorage. Zero build step.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "rishi_portfolio_config_v5";
  const BOOKINGS_KEY = "rishi_portfolio_bookings_v1";
  let state = loadState();
  let bookings = loadBookings();
  let selectedSlot = "";
  let selectedVideoType = "";
  let selectedVideoFormat = "";
  let activeFilter = "all";
  let activeModalIndex = -1;
  let visibleProjectsCache = [];
  let activeStudioTab = "projects";
  let userWantsAudio = false;
  let resumeAudioAfterModal = false;
  let previewObserver = null;

  function loadBookings() {
    try {
      const raw = localStorage.getItem(BOOKINGS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [];
  }

  function saveBookings() {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch (_) {}
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    const base = deepClone(window.PORTFOLIO_CONFIG);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Object.assign({}, base, parsed);
      }
    } catch (_) {
      // Fallback safely to default config
    }
    return base;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast("Storage full (try smaller image file or use URL)");
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getToolMeta(code) {
    const found = (state.about.tools || []).find((t) => t.code === code);
    if (found) return found;
    return { code, name: code, color: "#fff", bg: "#222" };
  }

  function renderToolBadge(code, dark = false) {
    const meta = getToolMeta(code);
    return `<span class="tool-badge${dark ? " dark" : ""}" style="background:${esc(meta.bg)};color:${esc(meta.color)}" title="${esc(meta.name)}">${esc(meta.code)}</span>`;
  }

  function getSortedEnabledProjects() {
    return (state.projects || [])
      .filter((p) => p.enabled !== false)
      .slice()
      .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  }

  function toEmbedInfo(url) {
    const clean = (url || "").trim();
    if (!clean) return { type: "none", src: "" };

    // Google Drive file link -> /preview iframe
    const driveMatch =
      clean.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/) ||
      clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && clean.includes("drive.google.com")) {
      return {
        type: "iframe",
        src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`
      };
    }

    // YouTube
    const ytMatch = clean.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([a-zA-Z0-9_-]{6,})/);
    if (ytMatch) {
      return {
        type: "iframe",
        src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`
      };
    }

    // Vimeo
    const vmMatch = clean.match(/vimeo\.com\/(\d+)/);
    if (vmMatch) {
      return {
        type: "iframe",
        src: `https://player.vimeo.com/video/${vmMatch[1]}?autoplay=1`
      };
    }

    // Direct MP4 / WebM
    if (/\.(mp4|webm|mov)(\?|$)/i.test(clean)) {
      return { type: "video", src: clean };
    }

    return { type: "iframe", src: clean };
  }

  /* ==================== RENDER ALL ==================== */
  function renderAll() {
    renderBrandAndHero();
    renderAbout();
    renderMarquees();
    renderShowreel();
    renderFiltersAndCategories();
    renderServices();
    renderContactAndFooter();
    renderBookingSection();
    observeReveals();
    observeAutoplayVideos();
  }

  function renderBrandAndHero() {
    const b = state.brand;
    const c = state.contact;
    document.title = `${b.name} — ${b.heroTitleTop} ${b.heroTitleBottom} ${b.heroYear}`;
    setText("nav-brand-name", "");
    const navBrand = document.getElementById("nav-brand-name");
    if (navBrand) {
      const parts = b.name.split(" ");
      navBrand.innerHTML = `${esc(parts[0])} <span class="brand-sub">${esc(parts.slice(1).join(" "))}</span>`;
    }
    setText("hero-availability", b.availability);
    setText("hero-title-top", b.heroTitleTop);
    setText("hero-title-bottom", b.heroTitleBottom);
    setText("hero-year", b.heroYear);
    setText("hero-script", b.heroScriptTag);
    setText("hero-tagline", b.tagline);

    const heroIgLink = document.getElementById("hero-ig-link");
    if (heroIgLink) heroIgLink.href = c.instagramUrl;
    setText("hero-ig-handle", c.instagramHandle);

    // Sync hero floating thumbs with enabled wide/vertical projects
    const enabled = getSortedEnabledProjects();
    const wide = enabled.find((p) => p.aspect === "16:9");
    const vert = enabled.find((p) => p.aspect === "9:16");
    const fl = document.getElementById("hero-float-left");
    const fr = document.getElementById("hero-float-right");
    if (fl && wide && wide.thumbnail) fl.src = wide.thumbnail;
    if (fr && vert && vert.thumbnail) fr.src = vert.thumbnail;
  }

  function renderAbout() {
    const a = state.about;
    setText("about-greeting", a.greeting);
    setText("about-display-name", a.displayName);
    setText("about-role-stamp", a.roleStamp);
    setText("about-signature-note", a.signatureNote);

    const img = document.getElementById("about-photo");
    const frame = document.getElementById("portrait-frame");
    const placeholder = document.getElementById("portrait-placeholder");
    if (img && placeholder) {
      if (a.profilePhoto) {
        img.src = a.profilePhoto;
        img.hidden = false;
        placeholder.hidden = true;
        const cutoutMode = a.isCutout === true || a.profilePhoto.includes("cutout");
        if (frame) frame.classList.toggle("is-cutout", cutoutMode);
        if (cutoutMode) {
          img.style.objectPosition = `50% 100%`;
          img.style.transformOrigin = `50% 100%`;
          img.style.transform = `scale(${(a.photoZoom ?? 100) / 100})`;
        } else {
          img.style.objectPosition = `${a.photoPositionX ?? 50}% ${a.photoPositionY ?? 22}%`;
          img.style.transformOrigin = `${a.photoPositionX ?? 50}% ${a.photoPositionY ?? 22}%`;
          img.style.transform = `scale(${(a.photoZoom ?? 100) / 100})`;
        }
      } else {
        if (frame) frame.classList.remove("is-cutout");
        img.removeAttribute("src");
        img.hidden = true;
        placeholder.hidden = false;
      }
    }

    const bio = document.getElementById("about-paragraphs");
    if (bio) {
      bio.innerHTML = (a.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
    }

    const hl = document.getElementById("about-highlights");
    if (hl) {
      hl.innerHTML = (a.highlights || [])
        .map(
          (item) => `
        <div class="highlight-item">
          <div class="highlight-year">${esc(item.year)}</div>
          <div class="highlight-title">${esc(item.title)}</div>
          <div class="highlight-detail">${esc(item.detail)}</div>
        </div>`
        )
        .join("");
    }

    const appList = document.getElementById("about-approach");
    if (appList) {
      appList.innerHTML = (a.approach || []).map((x) => `<li>${esc(x)}</li>`).join("");
    }

    const toolsRow = document.getElementById("about-tools");
    if (toolsRow) {
      toolsRow.innerHTML = (a.tools || []).map((t) => renderToolBadge(t.code)).join("");
    }

    if (a.adaptabilityCallout) {
      setText("adapt-label", a.adaptabilityCallout.label);
      setText("adapt-title", a.adaptabilityCallout.title);
      setText("adapt-text", a.adaptabilityCallout.text);
    }

    const pol = document.getElementById("polaroid-strip");
    if (pol) {
      pol.innerHTML = (a.polaroids || [])
        .map(
          (p) => `
        <figure class="polaroid-card">
          <img src="${esc(p.thumb)}" alt="${esc(p.caption)}" loading="lazy" />
          <figcaption><span>${esc(p.caption)}</span></figcaption>
        </figure>`
        )
        .join("");
    }
  }

  function renderMarquees() {
    const items = state.marqueeItems || [];
    const html = [...items, ...items, ...items, ...items]
      .map((label) => `<span class="marquee-item"><span class="marquee-dot"></span>${esc(label)}</span>`)
      .join("");
    const top = document.getElementById("marquee-track");
    const bot = document.getElementById("footer-marquee-track");
    if (top) top.innerHTML = html;
    if (bot) bot.innerHTML = html;
  }

  function renderShowreel() {
    const s = state.showreel;
    const section = document.getElementById("showreel");
    if (!section) return;
    if (!s || s.enabled === false) {
      section.hidden = true;
      return;
    }
    section.hidden = false;

    setText("showreel-title", s.title);
    setText("showreel-script", s.subtitle);
    setText("showreel-caption", s.caption);

    const statsEl = document.getElementById("showreel-stats");
    if (statsEl) {
      statsEl.innerHTML = (s.stats || [])
        .map(
          (st) => `
        <div class="stat-box">
          <div class="stat-value">${esc(st.value)}</div>
          <div class="stat-label">${esc(st.label)}</div>
        </div>`
        )
        .join("");
    }

    const enabled = getSortedEnabledProjects();
    const featured = enabled.find((p) => p.id === s.featuredProjectId) || enabled[0];
    const stage = document.getElementById("showreel-stage");
    if (stage && featured) {
      const idx = enabled.indexOf(featured);
      const mediaHtml = featured.previewUrl
        ? `<video class="autoplay-preview" src="${esc(featured.previewUrl)}" poster="${esc(featured.thumbnail)}" muted loop playsinline preload="metadata"></video>`
        : `<img src="${esc(featured.thumbnail)}" alt="${esc(featured.title)}" />`;
      stage.innerHTML = `
        <div class="showreel-card ${featured.aspect === "9:16" ? "is-vertical" : ""}" data-open-id="${esc(featured.id)}" role="button" tabindex="0" aria-label="Play featured cut: ${esc(featured.title)}">
          ${mediaHtml}
          <div class="showreel-overlay">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="card-pill red">${featured.previewUrl ? '<span class="preview-live-dot"></span>' : ""}FEATURED • ${esc(featured.aspect)}</span>
              <span class="card-pill">${esc(featured.duration)}</span>
            </div>
            <div>
              <p style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.1em;text-transform:uppercase;color:#ffd0cc;margin-bottom:4px;">${esc(featured.categoryLabel)}</p>
              <h3 style="font-family:var(--font-display);font-size:1.35rem;color:#fff;">${esc(featured.title)}</h3>
            </div>
          </div>
          <div class="play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </div>
        </div>
      `;
      const card = stage.querySelector(".showreel-card");
      if (card) {
        card.addEventListener("click", () => {
          visibleProjectsCache = enabled;
          openModal(idx);
        });
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            visibleProjectsCache = enabled;
            openModal(idx);
          }
        });
      }
    }
  }

  function renderFiltersAndCategories() {
    const enabled = getSortedEnabledProjects();
    visibleProjectsCache =
      activeFilter === "all"
        ? enabled
        : enabled.filter((p) => p.category === activeFilter);

    const pills = document.getElementById("filter-pills");
    if (pills) {
      const catCounts = {};
      enabled.forEach((p) => {
        catCounts[p.category] = (catCounts[p.category] || 0) + 1;
      });
      const buttons = [
        `<button type="button" class="filter-pill ${activeFilter === "all" ? "active" : ""}" data-filter="all">All (${enabled.length})</button>`
      ];
      (state.categories || []).forEach((cat) => {
        if (!catCounts[cat.id]) return;
        buttons.push(
          `<button type="button" class="filter-pill ${activeFilter === cat.id ? "active" : ""}" data-filter="${esc(cat.id)}">${esc(cat.filterLabel)} (${catCounts[cat.id]})</button>`
        );
      });
      pills.innerHTML = buttons.join("");
      pills.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilter = btn.dataset.filter;
          renderFiltersAndCategories();
          document.querySelectorAll("#category-sections .reveal").forEach((el) => el.classList.add("is-visible"));
          observeAutoplayVideos();
        });
      });
    }

    const wrap = document.getElementById("category-sections");
    if (!wrap) return;

    const catsToShow = (state.categories || []).filter((cat) => {
      if (activeFilter !== "all" && cat.id !== activeFilter) return false;
      return enabled.some((p) => p.category === cat.id);
    });

    wrap.innerHTML = catsToShow
      .map((cat) => {
        const items = enabled.filter((p) => p.category === cat.id);
        const allVert = items.every((p) => p.aspect === "9:16");
        let gridClass = "cols-wide";
        if (items.length === 1) {
          gridClass = allVert ? "cols-single-vertical" : "cols-single";
        } else if (allVert) {
          gridClass = "cols-reels";
        }

        const cardsHtml = items
          .map((p) => {
            const modalIdx = visibleProjectsCache.indexOf(p);
            const ratioClass = p.aspect === "9:16" ? "ratio-vertical" : "ratio-wide";
            const cardMedia = p.previewUrl
              ? `<video class="autoplay-preview" src="${esc(p.previewUrl)}" poster="${esc(p.thumbnail)}" muted loop playsinline preload="metadata"></video>`
              : `<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" loading="lazy" />`;
            return `
            <article class="video-card ${ratioClass} reveal" data-idx="${modalIdx}" role="button" tabindex="0" aria-label="Watch ${esc(p.title)}">
              <div class="card-media">
                ${cardMedia}
                <div class="card-media-overlay"></div>
                <div class="card-top-badges">
                  <span class="card-pill red">${p.previewUrl ? '<span class="preview-live-dot"></span>' : ""}${esc(p.aspect)}</span>
                  <span class="card-pill">${esc(p.duration)}</span>
                </div>
                <div class="play-circle sm" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                </div>
              </div>
              <div class="card-body">
                <h4 class="card-title">${esc(p.title)}</h4>
                <p class="card-summary">${esc(p.shortSummary || p.description)}</p>
                <div class="card-foot">
                  <span>${esc(p.client || p.categoryLabel)}</span>
                  <span class="card-watch-cta">WATCH →</span>
                </div>
              </div>
            </article>`;
          })
          .join("");

        return `
        <div class="category-block" id="cat-${esc(cat.id)}">
          <div class="container category-layout">
            <aside class="category-info reveal">
              <div class="category-index">${esc(cat.indexLabel)}</div>
              <h3 class="category-title">${esc(cat.title)}</h3>
              <p class="category-subtitle">${esc(cat.subtitle)}</p>
              <p class="category-desc">${esc(cat.description)}</p>
              <div class="tools-used-label">Tools I used :)</div>
              <div class="tool-badge-row">
                ${(cat.tools || []).map((code) => renderToolBadge(code, true)).join("")}
              </div>
            </aside>

            <div class="category-gallery ${gridClass}">
              ${cardsHtml}
            </div>
          </div>
        </div>`;
      })
      .join("");

    wrap.querySelectorAll(".video-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      card.addEventListener("click", () => openModal(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(idx);
        }
      });
    });
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;
    grid.innerHTML = (state.services || [])
      .map(
        (sv) => `
      <div class="service-card reveal">
        <div class="service-num">${esc(sv.num)}</div>
        <h3>${esc(sv.title)}</h3>
        <p>${esc(sv.desc)}</p>
      </div>`
      )
      .join("");
  }

  function renderContactAndFooter() {
    const c = state.contact;
    const b = state.brand;
    setText("contact-headline", c.ctaHeadline);
    setText("contact-subtext", c.ctaSubtext);
    setText("contact-location", c.location);

    const igBtn = document.getElementById("contact-ig-btn");
    if (igBtn) igBtn.href = c.instagramUrl;
    setText("contact-ig-handle", c.instagramHandle);

    const emBtn = document.getElementById("contact-email-btn");
    if (emBtn) {
      emBtn.href = c.gmailUrl || `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(c.email)}`;
    }
    setText("contact-email", c.email);

    const waBtn = document.getElementById("contact-wa-btn");
    if (waBtn) {
      const rawWa = (c.whatsappRaw || c.whatsapp || c.phone || "").replace(/[^\d]/g, "");
      if (rawWa) {
        const waNum = rawWa.length === 10 ? "91" + rawWa : rawWa;
        const waMsg = c.whatsappMessage || "Hi Rishi, I saw your portfolio and would like to book an edit!";
        waBtn.hidden = false;
        waBtn.href = `https://wa.me/${waNum}?text=${encodeURIComponent(waMsg)}`;
        setText("contact-wa-text", c.whatsapp || c.phone || rawWa);
      } else {
        waBtn.hidden = true;
      }
    }

    setText("footer-badge", b.footerBadge);
    setText("footer-year", b.copyrightYear);
    const fIg = document.getElementById("footer-ig-link");
    if (fIg) {
      fIg.href = c.instagramUrl;
      fIg.textContent = c.instagramHandle;
    }
  }

  /* ==================== MODAL ==================== */
  function openModal(index) {
    if (index < 0 || index >= visibleProjectsCache.length) return;
    activeModalIndex = index;
    const p = visibleProjectsCache[index];
    const modal = document.getElementById("video-modal");
    const playerWrap = document.getElementById("modal-player-wrap");

    playerWrap.classList.toggle("vertical", p.aspect === "9:16");
    const embed = toEmbedInfo(p.videoUrl);
    if (embed.type === "video") {
      playerWrap.innerHTML = `<video src="${esc(embed.src)}" poster="${esc(p.thumbnail)}" controls autoplay playsinline></video>`;
    } else if (embed.type === "iframe") {
      playerWrap.innerHTML = `<iframe src="${esc(embed.src)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="${esc(p.title)}"></iframe>`;
    } else {
      playerWrap.innerHTML = `<img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" style="max-height:520px;object-fit:contain;" />`;
    }

    setText("modal-cat", `${p.categoryLabel} • ${p.aspect}`);
    setText("modal-title", p.title);
    setText("modal-desc", p.description || p.shortSummary);

    document.getElementById("modal-specs").innerHTML = `
      <div><dt>Client / Event</dt><dd>${esc(p.client || "—")}</dd></div>
      <div><dt>Role</dt><dd>${esc(p.role || "Video Editor")}</dd></div>
      <div><dt>Duration</dt><dd>${esc(p.duration || "—")}</dd></div>
      <div><dt>Format</dt><dd>${esc(p.resolution || p.aspect)} • ${esc(p.fps || "30 fps")}</dd></div>
    `;

    document.getElementById("modal-tags").innerHTML = (p.tags || [])
      .map((t) => `<span class="tag-chip">${esc(t)}</span>`)
      .join("");

    document.getElementById("modal-tools").innerHTML = (p.tools || [])
      .map((code) => renderToolBadge(code, true))
      .join("");

    const ext = document.getElementById("modal-external-link");
    if (ext) ext.href = p.videoUrl || "#";

    // Pause entry song cleanly while watching a video inside modal
    const audioEl = document.getElementById("entry-audio");
    if (audioEl && !audioEl.paused) {
      resumeAudioAfterModal = true;
      audioEl.pause();
      updateSoundUI(false);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("video-modal");
    const playerWrap = document.getElementById("modal-player-wrap");
    if (playerWrap) playerWrap.innerHTML = "";
    modal.hidden = true;
    document.body.style.overflow = "";
    activeModalIndex = -1;

    if (resumeAudioAfterModal && userWantsAudio) {
      resumeAudioAfterModal = false;
      const audioEl = document.getElementById("entry-audio");
      if (audioEl) {
        audioEl.play().then(() => updateSoundUI(true)).catch(() => {});
      }
    }
  }

  /* ==================== SCROLL-TRIGGERED AUTOPLAY ==================== */
  function observeAutoplayVideos() {
    if (previewObserver) previewObserver.disconnect();
    const vids = document.querySelectorAll("video.autoplay-preview");
    if (!vids.length) return;

    if (!("IntersectionObserver" in window)) {
      vids.forEach((v) => v.play().catch(() => {}));
      return;
    }

    previewObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            v.muted = true;
            const p = v.play();
            if (p && p.catch) p.catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: [0, 0.3, 0.65] }
    );
    vids.forEach((v) => previewObserver.observe(v));
  }

  /* ==================== ENTRY SONG PLAYER ==================== */
  function updateSoundUI(isPlaying) {
    const fab = document.getElementById("sound-fab");
    const eq = document.getElementById("sound-eq");
    const lbl = document.getElementById("sound-label");
    if (fab) fab.classList.toggle("is-playing", isPlaying);
    if (eq) eq.classList.toggle("on", isPlaying);
    if (lbl) lbl.textContent = isPlaying ? "Music On" : "Music Off";
  }

  function initEntrySong() {
    const cfg = state.entrySong || { enabled: false };
    const curtain = document.getElementById("entry-curtain");
    const audio = document.getElementById("entry-audio");
    const fab = document.getElementById("sound-fab");

    if (!cfg.enabled || !cfg.src || !audio) {
      if (curtain) curtain.classList.add("is-dismissed");
      if (fab) fab.hidden = true;
      return;
    }

    audio.src = cfg.src;
    audio.loop = cfg.loop !== false;
    audio.volume = typeof cfg.volume === "number" ? cfg.volume : 0.45;

    const dismissCurtain = () => {
      if (curtain) curtain.classList.add("is-dismissed");
    };

    const playBtn = document.getElementById("entry-play-btn");
    const muteBtn = document.getElementById("entry-mute-btn");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        userWantsAudio = true;
        dismissCurtain();
        audio.play().then(() => updateSoundUI(true)).catch(() => {
          updateSoundUI(false);
          showToast("Tap Music Off at bottom-left to play audio");
        });
      });
    }
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        userWantsAudio = false;
        dismissCurtain();
        updateSoundUI(false);
      });
    }

    if (fab) {
      fab.addEventListener("click", () => {
        if (audio.paused) {
          userWantsAudio = true;
          audio.play().then(() => updateSoundUI(true)).catch(() => showToast("Browser blocked audio playback"));
        } else {
          userWantsAudio = false;
          audio.pause();
          updateSoundUI(false);
        }
      });
    }
  }

  function bindCopyButtons() {
    document.querySelectorAll(".tile-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.copyTarget;
        const val = btn.dataset.copyValue || (targetId ? document.getElementById(targetId)?.textContent?.trim() : "");
        if (!val) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(() => {
            showToast(`Copied: ${val}`);
            btn.textContent = "Copied!";
            setTimeout(() => (btn.textContent = "Copy"), 1500);
          }).catch(() => showToast(val));
        } else {
          showToast(val);
        }
      });
    });
  }

  /* ==================== APPOINTMENT BOOKING SYSTEM ==================== */
  function getBookingConfig() {
    return state.booking || {
      notifyEmail: state.contact.email || "rishikeshabathini@gmail.com",
      notifyWhatsApp: (state.contact.whatsappRaw || state.contact.phone || "8639892527").replace(/[^\d]/g, ""),
      timeSlots: ["10:00 AM", "12:00 PM", "02:30 PM", "05:00 PM", "07:30 PM"],
      videoTypes: ["Instagram Reel / Short", "YouTube / Storytelling", "Cinematic Aftermovie", "Commercial / Movie Promo", "Motion Graphics / Reveal", "Custom / Other"],
      videoFormats: ["9:16 Vertical", "16:9 Widescreen", "4:5 Portrait", "1:1 Square", "Multi-Format Bundle"]
    };
  }

  function getNotifyWhatsAppNumber() {
    const num = (getBookingConfig().notifyWhatsApp || state.contact.phone || "8639892527").replace(/[^\d]/g, "");
    return num.length === 10 ? "91" + num : num;
  }

  function buildBookingMessage(bk, actionLabel) {
    return [
      `${actionLabel === "CANCELLED" ? "❌ APPOINTMENT CANCELLED" : "✅ NEW EDIT APPOINTMENT"}`,
      `Booking ID: ${bk.id}`,
      `Client: ${bk.name}`,
      `Phone: ${bk.phone}`,
      `Email: ${bk.email}`,
      `Date: ${bk.date}`,
      `Time Slot: ${bk.slot}`,
      `Video Type: ${bk.videoType}`,
      `Format: ${bk.videoFormat}`,
      bk.notes ? `Brief: ${bk.notes}` : null
    ].filter(Boolean).join("\n");
  }

  async function sendEmailIntimation(bk, actionLabel) {
    const targetEmail = getBookingConfig().notifyEmail || state.contact.email || "rishikeshabathini@gmail.com";
    const subject = actionLabel === "CANCELLED"
      ? `[CANCELLED] Edit Slot ${bk.id} — ${bk.name}`
      : `[NEW BOOKING] Edit Slot ${bk.id} — ${bk.name}`;
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 4000) : null;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          _captcha: "false",
          status: actionLabel,
          booking_id: bk.id,
          client_name: bk.name,
          client_phone: bk.phone,
          client_email: bk.email,
          preferred_date: bk.date,
          time_slot: bk.slot,
          video_type: bk.videoType,
          video_format: bk.videoFormat,
          project_brief: bk.notes || "—"
        })
      });
      return res.ok;
    } catch (_) {
      return false;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function renderBookingSection() {
    const cfg = getBookingConfig();
    const dateInput = document.getElementById("bk-date");
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000);
      const iso = tomorrow.toISOString().split("T")[0];
      dateInput.min = new Date().toISOString().split("T")[0];
      dateInput.value = iso;
    }
    const chosenDate = dateInput ? dateInput.value : "";

    if (!selectedVideoType) selectedVideoType = cfg.videoTypes[0];
    if (!selectedVideoFormat) selectedVideoFormat = cfg.videoFormats[0];

    const slotsEl = document.getElementById("bk-slots");
    if (slotsEl) {
      const takenSlots = new Set(
        bookings.filter((b) => b.status === "CONFIRMED" && b.date === chosenDate).map((b) => b.slot)
      );
      if (takenSlots.has(selectedSlot)) selectedSlot = "";
      slotsEl.innerHTML = cfg.timeSlots
        .map((slot) => {
          const isTaken = takenSlots.has(slot);
          const isSel = selectedSlot === slot && !isTaken;
          return `<button type="button" class="choice-pill ${isSel ? "selected" : ""} ${isTaken ? "booked" : ""}" data-slot="${esc(slot)}" ${isTaken ? "disabled" : ""}>${esc(slot)}${isTaken ? " (Booked)" : ""}</button>`;
        })
        .join("");
      slotsEl.querySelectorAll("[data-slot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedSlot = btn.dataset.slot;
          renderBookingSection();
        });
      });
    }

    const typeEl = document.getElementById("bk-video-types");
    if (typeEl) {
      typeEl.innerHTML = cfg.videoTypes
        .map((t) => `<button type="button" class="choice-pill ${selectedVideoType === t ? "selected" : ""}" data-vtype="${esc(t)}">${esc(t)}</button>`)
        .join("");
      typeEl.querySelectorAll("[data-vtype]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedVideoType = btn.dataset.vtype;
          renderBookingSection();
        });
      });
    }

    const fmtEl = document.getElementById("bk-video-formats");
    if (fmtEl) {
      fmtEl.innerHTML = cfg.videoFormats
        .map((f) => `<button type="button" class="choice-pill ${selectedVideoFormat === f ? "selected" : ""}" data-vfmt="${esc(f)}">${esc(f)}</button>`)
        .join("");
      fmtEl.querySelectorAll("[data-vfmt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedVideoFormat = btn.dataset.vfmt;
          renderBookingSection();
        });
      });
    }

    renderBookingsList();
  }

  function renderBookingsList() {
    const wrap = document.getElementById("my-bookings-wrap");
    const list = document.getElementById("bookings-list");
    if (!wrap || !list) return;
    if (!bookings.length) {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    const waNum = getNotifyWhatsAppNumber();
    const targetEmail = getBookingConfig().notifyEmail || state.contact.email;

    list.innerHTML = bookings
      .slice()
      .reverse()
      .map((bk) => {
        const msg = buildBookingMessage(bk, bk.status);
        const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
        const mailUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(`[${bk.status}] Edit Appointment ${bk.id}`)}&body=${encodeURIComponent(msg)}`;
        return `
        <div class="booking-item ${bk.status === "CANCELLED" ? "cancelled" : ""}">
          <div class="booking-item-top">
            <span class="booking-id">${esc(bk.id)}</span>
            <span class="booking-status-pill">${esc(bk.status)}</span>
          </div>
          <div class="booking-item-meta">
            <strong>${esc(bk.name)}</strong> (${esc(bk.phone)})<br/>
            ${esc(bk.email)}<br/>
            <strong>${esc(bk.date)} • ${esc(bk.slot)}</strong><br/>
            ${esc(bk.videoType)} · ${esc(bk.videoFormat)}
          </div>
          <div class="booking-item-actions">
            <a class="studio-mini-btn" href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp Alert ↗</a>
            <a class="studio-mini-btn" href="${mailUrl}">Email Alert</a>
            ${bk.status === "CONFIRMED" ? `<button type="button" class="studio-mini-btn danger" data-cancel-bk="${esc(bk.id)}">Cancel Slot</button>` : ""}
          </div>
        </div>`;
      })
      .join("");

    list.querySelectorAll("[data-cancel-bk]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await cancelBookingById(btn.dataset.cancelBk);
      });
    });
  }

  async function cancelBookingById(bookingId) {
    const bk = bookings.find((x) => x.id === bookingId);
    if (!bk || bk.status === "CANCELLED") return;
    bk.status = "CANCELLED";
    bk.cancelledAt = new Date().toISOString();
    saveBookings();
    renderBookingSection();
    if (!document.getElementById("studio-drawer").hidden && activeStudioTab === "bookings") {
      renderStudioTab();
    }

    const waNum = getNotifyWhatsAppNumber();
    const msg = buildBookingMessage(bk, "CANCELLED");
    const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
    const banner = document.getElementById("bk-status-banner");
    if (banner) {
      banner.hidden = false;
      banner.classList.remove("error");
      banner.innerHTML = `
        <strong>Appointment ${esc(bk.id)} cancelled</strong> — the slot (${esc(bk.date)} • ${esc(bk.slot)}) is now free again.
        <span id="bk-cancel-status">Sending cancellation email alert...</span>
        <div class="booking-status-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Notify Cancellation on WhatsApp ↗</a>
        </div>`;
    }
    showToast(`Cancelled ${bk.id} — slot released`);

    sendEmailIntimation(bk, "CANCELLED").then((emailSent) => {
      const st = document.getElementById("bk-cancel-status");
      if (!st) return;
      st.textContent = emailSent
        ? "Cancellation email notification sent to Rishi."
        : "Tap WhatsApp below to send the instant cancellation alert to Rishi.";
    });
  }

  function bindBookingEvents() {
    const dateInput = document.getElementById("bk-date");
    if (dateInput) {
      dateInput.addEventListener("change", renderBookingSection);
    }

    const form = document.getElementById("booking-form");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const banner = document.getElementById("bk-status-banner");
      const name = document.getElementById("bk-name").value.trim();
      const phone = document.getElementById("bk-phone").value.trim();
      const email = document.getElementById("bk-email").value.trim();
      const date = document.getElementById("bk-date").value;
      const notes = document.getElementById("bk-notes").value.trim();

      if (!name || !phone || !email || !date || !selectedSlot || !selectedVideoType || !selectedVideoFormat) {
        banner.hidden = false;
        banner.classList.add("error");
        banner.textContent = "Please fill in your Name, Contact Number, Email, Date, Time Slot, Video Type, and Format.";
        return;
      }

      const submitBtn = document.getElementById("bk-submit-btn");
      const bk = {
        id: "RSH-" + Math.floor(1000 + Math.random() * 9000),
        status: "CONFIRMED",
        name,
        phone,
        email,
        date,
        slot: selectedSlot,
        videoType: selectedVideoType,
        videoFormat: selectedVideoFormat,
        notes,
        createdAt: new Date().toISOString()
      };

      bookings.push(bk);
      saveBookings();
      selectedSlot = "";
      form.reset();
      renderBookingSection();

      const msg = buildBookingMessage(bk, "CONFIRMED");
      const waNum = getNotifyWhatsAppNumber();
      const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
      const targetEmail = getBookingConfig().notifyEmail || state.contact.email;
      const mailUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(`[NEW BOOKING] ${bk.id} — ${bk.name}`)}&body=${encodeURIComponent(msg)}`;

      // Show confirmation banner IMMEDIATELY (never block UI on webhook!)
      banner.hidden = false;
      banner.classList.remove("error");
      banner.innerHTML = `
        <strong>Appointment Confirmed — ${esc(bk.id)}!</strong><br/>
        Slot reserved: <strong>${esc(bk.date)} • ${esc(bk.slot)}</strong> for <strong>${esc(bk.videoType)} (${esc(bk.videoFormat)})</strong>.<br/>
        <span id="bk-email-status">Sending email alert to <strong>${esc(targetEmail)}</strong>...</span>
        <div class="booking-status-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Send WhatsApp Alert to Rishi ↗</a>
          <a href="${mailUrl}" class="btn btn-outline btn-sm">Send Email Copy ↗</a>
        </div>`;

      submitBtn.disabled = false;
      submitBtn.textContent = "Confirm & Book Appointment →";
      showToast(`Booked ${bk.id}!`);

      sendEmailIntimation(bk, "CONFIRMED").then((emailSent) => {
        const st = document.getElementById("bk-email-status");
        if (!st) return;
        st.innerHTML = emailSent
          ? `Email alert sent automatically to <strong>${esc(targetEmail)}</strong>!`
          : `Tap WhatsApp (<strong>8639892527</strong>) or Email Copy below to notify Rishi instantly.`;
      });
    });
  }

  /* ==================== LIVE EDIT STUDIO ==================== */
  function openStudio(tab = "projects") {
    activeStudioTab = tab;
    document.getElementById("studio-drawer").hidden = false;
    document.querySelectorAll(".studio-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    renderStudioTab();
  }

  function closeStudio() {
    document.getElementById("studio-drawer").hidden = true;
  }

  function renderStudioTab() {
    const body = document.getElementById("studio-body");
    if (!body) return;

    if (activeStudioTab === "projects") {
      const catOptions = (state.categories || [])
        .map((c) => `<option value="${esc(c.id)}">${esc(c.title)}</option>`)
        .join("");

      body.innerHTML = `
        <button type="button" class="btn btn-primary btn-sm" id="st-add-project">+ Add New Project</button>
        ${(state.projects || [])
          .slice()
          .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
          .map(
            (p, idx, arr) => `
          <div class="studio-card" data-pid="${esc(p.id)}">
            <div class="studio-card-head">
              <span class="studio-card-title">#${idx + 1} · ${esc(p.title)}</span>
              <div class="studio-card-actions">
                <button type="button" class="studio-mini-btn ${p.enabled !== false ? "active" : ""}" data-act="toggle">${p.enabled !== false ? "ON" : "OFF"}</button>
                <button type="button" class="studio-mini-btn" data-act="up" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="studio-mini-btn" data-act="down" ${idx === arr.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="studio-mini-btn danger" data-act="del">✕</button>
              </div>
            </div>
            <div class="studio-field"><label>Title</label><input data-f="title" value="${esc(p.title)}" /></div>
            <div class="studio-row-2">
              <div class="studio-field"><label>Category</label><select data-f="category">${catOptions.replace(`value="${esc(p.category)}"`, `value="${esc(p.category)}" selected`)}</select></div>
              <div class="studio-field"><label>Aspect Ratio</label><select data-f="aspect"><option value="9:16" ${p.aspect === "9:16" ? "selected" : ""}>9:16 Vertical</option><option value="16:9" ${p.aspect === "16:9" ? "selected" : ""}>16:9 Wide</option></select></div>
            </div>
            <div class="studio-row-2">
              <div class="studio-field"><label>Duration</label><input data-f="duration" value="${esc(p.duration)}" /></div>
              <div class="studio-field"><label>Client / Event</label><input data-f="client" value="${esc(p.client || "")}" /></div>
            </div>
            <div class="studio-field"><label>Video Link (Drive / YouTube / MP4)</label><input data-f="videoUrl" value="${esc(p.videoUrl)}" /></div>
            <div class="studio-field"><label>Thumbnail Path or URL</label><input data-f="thumbnail" value="${esc(p.thumbnail)}" /></div>
            <div class="studio-field"><label>Short Summary</label><textarea data-f="shortSummary">${esc(p.shortSummary || "")}</textarea></div>
            <div class="studio-field"><label>Full Description (Lightbox)</label><textarea data-f="description">${esc(p.description || "")}</textarea></div>
          </div>`
          )
          .join("")}
      `;

      document.getElementById("st-add-project").addEventListener("click", () => {
        const nextOrder = (state.projects.length || 0) + 1;
        state.projects.push({
          id: "project-" + Date.now(),
          enabled: true,
          order: nextOrder,
          title: "New Video Project",
          category: "instagram-reels",
          categoryLabel: "Instagram Reels",
          aspect: "9:16",
          duration: "0:30",
          fps: "30 fps",
          resolution: "1080×1920",
          client: "Client Name",
          role: "Video Editor",
          videoUrl: "",
          thumbnail: "assets/thumbs/p01_aha.jpg",
          tools: ["Pr", "Ae"],
          tags: ["New Edit"],
          shortSummary: "Add a short pitch for this edit.",
          description: "Describe the editing approach, storytelling, transitions, and result."
        });
        saveState();
        renderAll();
        renderStudioTab();
        showToast("Added new project at bottom");
      });

      body.querySelectorAll(".studio-card").forEach((card) => {
        const pid = card.dataset.pid;
        const proj = state.projects.find((x) => x.id === pid);
        if (!proj) return;

        card.querySelectorAll("[data-f]").forEach((input) => {
          input.addEventListener("input", () => {
            const field = input.dataset.f;
            proj[field] = input.value;
            if (field === "category") {
              const found = state.categories.find((c) => c.id === input.value);
              if (found) proj.categoryLabel = found.title;
            }
            saveState();
            renderAll();
          });
        });

        card.querySelectorAll("[data-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const act = btn.dataset.act;
            const sorted = state.projects.slice().sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
            const i = sorted.findIndex((x) => x.id === pid);
            if (act === "toggle") proj.enabled = proj.enabled === false;
            if (act === "del") {
              state.projects = state.projects.filter((x) => x.id !== pid);
            }
            if (act === "up" && i > 0) {
              const prev = sorted[i - 1];
              const tmp = proj.order;
              proj.order = prev.order;
              prev.order = tmp;
            }
            if (act === "down" && i < sorted.length - 1) {
              const next = sorted[i + 1];
              const tmp = proj.order;
              proj.order = next.order;
              next.order = tmp;
            }
            saveState();
            renderAll();
            renderStudioTab();
          });
        });
      });
    } else if (activeStudioTab === "photo") {
      const a = state.about;
      body.innerHTML = `
        <div class="studio-card">
          <div class="studio-field">
            <label>Upload Portrait Photo From Your Device</label>
            <input type="file" id="st-photo-file" accept="image/*" />
          </div>
          <div class="studio-field">
            <label>Or Paste Image Path / URL</label>
            <input id="st-photo-url" value="${esc(a.profilePhoto && !a.profilePhoto.startsWith("data:") ? a.profilePhoto : "")}" placeholder="assets/profile-photo.jpg" />
          </div>
          <div class="studio-field">
            <label>Horizontal Position (${a.photoPositionX ?? 50}%)</label>
            <div class="studio-range-row"><input type="range" min="0" max="100" id="st-pos-x" value="${a.photoPositionX ?? 50}" /></div>
          </div>
          <div class="studio-field">
            <label>Vertical Position (${a.photoPositionY ?? 22}%)</label>
            <div class="studio-range-row"><input type="range" min="0" max="100" id="st-pos-y" value="${a.photoPositionY ?? 22}" /></div>
          </div>
          <div class="studio-field">
            <label>Zoom (${a.photoZoom ?? 100}%)</label>
            <div class="studio-range-row"><input type="range" min="100" max="220" id="st-zoom" value="${a.photoZoom ?? 100}" /></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="st-clear-photo">Remove Photo</button>
        </div>
        <p style="font-size:0.78rem;color:var(--muted);line-height:1.5;">Tip: For best live-site loading speed, save your portrait as <code>assets/profile-photo.jpg</code> inside your PORTFOLIO folder and enter that path above (or upload right here to test framing immediately!).</p>
      `;

      document.getElementById("st-photo-file").addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          a.profilePhoto = reader.result;
          saveState();
          renderAbout();
          showToast("Portrait updated — use sliders to adjust crop!");
        };
        reader.readAsDataURL(file);
      });

      document.getElementById("st-photo-url").addEventListener("input", (e) => {
        a.profilePhoto = e.target.value.trim();
        saveState();
        renderAbout();
      });

      ["st-pos-x", "st-pos-y", "st-zoom"].forEach((id) => {
        document.getElementById(id).addEventListener("input", (e) => {
          if (id === "st-pos-x") a.photoPositionX = Number(e.target.value);
          if (id === "st-pos-y") a.photoPositionY = Number(e.target.value);
          if (id === "st-zoom") a.photoZoom = Number(e.target.value);
          saveState();
          renderAbout();
          renderStudioTab();
        });
      });

      document.getElementById("st-clear-photo").addEventListener("click", () => {
        a.profilePhoto = "";
        saveState();
        renderAbout();
        renderStudioTab();
      });
    } else if (activeStudioTab === "bookings") {
      if (!bookings.length) {
        body.innerHTML = `<div class="studio-card"><p style="font-size:0.84rem;color:var(--muted);">No appointments booked yet. Test the booking form on the page — all bookings and cancellations appear here too!</p></div>`;
      } else {
        const waNum = getNotifyWhatsAppNumber();
        body.innerHTML = bookings
          .slice()
          .reverse()
          .map((bk) => {
            const msg = buildBookingMessage(bk, bk.status);
            const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
            return `
            <div class="studio-card">
              <div class="studio-card-head">
                <span class="studio-card-title">${esc(bk.id)} · ${esc(bk.status)}</span>
                <div class="studio-card-actions">
                  ${bk.status === "CONFIRMED" ? `<button type="button" class="studio-mini-btn danger" data-st-cancel="${esc(bk.id)}">Cancel</button>` : ""}
                  <button type="button" class="studio-mini-btn danger" data-st-del="${esc(bk.id)}">Delete</button>
                </div>
              </div>
              <div style="font-size:0.8rem;color:#c8c8d2;line-height:1.5;">
                <strong>${esc(bk.name)}</strong> · ${esc(bk.phone)}<br/>
                ${esc(bk.email)}<br/>
                ${esc(bk.date)} • ${esc(bk.slot)}<br/>
                ${esc(bk.videoType)} · ${esc(bk.videoFormat)}
                ${bk.notes ? `<br/><em>${esc(bk.notes)}</em>` : ""}
              </div>
              <a class="studio-mini-btn" style="text-align:center;" href="${waUrl}" target="_blank" rel="noopener noreferrer">Send WhatsApp Update ↗</a>
            </div>`;
          })
          .join("");

        body.querySelectorAll("[data-st-cancel]").forEach((btn) => {
          btn.addEventListener("click", () => cancelBookingById(btn.dataset.stCancel));
        });
        body.querySelectorAll("[data-st-del]").forEach((btn) => {
          btn.addEventListener("click", () => {
            bookings = bookings.filter((x) => x.id !== btn.dataset.stDel);
            saveBookings();
            renderBookingSection();
            renderStudioTab();
          });
        });
      }
    } else if (activeStudioTab === "about") {
      const a = state.about;
      body.innerHTML = `
        <div class="studio-card">
          <div class="studio-field"><label>Display Name</label><input id="st-about-name" value="${esc(a.displayName)}" /></div>
          <div class="studio-field"><label>Role Stamp</label><input id="st-about-stamp" value="${esc(a.roleStamp)}" /></div>
          <div class="studio-field"><label>Hero Tagline</label><textarea id="st-tagline">${esc(state.brand.tagline)}</textarea></div>
          <div class="studio-field"><label>Bio Paragraphs (blank line separates paragraphs)</label><textarea id="st-bio" style="min-height:170px;">${esc((a.paragraphs || []).join("\n\n"))}</textarea></div>
        </div>
        <div class="studio-card">
          <span class="studio-card-title">Services</span>
          ${(state.services || [])
            .map(
              (sv, i) => `
            <div class="studio-field"><label>Service ${sv.num} Title</label><input data-svi="${i}" data-svf="title" value="${esc(sv.title)}" /></div>
            <div class="studio-field"><label>Service ${sv.num} Description</label><textarea data-svi="${i}" data-svf="desc">${esc(sv.desc)}</textarea></div>`
            )
            .join("")}
        </div>
      `;

      document.getElementById("st-about-name").addEventListener("input", (e) => {
        a.displayName = e.target.value;
        saveState(); renderAbout();
      });
      document.getElementById("st-about-stamp").addEventListener("input", (e) => {
        a.roleStamp = e.target.value;
        saveState(); renderAbout();
      });
      document.getElementById("st-tagline").addEventListener("input", (e) => {
        state.brand.tagline = e.target.value;
        saveState(); renderBrandAndHero();
      });
      document.getElementById("st-bio").addEventListener("input", (e) => {
        a.paragraphs = e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
        saveState(); renderAbout();
      });
      body.querySelectorAll("[data-svi]").forEach((el) => {
        el.addEventListener("input", () => {
          state.services[Number(el.dataset.svi)][el.dataset.svf] = el.value;
          saveState(); renderServices();
        });
      });
    } else if (activeStudioTab === "contact") {
      const c = state.contact;
      body.innerHTML = `
        <div class="studio-card">
          <div class="studio-field"><label>Instagram Handle</label><input id="st-ig" value="${esc(c.instagramHandle)}" /></div>
          <div class="studio-field"><label>Instagram URL</label><input id="st-ig-url" value="${esc(c.instagramUrl)}" /></div>
          <div class="studio-field"><label>Email</label><input id="st-email" value="${esc(c.email)}" /></div>
          <div class="studio-field"><label>WhatsApp Number (optional, e.g. +91...)</label><input id="st-wa" value="${esc(c.whatsapp || "")}" /></div>
          <div class="studio-field"><label>Location</label><input id="st-loc" value="${esc(c.location)}" /></div>
          <div class="studio-field"><label>CTA Headline</label><input id="st-cta-h" value="${esc(c.ctaHeadline)}" /></div>
          <div class="studio-field"><label>CTA Subtext</label><textarea id="st-cta-s">${esc(c.ctaSubtext)}</textarea></div>
        </div>
      `;

      const map = {
        "st-ig": "instagramHandle",
        "st-ig-url": "instagramUrl",
        "st-email": "email",
        "st-wa": "whatsapp",
        "st-loc": "location",
        "st-cta-h": "ctaHeadline",
        "st-cta-s": "ctaSubtext"
      };
      Object.entries(map).forEach(([id, key]) => {
        document.getElementById(id).addEventListener("input", (e) => {
          c[key] = e.target.value;
          saveState();
          renderBrandAndHero();
          renderContactAndFooter();
        });
      });
    }
  }

  function exportConfigFile() {
    const content = `window.PORTFOLIO_CONFIG = ${JSON.stringify(state, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-config.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded portfolio-config.js — replace old file to save permanently!");
  }

  /* ==================== HELPERS ==================== */
  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val ?? "";
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  function observeReveals() {
    const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  /* ==================== INIT & EVENTS ==================== */
  function bindEvents() {
    // Mobile nav
    const menuBtn = document.getElementById("mobile-menu-btn");
    const nav = document.querySelector(".site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Lightbox modal
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-cta-btn").addEventListener("click", closeModal);
    document.getElementById("video-modal").addEventListener("click", (e) => {
      if (e.target.id === "video-modal") closeModal();
    });
    document.getElementById("modal-prev").addEventListener("click", () => {
      if (!visibleProjectsCache.length) return;
      openModal((activeModalIndex - 1 + visibleProjectsCache.length) % visibleProjectsCache.length);
    });
    document.getElementById("modal-next").addEventListener("click", () => {
      if (!visibleProjectsCache.length) return;
      openModal((activeModalIndex + 1) % visibleProjectsCache.length);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeStudio();
      }
    });

    // Studio Drawer
    document.getElementById("studio-fab").addEventListener("click", () => openStudio("projects"));
    document.getElementById("open-photo-editor").addEventListener("click", () => openStudio("photo"));
    document.getElementById("studio-close").addEventListener("click", closeStudio);
    document.querySelectorAll(".studio-tab").forEach((btn) => {
      btn.addEventListener("click", () => openStudio(btn.dataset.tab));
    });
    document.getElementById("studio-export-btn").addEventListener("click", exportConfigFile);
    document.getElementById("studio-reset-btn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = deepClone(window.PORTFOLIO_CONFIG);
      activeFilter = "all";
      renderAll();
      renderStudioTab();
      showToast("Reset to default portfolio configuration");
    });
  }

  renderAll();
  bindEvents();
  bindBookingEvents();
  initEntrySong();
  bindCopyButtons();
})();
