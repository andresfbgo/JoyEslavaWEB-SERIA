const LEGACY_KEY = "radio-joy-v1";
const KEY = "radio-joy-v2";
const SEED_BATCH = 2;
const SEED_BATCH_KEY = "radio-joy-seeds-v" + SEED_BATCH;

export function spotifyId(value) {
  const raw = String(value || "").trim();
  const uri = raw.match(/^spotify:track:([A-Za-z0-9]{22})$/);
  if (uri) return uri[1];
  try {
    const url = new URL(raw);
    const match = url.pathname.match(/^\/(?:intl-[a-z]{2}(?:-[a-z]{2})?\/)?(?:embed\/)?track\/([A-Za-z0-9]{22})\/?$/i);
    return url.protocol === "https:" && url.hostname === "open.spotify.com" &&
      !url.username && !url.password && match ? match[1] : null;
  } catch {
    return null;
  }
}

function cleanTrack(track) {
  if (!track || typeof track !== "object") return null;
  const rawId = String(track.spotify || "").trim();
  const id = /^[A-Za-z0-9]{22}$/.test(rawId) ? rawId : spotifyId(rawId);
  const title = String(track.title || "").trim().slice(0, 120);
  if (!id || !title) return null;
  return { title, artist: String(track.artist || "").trim().slice(0, 120), spotify: id };
}

function uniqueTracks(tracks) {
  const out = [];
  const seen = new Set();
  for (const track of tracks) {
    const clean = cleanTrack(track);
    if (clean && !seen.has(clean.spotify)) {
      seen.add(clean.spotify);
      out.push(clean);
    }
  }
  return out;
}

export async function initRadio() {
  const response = await fetch("data/stations.json");
  if (!response.ok) throw new Error("No se pudieron cargar las emisoras.");
  const seed = await response.json();
  if (!Array.isArray(seed)) throw new Error("El formato de emisoras no es válido.");

  let saved = {};
  let legacy = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { saved = {}; }
  try { legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "{}"); } catch { legacy = {}; }
  let batchDone = false;
  try { batchDone = localStorage.getItem(SEED_BATCH_KEY) === "1"; } catch {}

  const stations = seed.map((station) => {
    const stored = Array.isArray(saved[station.id]) ? saved[station.id] : null;
    const tracks = stored
      ? uniqueTracks(stored)
      : uniqueTracks([...(station.tracks || []), ...(Array.isArray(legacy[station.id]) ? legacy[station.id] : [])]);
    if (!batchDone) {
      for (const track of station.tracks || []) {
        if (track.seedBatch !== SEED_BATCH) continue;
        const clean = cleanTrack(track);
        if (clean && !tracks.some((item) => item.spotify === clean.spotify)) tracks.push(clean);
      }
    }
    return { id: station.id, name: station.name, tracks };
  });

  if (!batchDone) {
    try { localStorage.setItem(SEED_BATCH_KEY, "1"); } catch {}
  }

  let i = 0;
  const name = document.getElementById("stationName");
  const list = document.getElementById("trackList");
  const player = document.getElementById("player");
  if (!name || !list || !player || !stations.length) return;

  function save() {
    try {
      const out = Object.fromEntries(stations.map((station) => [station.id, uniqueTracks(station.tracks)]));
      localStorage.setItem(KEY, JSON.stringify(out));
    } catch {}
  }

  function play(track) {
    player.replaceChildren();
    const frame = document.createElement("iframe");
    frame.src = "https://open.spotify.com/embed/track/" + encodeURIComponent(track.spotify);
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.loading = "lazy";
    frame.title = track.title + " — " + track.artist;
    player.append(frame);
  }

  function render() {
    const station = stations[i];
    name.textContent = station.name;
    list.replaceChildren();
    if (!station.tracks.length) {
      const item = document.createElement("li");
      item.textContent = "Sin canciones todavía. Añade la primera.";
      list.append(item);
    }
    station.tracks.forEach((track) => {
      const item = document.createElement("li");
      const playButton = document.createElement("button");
      playButton.type = "button";
      playButton.textContent = "▶ " + track.title + " — " + track.artist;
      playButton.addEventListener("click", () => play(track));
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.textContent = "✕";
      deleteButton.setAttribute("aria-label", "Borrar " + track.title);
      deleteButton.addEventListener("click", () => {
        station.tracks = station.tracks.filter((itemTrack) => itemTrack.spotify !== track.spotify);
        save();
        render();
      });
      item.append(playButton, deleteButton);
      list.append(item);
    });
  }

  document.getElementById("prevStation")?.addEventListener("click", () => {
    i = (i - 1 + stations.length) % stations.length;
    render();
  });
  document.getElementById("nextStation")?.addEventListener("click", () => {
    i = (i + 1) % stations.length;
    render();
  });
  document.getElementById("radioOff")?.addEventListener("click", () => player.replaceChildren());

  document.getElementById("addTrack")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title") || "").trim().slice(0, 120);
    const artist = String(data.get("artist") || "").trim().slice(0, 120);
    const id = spotifyId(data.get("spotify"));
    if (!title || !id) {
      alert(!title ? "Pon el título de la canción." : "Pega un enlace oficial de Spotify válido.");
      return;
    }
    if (!stations[i].tracks.some((track) => track.spotify === id)) {
      stations[i].tracks.push({ title, artist, spotify: id });
    }
    save();
    form.reset();
    render();
  });

  render();
}
