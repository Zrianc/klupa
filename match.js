(function () {
  const youtubeQueryBaseUrl = "https://api.hrs.hr/ed/query";
  const mountedRoots = new WeakSet();

  const params = new URLSearchParams(window.location.search);
  const matchId = params.get("utakmica") || params.get("id");

  function enableSiteLogoHomeLinks() {
    document
      .querySelectorAll(['a[aria-label="Logo"]', "a.td-mobile-logo", "a.td-header-logo"].join(","))
      .forEach((link) => {
        link.setAttribute("href", "/");
        link.classList.remove("hrs-disabled-link");
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
        link.removeAttribute("data-hrs-disabled-link");
      });
  }

  function youtubeQueryUrl(id) {
    return `${youtubeQueryBaseUrl}/${encodeURIComponent(id)}/youtube`;
  }

  // The sheet's legacy YouTubeID column also accepts mux:<playback-id>.
  // Keep this parser identical in the independently loaded sidebar and page scripts.
  function livestream(value) {
    const raw = String(value || "").trim();
    const mux = raw.match(/^mux:([a-zA-Z0-9_-]+)$/i)
      || raw.match(/^https:\/\/(?:stream|player)\.mux\.com\/([a-zA-Z0-9_-]+)(?:\.m3u8)?(?:[?#].*)?$/i);
    if (mux) return { id: mux[1], provider: "mux", label: "HRS TV", url: "https://tv.hrs.hr/" };
    if (!/^[a-zA-Z0-9_-]+$/.test(raw)) return null;
    return { id: raw, provider: "youtube", label: "YouTube", url: `https://youtube.com/live/${encodeURIComponent(raw)}?ref=hrs.hr` };
  }

  function youtubeEmbedUrl(youtubeId) {
    return `https://www.youtube.com/embed/${encodeURIComponent(youtubeId)}`;
  }

  function youtubeIdFromData(data) {
    if (typeof data === "string") {
      return data.trim();
    }

    return data?.youtubeId ?? data?.youtube_id ?? data?.id ?? "";
  }

  // HRS TV's player-only page (tv.hrs.hr/embed allows framing). Sheet ids
  // ottp-m<N> pick ottp match N; anything else shows the site's current match.
  function hrsTvEmbedUrl(id) {
    const ottp = String(id).match(/^ottp-m(\d+)$/i);
    return ottp ? `https://tv.hrs.hr/embed?m=${ottp[1]}` : "https://tv.hrs.hr/embed";
  }

  function embedStream(root, stream) {
    const wrapper = document.createElement("div");
    wrapper.className = "hrs-utakmica-youtube";

    const iframe = document.createElement("iframe");
    const mux = stream.provider === "mux";
    iframe.src = mux ? hrsTvEmbedUrl(stream.id) : youtubeEmbedUrl(stream.id);
    iframe.title = mux ? "HRS TV" : "YouTube video player";
    iframe.loading = "lazy";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;

    wrapper.appendChild(iframe);
    root.replaceChildren(wrapper);
  }

  async function getYoutubeId(id) {
    const response = await fetch(youtubeQueryUrl(id), { cache: "no-store" });

    if (!response.ok) {
      return "";
    }

    const text = await response.text();

    if (!text.trim()) {
      return "";
    }

    try {
      return youtubeIdFromData(JSON.parse(text));
    } catch {
      return youtubeIdFromData(text);
    }
  }

  async function mount(root) {
    if (mountedRoots.has(root)) {
      return;
    }

    mountedRoots.add(root);

    if (!matchId) {
      return;
    }

    const stream = livestream(await getYoutubeId(matchId));

    if (stream) {
      embedStream(root, stream);
    }
  }

  const style = document.createElement("style");
  style.textContent = `
    hrs-match-youtube {
      display: block;
      width: 100%;
    }

    .hrs-utakmica-youtube {
      width: 100%;
      aspect-ratio: 16 / 9;
      margin: 24px 0;
      background: #000;
    }

    .hrs-utakmica-youtube iframe {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
    }
  `;
  document.head.appendChild(style);

  enableSiteLogoHomeLinks();

  window.HrsMatchYoutube = { mount };

  for (const root of document.querySelectorAll("hrs-match-youtube")) {
    mount(root).catch(() => {});
  }
})();
