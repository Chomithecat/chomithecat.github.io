// Each detail page shares this template and is matched by its filename in works.js.
const publishedWorks = works.filter(item => item.page);
const index = publishedWorks.findIndex(item => item.page === location.pathname.split("/").pop());
const work = publishedWorks[index];
const detail = work.detail;
const folder = "assets/site material/" + detail.folder;

function add(parent, tag, text) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

const player = document.querySelector(".player");
const play = player?.querySelector("button");
if (detail.poster) {
  play.setAttribute("aria-label", "Play " + (detail.videoTitle ?? work.title));
  play.querySelector("img").src = folder + detail.poster;
  play.addEventListener("click", () => loadPlayer(true));
} else if (player && detail.video) {
  // Let YouTube supply the thumbnail and wait for a click inside the player.
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadPlayer(false);
  }, { rootMargin: "400px" });
  observer.observe(player);
}

function loadPlayer(autoplay) {
  const url = new URL(detail.video);
  const id = url.pathname.split("/").pop();
  url.search = new URLSearchParams({
    enablejsapi: 1, autoplay: Number(autoplay), controls: 1, playsinline: 1
  });
  if (location.protocol === "http:" || location.protocol === "https:") {
    url.searchParams.set("origin", location.origin);
  } else {
    console.warn("[YouTube] Open via HTTP or HTTPS to send a Referer.");
  }
  const frame = document.createElement("iframe");
  frame.id = "film-player";
  frame.title = detail.videoTitle ?? work.title;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.src = url.href;
  player.replaceChildren(frame);
  if (autoplay) frame.focus({ preventScroll: true });

  // Keep native playback available even if the diagnostic API is blocked.
  const timeout = setTimeout(() => {
    console.warn("[YouTube] No player ready event after 10s", id, location.origin);
  }, 10000);
  function connect() {
    new YT.Player(frame.id, {
      events: {
        onReady() {
          clearTimeout(timeout);
          console.info("[YouTube] Ready", id, location.origin);
        },
        onError(event) {
          clearTimeout(timeout);
          console.error("[YouTube] Player error", event.data, id, location.origin);
        },
        onAutoplayBlocked() {
          console.warn("[YouTube] Autoplay blocked. Use the player controls.", id);
        },
        onStateChange(event) {
          console.info("[YouTube] State", event.data, id);
        }
      }
    });
  }
  if (window.YT?.Player) return connect();
  window.onYouTubeIframeAPIReady = connect;
  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  api.onerror = () => {
    clearTimeout(timeout);
    console.error("[YouTube] IFrame API failed to load", id);
  };
  document.head.append(api);
}

document.querySelector("h1").textContent = work.title;
const facts = document.querySelector(".facts");
if (detail.editions) {
  facts.textContent = detail.editions[0];
  const secondTitle = add(facts.parentElement, "h2", detail.videoTitle);
  secondTitle.className = "edition-title";
  add(facts.parentElement, "div", detail.editions[1]).className = "facts";
} else {
  for (const fact of [detail.year ?? work.year, detail.duration, work.medium]) {
    if (fact) add(facts, "div", fact);
  }
}
// Match complete catalogue titles, preferring the longest overlapping title.
const titles = works.map(item => item.title).concat(detail.videoTitle).filter(Boolean)
  .sort((a, b) => b.length - a.length)
  .map(title => title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const titlePattern = new RegExp(`(?<![\\p{L}\\p{N}_])(${titles.join("|")})(?![\\p{L}\\p{N}_])`, "gu");
for (const paragraph of detail.description) {
  const p = add(document.querySelector(".description"), "p");
  paragraph.split(titlePattern).forEach((part, i) => {
    if (i % 2) add(p, "em", part);
    else p.append(part);
  });
}

function showImages(parent, images) {
  for (const entry of images) {
    // Optional crop in source pixels: left, top, visible width.
    const crop = entry.crop;
    const container = crop ? add(parent, "div") : parent;
    const image = add(container, "img");
    if (crop) {
      const [x, y, width] = crop;
      container.className = "crop";
      image.style.width = (100 * entry.width / width) + "%";
      image.style.transform = `translate(${-100 * x / entry.width}%, ${-100 * y / entry.height}%)`;
    }
    image.alt = entry.alt || "";
    image.width = entry.width;
    image.height = entry.height;
    image.loading = "lazy";
    Object.assign(image.style, entry.style);
    image.src = folder + entry.file;
  }
}

function imageRow(parent, images, columns = images.length) {
  const row = add(parent, "div");
  row.className = "image-row";
  row.style.setProperty("--columns", columns);
  showImages(row, images);
  return row;
}

if (detail.lead) imageRow(document.querySelector(".lead"), [detail.lead]);
if (detail.stills) showImages(document.querySelector(".stills"), detail.stills);
function renderGroup(parent, group) {
  const figure = add(parent, "figure");
  if (group.width) {
    figure.style.width = group.width;
    figure.style.justifySelf = "center";
  }
  const row = imageRow(figure, group.images, group.columns);
  if (group.layout) row.classList.add(group.layout);
  if (group.ratio) row.style.setProperty("--ratio", group.ratio);
  if (group.credit) add(figure, "figcaption", group.credit);
}

for (const group of detail.galleryRows ?? []) renderGroup(document.querySelector(".stills"), group);
for (const group of detail.groups ?? []) renderGroup(document.querySelector(".process"), group);

document.querySelectorAll(".installation").forEach((figure, i) => {
  const rows = document.createElement("div");
  rows.className = "installation-rows";
  for (const images of detail.installations[i]) imageRow(rows, images);
  figure.prepend(rows);
});

function neighbor(item, label) {
  if (!item?.page) return;
  const link = add(document.querySelector(".neighbors"), "a");
  link.className = label.toLowerCase();
  link.setAttribute("aria-label", label + ": " + item.title);
  add(link, "span", label);
  link.href = "./" + item.page;
}

neighbor(publishedWorks[index - 1], "Previous");
neighbor(publishedWorks[index + 1], "Next");

const languageButtons = document.querySelectorAll(".languages button");
for (const button of languageButtons) {
  button.addEventListener("click", () => {
    for (const option of languageButtons) {
      const active = option === button;
      option.setAttribute("aria-pressed", String(active));
      document.getElementById(option.getAttribute("aria-controls")).hidden = !active;
    }
  });
}
