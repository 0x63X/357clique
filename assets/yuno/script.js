const MEMBER = {
  id: "1539423740985872484",
  viewKey: "yuno",
  fallbackName: "YUNO",
  fallbackHandle: "shukwrld",
  banner: "https://file.garden/auLtjIQv-uq0Ef2-/357clique/member/yuno/yuno.gif",
  bio: ["sudo -u nobody whoami", "sudo ctrl --everything", "ping -c 1 357clique"],
  musicTitle: "Gat Putch - Halik Sobrang Diin PT.3",
  music: "https://file.garden/auLtjIQv-uq0Ef2-/357clique/member/yuno/yuno.mp3",
  socials: [
    {
      type: "github",
      url: "https://github.com/0x63X",
    },
    {
      type: "youtube",
      url: "https://youtube.com/@0x63X",
    },
    {
      type: "roblox",
      url: "https://www.roblox.com/users/269426845/profile",
    },
    {
      type: "instagram",
      url: "https://www.instagram.com/clbyno",
    },
  ],
};

const $ = (id) => document.getElementById(id);

const all = (sel) => document.querySelectorAll(sel);

const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );

const isVideo = (u) => /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(u || "");

const STATUS_LABEL = {
  online: "online",
  idle: "idle",
  dnd: "do not disturb",
  offline: "offline",
};

(function () {
  const cover = $("cover");
  if (isVideo(MEMBER.banner)) {
    const v = document.createElement("video");
    v.src = MEMBER.banner;
    v.muted = true;
    v.loop = true;
    v.autoplay = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("loop", "");
    cover.appendChild(v);
    const replay = () => {
      v.currentTime = 0;
      const r = v.play();
      if (r && r.catch) r.catch(() => {});
    };
    v.addEventListener("ended", replay);
    v.addEventListener("pause", () => {
      if (!v.ended && !document.hidden) {
        const r = v.play();
        if (r && r.catch) r.catch(() => {});
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && v.paused) replay();
    });
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  } else cover.style.backgroundImage = `url("${MEMBER.banner}")`;
})();

const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.3.4-2.5.4-3.8s-.1-2.5-.4-3.8ZM10 15V9l5.2 3-5.2 3Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.4 1.7 3.9 4 4v3.2c-1.4.1-2.7-.3-4-1.1v6.1a6.2 6.2 0 1 1-6.2-6.2c.3 0 .6 0 .9.1v3.3a3 3 0 1 0 2.1 2.8V3h3.2Z"/></svg>',
  roblox:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.2 2.4 2.4 18.8l16.4 2.8 2.8-16.4L5.2 2.4Zm8.5 11.5-3.6-.6.6-3.6 3.6.6-.6 3.6Z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
};

const PFX = "alliyah@357clique:~$ ";

let descTok = 0,
  descKey = "";

function setDesc(presence) {
  const el = $("aDesc");
  const lines = [].concat(
    MEMBER.bio || [],
    presence.filter(Boolean).map((l) => (l.l ? l.l + ": " : "") + l.t),
  );
  const key = lines.join("\n");
  if (key === descKey) return;
  descKey = key;
  const id = ++descTok;
  el.hidden = !lines.length;
  el.innerHTML = '<span class="pfx"></span><span class="tx"></span>';
  el.firstChild.textContent = PFX;
  const tx = el.lastChild;
  if (!lines.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tx.textContent = lines[0];
    return;
  }
  el.classList.add("typing");
  let i = 0,
    n = 0;
  const typeIt = () => {
    if (id !== descTok) return;
    const t = lines[i];
    if (n < t.length) {
      tx.textContent = t.slice(0, ++n);
      setTimeout(typeIt, 38 + Math.random() * 40);
    } else if (lines.length > 1) setTimeout(eraseIt, 2200);
    else el.classList.remove("typing");
  };
  const eraseIt = () => {
    if (id !== descTok) return;
    if (n > 0) {
      tx.textContent = lines[i].slice(0, --n);
      setTimeout(eraseIt, 18);
    } else {
      i = (i + 1) % lines.length;
      setTimeout(typeIt, 350);
    }
  };
  typeIt();
}

setDesc([]);

$("socials").innerHTML = MEMBER.socials
  .filter((s) => /^https?:\/\//i.test(s.url))
  .map(
    (s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.type)}" title="${esc(s.type)}">${ICONS[s.type] || ICONS.link}</a>`,
  )
  .join("");

let faviconFor = "";
function setFavicon(u) {
  const key = u.id + "/" + u.avatar;
  if (!u.avatar || faviconFor === key) return;
  faviconFor = key;
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  const url = `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=128`;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d");
      g.beginPath();
      g.arc(32, 32, 32, 0, Math.PI * 2);
      g.clip();
      g.drawImage(img, 0, 0, 64, 64);
      link.type = "image/png";
      link.href = c.toDataURL("image/png");
    } catch (e) {
      link.href = url;
    }
  };
  img.onerror = () => {
    link.href = url;
  };
  img.src = url;
}

const VERBS = { 0: "Playing", 1: "Streaming", 2: "Listening", 3: "Watching", 5: "Competing" };

function actImg(a) {
  const x = a.assets && (a.assets.large_image || a.assets.small_image);
  if (!x) return "";
  if (x.indexOf("mp:external/") === 0) return "https://media.discordapp.net/external/" + x.slice(12);
  if (x.indexOf("mp:") === 0) return "https://media.discordapp.net/" + x.slice(3);
  if (x.indexOf("spotify:") === 0) return "https://i.scdn.co/image/" + x.slice(8);
  if (a.application_id)
    return "https://cdn.discordapp.com/app-assets/" + a.application_id + "/" + x + ".png?size=128";
  return "";
}

const fmtT = (ms) => {
  let s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  s -= h * 3600;
  const m = Math.floor(s / 60);
  s -= m * 60;
  const p = (n) => String(n).padStart(2, "0");
  return h ? h + ":" + p(m) + ":" + p(s) : m + ":" + p(s);
};

let actsKey = "",
  actsTimer = 0;

function setActs(items) {
  const box = $("acts"),
    ln = $("actsLine");
  items = items.slice(0, 6);
  const key = JSON.stringify(items);
  if (key === actsKey) return;
  actsKey = key;
  clearInterval(actsTimer);
  box.innerHTML = "";
  box.hidden = ln.hidden = !items.length;
  items.forEach((it) => {
    const c = document.createElement("div");
    c.className = "act";
    const ic = document.createElement("div");
    ic.className = "act-ic";
    const letter = (it.icon || "?").trim().charAt(0).toUpperCase();
    ic.textContent = letter;
    if (it.img) {
      const im = new Image();
      im.alt = "";
      im.draggable = false;
      im.onload = () => {
        ic.textContent = "";
        ic.appendChild(im);
      };
      im.src = it.img;
    }
    const body = document.createElement("div");
    body.className = "act-b";
    body.innerHTML =
      '<div class="act-l">' + esc(it.label) + '</div><div class="act-t">' + esc(it.title) + "</div>" +
      it.sub.map((x) => '<div class="act-s">' + esc(x) + "</div>").join("");
    c.appendChild(ic);
    c.appendChild(body);
    if (it.start) {
      const t = document.createElement("div");
      t.className = "act-time";
      t.dataset.s = it.start;
      if (it.end) t.dataset.e = it.end;
      c.appendChild(t);
    }
    box.appendChild(c);
  });
  const tick = () =>
    box.querySelectorAll(".act-time").forEach((t) => {
      let d = Date.now() - +t.dataset.s;
      if (t.dataset.e) d = Math.min(d, +t.dataset.e - +t.dataset.s);
      t.textContent = fmtT(d);
    });
  tick();
  actsTimer = setInterval(tick, 1000);
}

function fitName() {
  all(".profile .name").forEach((el) => {
    el.style.fontSize = "";
    const box = el.parentElement;
    let fs = parseFloat(getComputedStyle(el).fontSize);
    let n = 0;
    while (n++ < 30 && fs > 16 && (el.scrollWidth > box.clientWidth + 1 || el.scrollHeight > fs * 2.4)) {
      fs -= 2;
      el.style.fontSize = fs + "px";
    }
  });
}
addEventListener("resize", fitName);

function render(d) {
  if (!d) return;
  const status = d.discord_status || "offline";
  all("[data-dot]").forEach((el) => {
    el.className = "dot " + status;
  });
  $("sdot").className = "sdot " + status;
  $("stext").textContent = STATUS_LABEL[status] || status;
  const u = d.discord_user;
  if (u) {
    setFavicon(u);
    if (u.avatar) {
      const ext = u.avatar.startsWith("a_") ? "gif" : "png";
      let html = `<img src="https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${ext}?size=256" alt="" draggable="false">`;
      const deco = u.avatar_decoration_data;
      if (deco && deco.asset)
        html += `<img class="deco" src="https://cdn.discordapp.com/avatar-decoration-presets/${esc(deco.asset)}.png?passthrough=true" alt="" draggable="false">`;
      all("[data-avatar]").forEach((el) => {
        el.innerHTML = html;
      });
    }
    const nm = (u.display_name || u.global_name || MEMBER.fallbackName).toUpperCase();
    all("[data-name]").forEach((el) => {
      el.textContent = nm;
    });
    all("[data-handle]").forEach((el) => {
      el.textContent = "@" + (u.username || MEMBER.fallbackHandle);
    });
  }
  const acts = d.activities || [];
  const custom = acts.find((a) => a.type === 4);
  const other = acts.find((a) => a.type !== 4);
  const b = $("bubble");
  const hasCustom = custom && (custom.state || (custom.emoji && !custom.emoji.id));
  b.textContent = hasCustom
    ? (custom.emoji && !custom.emoji.id ? custom.emoji.name + " " : "") + (custom.state || "")
    : STATUS_LABEL[status] || status;
  b.classList.add("show");
  fitName();
  const lines = [];
  if (custom && (custom.state || (custom.emoji && !custom.emoji.id)))
    lines.push({
      t: (custom.emoji && !custom.emoji.id ? custom.emoji.name + " " : "") + (custom.state || ""),
      k: "custom",
    });
  const items = [];
  if (d.listening_to_spotify && d.spotify) {
    const sp = d.spotify;
    items.push({
      label: "Listening",
      title: sp.song,
      sub: [sp.artist, sp.album].filter(Boolean),
      img: sp.album_art_url || "",
      start: sp.timestamps && sp.timestamps.start,
      end: sp.timestamps && sp.timestamps.end,
      icon: "S",
    });
  }
  acts
    .filter((a) => a.type !== 4 && !(d.listening_to_spotify && a.name === "Spotify"))
    .forEach((a) => {
      items.push({
        label: VERBS[a.type] || "Activity",
        title: a.name,
        sub: [a.details, a.state].filter(Boolean),
        img: actImg(a),
        start: a.timestamps && a.timestamps.start,
        icon: a.name,
      });
    });
  setDesc(lines);
  setActs(items);
  let line = "";
  if (d.listening_to_spotify && d.spotify) line = `♪ ${d.spotify.song} — ${d.spotify.artist}`;
  else if (other) line = other.name + (other.details ? ` · ${other.details}` : "");
  $("activity").textContent = line;
}

function connect() {
  let hb;
  const ws = new WebSocket("wss://api.lanyard.rest/socket");
  ws.onmessage = (ev) => {
    let m;
    try {
      m = JSON.parse(ev.data);
    } catch (e) {
      return;
    }
    if (m.op === 1) {
      ws.send(
        JSON.stringify({
          op: 2,
          d: {
            subscribe_to_id: MEMBER.id,
          },
        }),
      );
      hb = setInterval(() => {
        if (ws.readyState === 1)
          ws.send(
            JSON.stringify({
              op: 3,
            }),
          );
      }, m.d.heartbeat_interval);
    } else if (m.op === 0) render(m.d);
  };
  ws.onclose = () => {
    clearInterval(hb);
    setTimeout(connect, 5e3);
  };
  ws.onerror = () => ws.close();
}

fetch(`https://api.lanyard.rest/v1/users/${MEMBER.id}`)
  .then((r) => r.json())
  .then((j) => {
    if (j.success) render(j.data);
  })
  .catch(() => {});

connect();

let openState = false,
  setOpen = () => {};

(function () {
  const card = $("card"),
    slot = $("slot"),
    profile = $("profile"),
    tags = $("tags"),
    shade = $("shade"),
    about = $("about");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const DURATION = 1600;
  let home = {
    x: 0,
    y: 0,
    w: 0,
    h: 0,
  };
  let cur = 0,
    goal = 0,
    last = 0,
    running = false;
  function measure() {
    const r = slot.getBoundingClientRect();
    home = {
      x: r.left,
      y: r.top,
      w: r.width,
      h: r.height,
    };
  }
  function paint() {
    const p = ease(clamp(cur / 0.62));
    const q = ease(clamp((cur - 0.5) / 0.5));
    const x = home.x * (1 - p),
      y = home.y * (1 - p);
    const w = home.w + (innerWidth - home.w) * p,
      h = home.h + (innerHeight - home.h) * p;
    card.style.left = x + "px";
    card.style.top = y + "px";
    card.style.width = w + "px";
    card.style.height = h + "px";
    card.style.borderRadius = 22 * (1 - p) + "px";
    card.style.transform = `perspective(1600px) rotateX(${2 * (1 - p)}deg) rotateY(${-5 * (1 - p)}deg) rotateZ(${-0.6 * (1 - p)}deg)`;
    card.style.boxShadow = p > 0.98 ? "none" : "";
    shade.style.opacity = (p * 0.35 + q * 0.3).toFixed(3);
    tags.style.opacity = clamp(1 - p * 3).toFixed(3);
    profile.style.opacity = clamp(1 - p * 2.4).toFixed(3);
    profile.style.transform = `translateX(${-70 * p}px)`;
    about.style.opacity = q.toFixed(3);
    about.style.transform = `translateY(${40 * (1 - q)}px)`;
    about.style.visibility = q > 0.01 ? "visible" : "hidden";
    about.style.pointerEvents = q > 0.6 ? "auto" : "none";
  }
  function frame(now) {
    const dt = now - last;
    last = now;
    const step = dt / DURATION;
    if (cur < goal) cur = Math.min(goal, cur + step);
    else if (cur > goal) cur = Math.max(goal, cur - step);
    paint();
    if (cur !== goal) requestAnimationFrame(frame);
    else running = false;
  }
  setOpen = function (on) {
    if (!document.body.classList.contains("in")) return;
    goal = on ? 1 : 0;
    openState = on;
    document.body.classList.toggle("open", on);
    if (reduce) {
      cur = goal;
      paint();
      return;
    }
    if (!running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
  };
  function refresh() {
    measure();
    paint();
  }
  addEventListener("resize", refresh);
  document.fonts && document.fonts.ready.then(refresh);
  refresh();
  let lastWheel = 0,
    armed = true;
  addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 160) armed = true;
      lastWheel = now;
      if (!armed || Math.abs(e.deltaY) < 4) return;
      armed = false;
      setOpen(e.deltaY > 0);
    },
    {
      passive: false,
    },
  );
  let ty = null;
  addEventListener(
    "touchstart",
    (e) => {
      ty = e.touches[0].clientY;
    },
    {
      passive: true,
    },
  );
  addEventListener(
    "touchmove",
    (e) => {
      e.preventDefault();
    },
    {
      passive: false,
    },
  );
  addEventListener(
    "touchend",
    (e) => {
      if (ty == null) return;
      const dy = ty - e.changedTouches[0].clientY;
      ty = null;
      if (Math.abs(dy) > 40) setOpen(dy > 0);
    },
    {
      passive: true,
    },
  );
  addEventListener("keydown", (e) => {
    if (["ArrowDown", "PageDown", " ", "End"].includes(e.key)) {
      e.preventDefault();
      setOpen(true);
    } else if (["ArrowUp", "PageUp", "Home"].includes(e.key)) {
      e.preventDefault();
      setOpen(false);
    }
  });
})();

const MUSIC_ON =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';

const MUSIC_OFF =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';

let muted = false;

try {
  muted = localStorage.getItem("musicMuted") === "1";
} catch (e) {}

const audio = new Audio(MEMBER.music);

audio.loop = true;

audio.preload = "auto";

audio.volume = 0.6;

audio.muted = muted;

function syncVol() {}

function toggleMute() {
  muted = !muted;
  audio.muted = muted;
  try {
    localStorage.setItem("musicMuted", muted ? "1" : "0");
  } catch (e) {}
  syncVol();
}

(function () {
  const back = document.querySelector(".back"),
    cu = $("curtain");
  let going = false;
  back.addEventListener("click", (e) => {
    e.preventDefault();
    if (going) return;
    going = true;
    cu.classList.add("on");
    const v0 = audio.volume,
      t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 520);
      audio.volume = v0 * (1 - k);
      if (k < 1) requestAnimationFrame(f);
    })(t0);
    setTimeout(() => {
      location.href = back.getAttribute("href");
    }, 600);
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      going = false;
      cu.classList.remove("on");
      audio.volume = 0.6;
    }
  });
})();

function enter() {
  const g = $("gate");
  if (g.classList.contains("gone")) return;
  g.classList.add("gone");
  document.body.classList.add("in");
  const p = audio.play();
  if (p && p.catch) p.catch(() => {});
}

$("gate").addEventListener("click", enter);

$("gate").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    enter();
  }
});

(function () {
  const PLAY =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';
  const PAUSE =
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1"/><rect x="13.8" y="5" width="4.2" height="14" rx="1"/></svg>';
  const pp = $("pp"),
    bar = $("plBar"),
    fill = $("plFill"),
    time = $("plTime");
  $("plTitle").textContent = MEMBER.musicTitle || "now playing";
  const fmt = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };
  function sync() {
    pp.innerHTML = audio.paused ? PLAY : PAUSE;
  }
  function tick() {
    const d = audio.duration || 0,
      t = audio.currentTime || 0;
    fill.style.width = (d ? (t / d) * 100 : 0) + "%";
    time.textContent = fmt(t) + " / " + fmt(d);
  }
  pp.addEventListener("click", () => {
    if (audio.paused) {
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    } else audio.pause();
  });
  ["play", "pause", "ended"].forEach((n) => audio.addEventListener(n, sync));
  ["timeupdate", "loadedmetadata", "durationchange"].forEach((n) =>
    audio.addEventListener(n, tick),
  );
  function seek(e) {
    const r = bar.getBoundingClientRect(),
      d = audio.duration;
    if (d) audio.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * d;
  }
  bar.addEventListener("click", seek);
  bar.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      audio.currentTime += 5;
      e.stopPropagation();
    }
    if (e.key === "ArrowLeft") {
      audio.currentTime -= 5;
      e.stopPropagation();
    }
  });
  const range = $("plRange"),
    mute = $("plMute");
  function syncVolUI() {
    const off = audio.muted || audio.volume === 0;
    mute.innerHTML = off ? MUSIC_OFF : MUSIC_ON;
    mute.classList.toggle("off", off);
    const v = off ? 0 : audio.volume;
    range.value = v;
    range.style.setProperty("--v", v * 100 + "%");
  }
  range.addEventListener("input", () => {
    const v = +range.value;
    audio.volume = v;
    muted = v === 0;
    audio.muted = muted;
    try {
      localStorage.setItem("musicMuted", muted ? "1" : "0");
    } catch (e) {}
    syncVol();
    syncVolUI();
  });
  mute.addEventListener("click", () => {
    if (audio.muted && audio.volume === 0) audio.volume = 0.6;
    toggleMute();
    syncVolUI();
  });
  audio.addEventListener("volumechange", syncVolUI);
  syncVolUI();
  sync();
  tick();
})();

(function () {
  const cv = $("ascii");
  if (!cv) return;
  const cx = cv.getContext("2d"),
    CH = " .:-=+*#%@",
    cw = 8,
    chh = 14;
  let cols,
    rows,
    dpr,
    W,
    H,
    mx = 0.5,
    my = 0.5,
    sx = 0.5,
    sy = 0.5;
  const B = [
    [0.32, 0.62, 0.17, 7e-5, 5e-5, 0],
    [0.7, 0.4, 0.14, 5e-5, 8e-5, 2],
    [0.55, 0.8, 0.12, 9e-5, 4e-5, 4],
    [0.15, 0.25, 0.12, 6e-5, 6e-5, 1],
    [0.88, 0.7, 0.1, 8e-5, 5e-5, 3],
  ];
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / chh);
  }
  function hs(a, b, c) {
    const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return x - Math.floor(x);
  }
  function draw(t) {
    sx += (mx - sx) * 0.05;
    sy += (my - sy) * 0.05;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, W, H);
    cx.font = "11px 'JetBrains Mono',ui-monospace,monospace";
    cx.textBaseline = "alphabetic";
    const ar = W / H,
      P = B.map((b) => [
        b[0] + Math.sin(t * b[3] * 6 + b[5]) * 0.08,
        b[1] + Math.cos(t * b[4] * 6 + b[5]) * 0.08,
        b[2],
      ]);
    P.push([sx, sy, 0.11]);
    const tk = Math.floor(t / 1800);
    for (let r = 0; r < rows; r++) {
      const y = (r * chh) / H;
      for (let c = 0; c < cols; c++) {
        const x = (c * cw) / W;
        let v = 0;
        for (let k = 0; k < P.length; k++) {
          const p = P[k],
            dx = (x - p[0]) * ar,
            dy = y - p[1];
          v += Math.exp(-(dx * dx + dy * dy) / (p[2] * p[2])) * (k === P.length - 1 ? 0.7 : 1);
        }
        const n = hs(c, r, tk);
        if (n > 0.985) v += 0.14;
        else if (n > 0.96) v += 0.05;
        const i = Math.min(9, Math.floor(v * 9));
        if (i <= 0) continue;
        cx.fillStyle = "rgba(210,210,210," + (0.05 + i * 0.016).toFixed(3) + ")";
        cx.fillText(CH[i], c * cw, r * chh + 11);
      }
    }
  }
  size();
  addEventListener("resize", () => {
    size();
    draw(performance.now());
  });
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth;
    my = e.clientY / innerHeight;
  });
  draw(performance.now());
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    setInterval(() => {
      if (!document.hidden && !document.body.classList.contains("open")) draw(performance.now());
    }, 90);
})();

(function () {
  const box = $("views"),
    out = $("viewN");
  box.hidden = false;
  out.textContent = "–";
  const NS = "357clique-members",
    KEY = encodeURIComponent(MEMBER.viewKey || MEMBER.id);
  const FLAG = "viewed:" + KEY;
  let seen = false;
  try {
    seen = localStorage.getItem(FLAG) === "1";
  } catch (e) {}
  const providers = [
    () => `https://api.counterapi.dev/v1/${NS}/${KEY}${seen ? "" : "/up"}`,
    () => `https://abacus.jasoncameron.dev/${seen ? "get" : "hit"}/${NS}/${KEY}`,
  ];
  const num = (j) => j && [j.count, j.value, j.Count].find((v) => v != null && !isNaN(v));
  (async function () {
    for (const mk of providers) {
      try {
        const r = await fetch(mk(), {
          cache: "no-store",
        });
        if (!r.ok) throw new Error("HTTP " + r.status);
        const n = num(await r.json());
        if (n == null) throw new Error("no number in reply");
        out.textContent = Number(n).toLocaleString();
        try {
          localStorage.setItem(FLAG, "1");
        } catch (e) {}
        return;
      } catch (e) {
        console.warn("[views]", e.message);
      }
    }
  })();
})();