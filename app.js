(() => {
  document.documentElement.classList.add("js");

  const data = window.PORTFOLIO || { videos: [] };
  const videos = (data.videos || []).filter((v) => v && !v.hidden && (v.id || data.draft));
  const $ = (sel) => document.querySelector(sel);

  const thumbUrl = (id) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w720`;
  const previewUrl = (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
  const viewUrl = (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;

  // Stand-in poster for sample tiles and for thumbnails that fail to load.
  const samplePoster = (i) => {
    const hue = [28, 210, 340, 160, 265, 12, 190, 48, 300, 225][i % 10];
    const el = document.createElement("span");
    el.className = "card__media card__media--sample";
    el.style.background = `radial-gradient(120% 80% at 30% 15%, hsl(${hue} 55% 30%), transparent 60%), linear-gradient(165deg, hsl(${hue} 35% 16%), hsl(${(hue + 40) % 360} 45% 6%))`;
    return el;
  };

  const makeCard = (video, i, onOpen) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.setAttribute("aria-label", `Play ${video.title}`);

    const src = video.poster || (video.id ? thumbUrl(video.id) : "");
    if (src) {
      const media = document.createElement("span");
      media.className = "card__media";
      const img = document.createElement("img");
      img.loading = "lazy";
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => media.replaceWith(samplePoster(i)));
      img.src = src;
      media.append(img);
      card.append(media);
    } else {
      const sample = samplePoster(i);
      const label = document.createElement("span");
      label.textContent = "Sample";
      sample.append(label);
      card.append(sample);
    }

    const play = document.createElement("span");
    play.className = "card__play";
    play.setAttribute("aria-hidden", "true");
    card.append(play);

    if (video.result) {
      const result = document.createElement("span");
      result.className = "card__result";
      result.textContent = video.result;
      card.append(result);
    }

    const meta = document.createElement("span");
    meta.className = "card__meta";
    const add = (cls, text) => {
      if (!text) return;
      const el = document.createElement("span");
      el.className = cls;
      el.textContent = text;
      meta.append(el);
    };
    add("card__tag", video.category);
    add("card__title", video.title);
    add("card__client", [video.client, video.detail || video.role].filter(Boolean).join(" · "));
    card.append(meta);

    card.addEventListener("click", () => onOpen(card));
    return card;
  };

  /* ---------- player ---------- */
  const lightbox = $("#lightbox");
  const frame = $("#lbFrame");
  let playlist = videos;
  let current = 0;
  let opener = null;

  const show = (i) => {
    current = (i + playlist.length) % playlist.length;
    const v = playlist[current];
    frame.replaceChildren();
    // The cover shows behind the player while Drive loads.
    frame.style.backgroundImage = v.poster ? `url("${v.poster}")` : "";
    if (v.id) {
      const iframe = document.createElement("iframe");
      iframe.src = previewUrl(v.id);
      iframe.title = v.title;
      iframe.allow = "autoplay; fullscreen; encrypted-media";
      iframe.allowFullscreen = true;
      frame.append(iframe);
    } else {
      const note = document.createElement("div");
      note.className = "lightbox__sample";
      note.textContent = "Sample tile. Your Google Drive video will play here.";
      frame.append(note);
    }
    $("#lbCategory").textContent = v.category || "";
    $("#lbTitle").textContent = v.title || "";
    const meta = $("#lbMeta");
    meta.replaceChildren();
    [["Format", v.detail], ["Client", v.client], ["Role", v.role], ["Result", v.result]].forEach(([label, value]) => {
      if (!value) return;
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      meta.append(row);
    });
    const open = $("#lbOpen");
    open.hidden = !v.id;
    if (v.id) open.href = viewUrl(v.id);
  };

  const openPlayer = (list, i, from) => {
    if (!list.length) return;
    playlist = list;
    opener = from || null;
    show(i);
    if (!lightbox.open) lightbox.showModal();
  };

  lightbox.addEventListener("close", () => {
    frame.replaceChildren(); // stops playback
    if (opener) opener.focus();
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox__body")) lightbox.close();
  });
  $("#lbClose").addEventListener("click", () => lightbox.close());
  $("#lbPrev").addEventListener("click", () => show(current - 1));
  $("#lbNext").addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* ---------- hero ---------- */
  const heroStack = $("#heroStack");
  // Hero order is left, centre, right. `featuredOrder` in videos.js sets it by video id.
  const byId = (id) => videos.find((v) => v.id === id);
  const picked = (data.featuredOrder || []).map(byId).filter(Boolean);
  const featured = [...new Set([...picked, ...videos.filter((v) => v.featured), ...videos])].slice(0, 3);
  featured.forEach((v, i) => {
    heroStack.append(makeCard(v, videos.indexOf(v), (card) => openPlayer(featured, i, card)));
  });
  if (!featured.length) heroStack.hidden = true;

  /* ---------- gallery + filters ---------- */
  const grid = $("#grid");
  const filters = $("#filters");
  const found = [...new Set(videos.map((v) => v.category).filter(Boolean))];
  const preferred = (data.categoryOrder || []).filter((c) => found.includes(c));
  const categories = [...preferred, ...found.filter((c) => !preferred.includes(c))];
  let active = "All";

  const renderGrid = () => {
    const list = active === "All" ? videos : videos.filter((v) => v.category === active);
    grid.replaceChildren();
    if (!list.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Videos are on their way.";
      grid.append(empty);
      return;
    }
    list.forEach((v, i) => {
      grid.append(makeCard(v, videos.indexOf(v), (card) => openPlayer(list, i, card)));
    });
  };

  const renderFilters = () => {
    filters.replaceChildren();
    if (categories.length < 2) { filters.hidden = true; return; }
    ["All", ...categories].forEach((name) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip";
      chip.setAttribute("aria-pressed", String(name === active));
      chip.textContent = name;
      const count = document.createElement("small");
      count.textContent = name === "All" ? videos.length : videos.filter((v) => v.category === name).length;
      chip.append(count);
      chip.addEventListener("click", () => {
        active = name;
        renderFilters();
        renderGrid();
      });
      filters.append(chip);
    });
  };

  renderFilters();
  renderGrid();

  /* ---------- optional sections: shown only when videos.js has content for them ---------- */
  const contact = (data.contact || []).filter((c) => c && c.label && c.href);
  $("#contact").hidden = !contact.length;
  contact.forEach((c, i) => {
    const a = document.createElement("a");
    a.className = i ? "btn btn--ghost" : "btn";
    a.href = c.href;
    a.textContent = c.label;
    if (/^https?:/i.test(c.href)) { a.target = "_blank"; a.rel = "noopener"; }
    $("#contactLinks").append(a);
  });
  if (!contact.length) {
    document.querySelectorAll("[data-cta]").forEach((el) => {
      if (el.dataset.cta === "swap") { el.href = "#work"; el.textContent = "Watch the work"; }
      else el.hidden = true;
    });
  }

  const results = (data.results || []).filter((r) => r && r.value);
  const clients = (data.clients || []).filter(Boolean);
  results.forEach((r) => {
    const tile = document.createElement("div");
    tile.className = "stat";
    const b = document.createElement("b");
    const span = document.createElement("span");
    b.textContent = r.value;
    span.textContent = r.label || "";
    tile.append(b, span);
    $("#stats").append(tile);
  });
  clients.forEach((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    $("#clients").append(li);
  });
  $("#stats").hidden = !results.length;
  $("#clients").hidden = !clients.length;
  const hasResults = results.length + clients.length > 0;
  $("#results").hidden = !hasResults;
  $("#navResults").hidden = !hasResults;

  /* ---------- page chrome ---------- */
  if (data.draft) $("#draftbar").hidden = false;
  $("#year").textContent = new Date().getFullYear();

  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
