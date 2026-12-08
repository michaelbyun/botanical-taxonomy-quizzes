// Lead images from Wikipedia articles, looked up at runtime in the browser.
//
// wikiImage(title) resolves to {src, page} (or null when the article has no
// free lead image). Lookups are batched 50 titles per API request and cached
// in localStorage, so after the first visit nothing is re-fetched. The lead
// image is the one PageImages picks: for most orders and families that's the
// infobox collage, for species the infobox photo.

const WikiImages = (() => {
  const API = "https://en.wikipedia.org/w/api.php";
  const SIZE = 500;                       // standard Wikimedia thumbnail bucket
  const KEY = "wikiImages:v1";
  const TTL = 30 * 24 * 3600 * 1000;      // re-check after a month

  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { store = {}; }
  const fresh = (e) => e && Date.now() - e.t < TTL;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };

  const pending = new Map();   // title -> {promise, resolve}
  let queued = new Set(), timer = null;

  async function flush() {
    timer = null;
    const titles = [...queued];
    queued = new Set();
    for (let i = 0; i < titles.length; i += 50) fetchBatch(titles.slice(i, i + 50));
  }

  async function fetchBatch(titles) {
    const params = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", origin: "*", redirects: "1",
      prop: "pageimages", piprop: "thumbnail", pithumbsize: String(SIZE), pilimit: "50",
      titles: titles.join("|"),
    });
    let data;
    try {
      data = await (await fetch(`${API}?${params}`)).json();
    } catch {
      // Offline or blocked: resolve to nothing, but don't cache the failure.
      for (const t of titles) settle(t, null, false);
      return;
    }
    // Follow the API's normalisations and redirects back to the titles we asked for.
    const q = data.query || {};
    const to = new Map();
    for (const n of q.normalized || []) to.set(n.from, n.to);
    for (const r of q.redirects || []) to.set(r.from, r.to);
    const resolve = (t) => { const seen = new Set(); while (to.has(t) && !seen.has(t)) { seen.add(t); t = to.get(t); } return t; };
    const pages = new Map((q.pages || []).map((p) => [p.title, p]));
    for (const t of titles) {
      const p = pages.get(resolve(t));
      const hit = p && !p.missing && p.thumbnail
        ? { src: p.thumbnail.source, page: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, "_"))}` }
        : null;
      settle(t, hit, true);
    }
    save();
  }

  function settle(title, value, cache) {
    if (cache) store[title] = { v: value, t: Date.now() };
    const p = pending.get(title);
    if (p) { pending.delete(title); p.resolve(value); }
  }

  // Synchronous peek: the cached result, or undefined if not known yet.
  const peek = (title) => fresh(store[title]) ? store[title].v : undefined;

  function get(title) {
    if (!title) return Promise.resolve(null);
    const c = peek(title);
    if (c !== undefined) return Promise.resolve(c);
    if (!pending.has(title)) {
      let resolve;
      const promise = new Promise((r) => (resolve = r));
      pending.set(title, { promise, resolve });
      queued.add(title);
      if (!timer) timer = setTimeout(flush, 20);
    }
    return pending.get(title).promise;
  }

  // Species with no article (or no free lead image) fall back to their genus.
  const lookup = (title) => get(title).then((v) => {
    const genus = title && / /.test(title) ? title.split(" ")[0] : null;
    return v || (genus ? get(genus) : null);
  });

  // Look up many titles at once, and warm the browser's image cache.
  const prefetch = (titles) => Promise.all([...new Set(titles)].map((t) => get(t)));
  const preload = (title) => lookup(title).then((v) => { if (v) new Image().src = v.src; });

  // Resolves true once `title`'s picture is fetched and decoded (so it can be
  // shown in the same frame as its question), or false if there is none, it
  // fails, or it takes longer than `ms`.
  function ready(title, ms = 350) {
    const loaded = lookup(title).then((v) => {
      if (!v) return false;
      const img = new Image();
      img.src = v.src;
      return img.decode().then(() => true, () => false);
    });
    return Promise.race([loaded, new Promise((r) => setTimeout(() => r(false), ms))]);
  }

  // A smaller rendition of a thumbnail URL (for the little family thumbnails).
  const small = (src, px = 120) => src.replace(/\/\d+px-/, `/${px}px-`);

  // Fill in every <img data-wiki="Title"> under `root`.
  function hydrate(root, px) {
    for (const img of root.querySelectorAll("img[data-wiki]:not([src])")) {
      const apply = (v) => {
        if (!img.isConnected) return;
        if (!v) { img.closest(".wimg")?.classList.add("none"); return; }
        img.addEventListener("load", () => img.classList.add("in"), { once: true });
        img.src = px ? small(v.src, px) : v.src;
        const box = img.closest(".wimg");
        box?.classList.add("loaded");
        if (box?.tagName === "A") box.href = v.page;
      };
      const c = peek(img.dataset.wiki);
      c ? apply(c) : lookup(img.dataset.wiki).then(apply);
    }
  }

  return { get, lookup, peek, prefetch, preload, ready, hydrate, small };
})();
