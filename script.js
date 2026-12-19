(function () {
  var h = location.hash;
  if (h.indexOf("access_token=") < 0) return;
  var p = new URLSearchParams(h.slice(1)),
    ok = false;
  try {
    ok = p.get("state") && p.get("state") === sessionStorage.getItem("dc_state");
  } catch (_) {}
  if (ok) {
    try {
      localStorage.setItem(
        "dc_tok",
        JSON.stringify({
          t: p.get("access_token"),
          e: Date.now() + (+p.get("expires_in") || 604800) * 1e3,
        }),
      );
    } catch (_) {}
  }
  try {
    sessionStorage.removeItem("dc_state");
  } catch (_) {}
  history.replaceState(null, "", location.pathname + location.search);
})();

(function () {
  var OUT = "https://www.google.com";
  function bye() {
    location.replace(OUT);
  }
  addEventListener(
    "contextmenu",
    function (e) {
      e.preventDefault();
    },
    true,
  );
  addEventListener(
    "keydown",
    function (e) {
      var k = (e.key || "").toLowerCase();
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && "ijc".indexOf(k) > -1) ||
        (e.metaKey && e.altKey && "ijc".indexOf(k) > -1) ||
        (e.ctrlKey && (k === "u" || k === "s")) ||
        (e.metaKey && k === "u")
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  var probe = new Image();
  Object.defineProperty(probe, "id", {
    get: function () {
      bye();
    },
  });
  setInterval(function () {
    if (innerWidth < 900 && innerHeight < 900 && matchMedia("(hover:none)").matches) return;
    if (outerWidth - innerWidth > 200 || outerHeight - innerHeight > 250) bye();
    console.log(probe);
    console.clear();
  }, 1e3);
})();

(function () {
  var BACK = location.hash === "#members";
  var M = [
    {
      h: "YUNO",
      d: "1539423740985872484",
      r: "hiding sa secret lab kasama si mommy",
      b: ["sudo -u nobody whoami", "sudo ctrl --everything", "ping -c 1 357clique"],
      l: [],
    },
    {
      h: "KREDENS",
      d: "1345898702077825162",
      r: "3117",
      b: ["sudo -u nobody whoami", "sudo ctrl --everything", "ping -c 1 357clique"],
      l: [],
    },
    {
      h: "SANKU",
      d: "1260661874895224892",
      r: "3117",
      b: ["sudo -u nobody whoami", "sudo ctrl --everything", "ping -c 1 357clique"],
      l: [],
    },
    {
      h: "AKI",
      d: "1409142122644246558",
      r: "3117",
      b: ["sudo -u nobody whoami", "sudo ctrl --everything", "ping -c 1 357clique"],
      l: [],
    },
  ];
  var C = [
    [225, 250],
    [335, 320],
    [195, 220],
    [25, 10],
    [155, 190],
    [280, 265],
    [210, 235],
  ];
  function e(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
      }[c];
    });
  }
  var lib = {
      n: document.getElementById("m-name"),
      b: document.getElementById("m-bio"),
      btn: document.getElementById("m-btn"),
      play: document.getElementById("m-play"),
      meta: document.getElementById("m-meta"),
      host: document.getElementById("lib"),
      strip: document.getElementById("r2"),
      pfp: document.getElementById("m-pfp"),
      st: document.getElementById("m-st"),
    },
    cur = 0,
    LY = {};
  var SC = {
    online: "#23a55a",
    idle: "#f0b232",
    dnd: "#f23f43",
    offline: "#80848e",
  };
  function av(u) {
    if (!u || !u.avatar) return "";
    return (
      "https://cdn.discordapp.com/avatars/" +
      u.id +
      "/" +
      u.avatar +
      "." +
      (u.avatar.indexOf("a_") === 0 ? "gif" : "png") +
      "?size=1024"
    );
  }
  function show() {
    var d = LY[cur],
      k = cur,
      return_;
    if (d && d.img) {
      if (lib.pfp.dataset.u === d.img && lib.pfp.classList.contains("on")) return_ = 1;
      else {
        var im = new Image();
        im.onload = function () {
          setTimeout(function () {
            if (cur !== k) return;
            lib.pfp.dataset.u = d.img;
            lib.pfp.style.backgroundImage = 'url("' + d.img + '")';
            lib.pfp.classList.add("on");
            if (lib.pfp.animate && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
              lib.pfp.animate(
                [
                  {
                    opacity: 0,
                  },
                  {
                    opacity: 1,
                  },
                ],
                {
                  duration: 900,
                  easing: "cubic-bezier(.4,0,.2,1)",
                },
              );
            }
          }, 260);
        };
        im.src = d.img;
      }
    } else {
      lib.pfp.classList.remove("on");
    }
    var txt = (d && d.cs) || "";
    lib.meta.textContent = txt;
    lib.meta.hidden = !lib.meta.textContent;
    if (d && d.st) {
      lib.st.textContent = d.st === "dnd" ? "do not disturb" : d.st;
      lib.st.style.setProperty("--s", SC[d.st] || SC.offline);
      lib.st.classList.add("v");
    } else {
      lib.st.classList.remove("v");
    }
  }
  function sync(i) {
    var id = M[i].d;
    if (!id) return;
    fetch("https://api.lanyard.rest/v1/users/" + id)
      .then(function (r) {
        return r.json();
      })
      .then(function (j) {
        if (j && j.success) {
          var cs = (j.data.activities || []).filter(function (a) {
            return a.type === 4;
          })[0];
          LY[i] = {
            img: av(j.data.discord_user),
            st: j.data.discord_status,
            cs: cs
              ? ((cs.emoji && !cs.emoji.id ? cs.emoji.name + " " : "") + (cs.state || "")).trim()
              : "",
          };
          var t = lib.strip.children[i],
            u = LY[i].img;
          if (t && u) {
            var im = new Image();
            im.onload = function () {
              t.style.backgroundImage = 'url("' + u + '")';
              t.textContent = "";
              t.classList.add("has");
            };
            im.src = u;
          }
          if (cur === i) show();
        }
      })
      .catch(function () {});
  }
  lib.strip.innerHTML = M.map(function (m, i) {
    var c = C[i];
    return (
      '<button class="tl" data-i="' +
      i +
      '" aria-label="' +
      e(m.h) +
      '">' +
      e(m.h.slice(0, 2).toUpperCase()) +
      "</button>"
    );
  }).join("");
  var bt = 0,
    PFX = "alliyah@357clique:~$ ";
  function bio(x) {
    var a = [].concat(x).map(function (s) {
        return s.indexOf(PFX) === 0 ? s.slice(PFX.length) : s;
      }),
      id = ++bt,
      i = 0,
      n = 0,
      el = lib.b;
    el.innerHTML = '<span class="pfx"></span><span class="tx"></span>';
    el.firstChild.textContent = PFX;
    var tx = el.lastChild;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      tx.textContent = a[0];
      return;
    }
    el.classList.add("typing");
    function typeIt() {
      if (id !== bt) return;
      var s = a[i];
      if (n < s.length) {
        tx.textContent = s.slice(0, ++n);
        setTimeout(typeIt, 38 + Math.random() * 40);
      } else if (a.length > 1) setTimeout(eraseIt, 2200);
      else el.classList.remove("typing");
    }
    function eraseIt() {
      if (id !== bt) return;
      if (n > 0) {
        tx.textContent = a[i].slice(0, --n);
        setTimeout(eraseIt, 18);
      } else {
        i = (i + 1) % a.length;
        setTimeout(typeIt, 350);
      }
    }
    typeIt();
  }
  function pick(i) {
    cur = (i + M.length) % M.length;
    var m = M[cur],
      c = C[cur];
    var inf = document.querySelector(".lib .info");
    inf.classList.remove("sw");
    void inf.offsetWidth;
    inf.classList.add("sw");
    lib.n.textContent = m.h;
    lib.play.href = "/" + m.h.toLowerCase();
    bio(m.b || "357clique member.");
    lib.meta.textContent = "";
    if (m.l.length) {
      lib.btn.href = m.l[0][1];
      lib.btn.textContent = "Visit";
      lib.btn.hidden = false;
    } else {
      lib.btn.hidden = true;
    }
    if (lib.pfp.getAnimations)
      lib.pfp.getAnimations().forEach(function (a) {
        a.cancel();
      });
    lib.pfp.classList.remove("on");
    lib.pfp.dataset.u = "";
    show();
    [].forEach.call(lib.strip.children, function (t, k) {
      t.classList.toggle("sel", k === cur);
    });
    var t = lib.strip.children[cur];
    if (t)
      lib.strip.scrollTo({
        left: t.offsetLeft - 24,
        behavior: "smooth",
      });
  }
  lib.strip.addEventListener("click", function (ev) {
    var t = ev.target.closest(".tl");
    if (t && +t.dataset.i !== cur) pick(+t.dataset.i);
  });
  addEventListener("keydown", function (ev) {
    if (document.body.dataset.page !== "members") return;
    if (ev.key === "ArrowRight") pick(cur + 1);
    else if (ev.key === "ArrowLeft") pick(cur - 1);
    else if (ev.key === "Enter" && document.activeElement === document.body) lib.play.click();
    else if (ev.key === "q" || ev.key === "Q") route("home");
  });
  var going = false;
  var cu = document.getElementById("curtain");
  lib.play.addEventListener("click", function (ev) {
    ev.preventDefault();
    if (going) return;
    going = true;
    var url = lib.play.getAttribute("href");
    document.body.classList.add("leaving");
    cu.classList.add("on");
    var v0 = au.volume,
      t0 = performance.now();
    (function f(t) {
      var k = Math.min(1, (t - t0) / 520);
      au.volume = v0 * (1 - k);
      if (k < 1) requestAnimationFrame(f);
    })(t0);
    setTimeout(function () {
      location.href = url;
    }, 600);
  });
  addEventListener("pageshow", function (ev) {
    if (ev.persisted) {
      going = false;
      document.body.classList.remove("leaving");
      cu.classList.remove("on");
    }
  });
  if (BACK)
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.remove("back");
      });
    });
  pick(0);
  function syncAll() {
    M.forEach(function (m, i) {
      sync(i);
    });
  }
  syncAll();
  setInterval(syncAll, 6e4);
  var intro = document.getElementById("intro");
  function endIntro() {
    if (intro) {
      intro.remove();
      intro = null;
    }
  }
  var ready = false;
  function leave() {
    if (!ready || !intro || intro.classList.contains("out")) return;
    intro.classList.add("out");
    setTimeout(endIntro, 850);
    start();
  }
  if (BACK || matchMedia("(prefers-reduced-motion:reduce)").matches) {
    endIntro();
  } else {
    intro.addEventListener("click", leave);
    setTimeout(function () {
      ready = true;
      if (intro) intro.classList.add("ready");
    }, 5600);
  }
  var feat = document.getElementById("feat");
  if (feat && matchMedia("(hover:hover)").matches) {
    feat.addEventListener("pointermove", function (ev) {
      if (ev.target.closest && ev.target.closest(".ctrl,.player")) {
        feat.style.setProperty("--ry", "0deg");
        feat.style.setProperty("--rx", "0deg");
        return;
      }
      var r = feat.getBoundingClientRect(),
        x = (ev.clientX - r.left) / r.width,
        y = (ev.clientY - r.top) / r.height;
      feat.style.setProperty("--ry", ((x - 0.5) * 3).toFixed(2) + "deg");
      feat.style.setProperty("--rx", ((0.5 - y) * 2.5).toFixed(2) + "deg");
      feat.style.setProperty("--mx", x * 100 + "%");
      feat.style.setProperty("--my", y * 100 + "%");
    });
    feat.addEventListener("pointerleave", function () {
      feat.style.setProperty("--ry", "0deg");
      feat.style.setProperty("--rx", "0deg");
    });
  }
  var TRACKS = [
    {
      title: "IPAGDADAMOT KITA",
      artist: "OL GANG",
      src: "https://file.garden/auLtjIQv-uq0Ef2-/357clique/music/music/music2.mp3",
      cover: "https://file.garden/auLtjIQv-uq0Ef2-/357clique/music/cover/cover2.jpg",
    },
    {
      title: "FREENIMIES",
      artist: "CK YG",
      src: "https://file.garden/auLtjIQv-uq0Ef2-/357clique/music/music/music1.mp3",
      cover: "https://file.garden/auLtjIQv-uq0Ef2-/357clique/music/cover/cover1.jpg",
    },
  ];
  var disc = document.getElementById("disc"),
    fill = document.getElementById("fill"),
    tc = document.getElementById("tcur"),
    td = document.getElementById("tdur"),
    pb = document.getElementById("play"),
    bar = document.getElementById("bar");
  var label = document.querySelector(".disc .label"),
    ttl = document.querySelector(".feat h1"),
    art = document.querySelector(".feat .artist");
  var au = new Audio(),
    ti = 0;
  au.preload = "auto";
  var IP =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    IZ =
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  function fitTitle() {
    ttl.style.fontSize = "";
    var size = parseFloat(getComputedStyle(ttl).fontSize);
    function tooTall(lines) {
      return ttl.scrollHeight > parseFloat(getComputedStyle(ttl).lineHeight) * lines + 2;
    }
    while (size > 26 && tooTall(1)) {
      size -= 2;
      ttl.style.fontSize = size + "px";
    }
    while (size > 18 && tooTall(2)) {
      size -= 2;
      ttl.style.fontSize = size + "px";
    }
  }
  function fmt(s) {
    s = isFinite(s) ? s : 0;
    return Math.floor(s / 60) + ":" + ("0" + Math.floor(s % 60)).slice(-2);
  }
  function paint() {
    var d = au.duration || 0,
      on = !au.paused;
    fill.style.width = (d ? (au.currentTime / d) * 100 : 0) + "%";
    tc.textContent = fmt(au.currentTime);
    td.textContent = fmt(d);
    disc.classList.toggle("on", on);
    pb.innerHTML = on ? IZ : IP;
    pb.setAttribute("aria-label", on ? "Pause" : "Play");
  }
  var want = false,
    errs = 0;
  function start() {
    want = true;
    var p = au.play();
    if (p && p.catch) p.catch(function () {});
  }
  function stop() {
    want = false;
    au.pause();
  }
  function load(i, play) {
    ti = (i + TRACKS.length) % TRACKS.length;
    var t = TRACKS[ti];
    au.src = t.src;
    ttl.textContent = t.title;
    art.textContent = t.artist;
    fitTitle();
    label.classList.remove("art");
    label.style.backgroundImage = "";
    if (t.cover) {
      var im = new Image();
      im.onload = function () {
        if (TRACKS[ti] === t) {
          label.style.backgroundImage = 'url("' + encodeURI(t.cover) + '")';
          label.classList.add("art");
        }
      };
      im.src = t.cover;
    }
    paint();
    if (play) start();
  }
  ["timeupdate", "loadedmetadata", "durationchange", "play", "playing", "pause", "error"].forEach(
    function (n) {
      au.addEventListener(n, paint);
    },
  );
  au.addEventListener("ended", function () {
    load(ti + 1, true);
  });
  au.addEventListener("playing", function () {
    errs = 0;
  });
  au.addEventListener("error", function () {
    if (want && errs++ < TRACKS.length - 1)
      setTimeout(function () {
        load(ti + 1, true);
      }, 200);
  });
  pb.onclick = function () {
    au.paused ? start() : stop();
  };
  document.getElementById("prv").onclick = function () {
    if (au.currentTime > 3) au.currentTime = 0;
    else load(ti - 1, true);
  };
  document.getElementById("nxt").onclick = function () {
    load(ti + 1, true);
  };
  bar.onclick = function (ev) {
    var r = bar.getBoundingClientRect(),
      d = au.duration || 0;
    if (d) au.currentTime = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * d;
  };
  var vl = document.getElementById("vol"),
    mt = document.getElementById("mute"),
    SP = '<path d="M3 9v6h4l5 5V4L7 9H3z"/>';
  var VI = {
    hi:
      SP +
      '<path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/>',
    lo: SP + '<path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/>',
    off:
      SP +
      '<path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
  };
  function vpaint() {
    var v = au.muted ? 0 : au.volume;
    vl.value = v;
    vl.style.setProperty("--v", v * 100 + "%");
    mt.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">' +
      (v === 0 ? VI.off : v < 0.5 ? VI.lo : VI.hi) +
      "</svg>";
    mt.setAttribute("aria-label", v === 0 ? "Unmute" : "Mute");
  }
  try {
    var sv = parseFloat(localStorage.getItem("vol"));
    if (!isNaN(sv)) au.volume = Math.max(0, Math.min(1, sv));
  } catch (_) {}
  vl.addEventListener("input", function () {
    au.muted = false;
    au.volume = +vl.value;
    try {
      localStorage.setItem("vol", au.volume);
    } catch (_) {}
    vpaint();
  });
  mt.onclick = function () {
    if (au.muted || au.volume === 0) {
      au.muted = false;
      if (au.volume === 0) au.volume = 0.6;
    } else au.muted = true;
    vpaint();
  };
  vpaint();
  load(0, false);
  addEventListener("resize", fitTitle);
  if (document.fonts) document.fonts.ready.then(fitTitle);
  var ap = intro ? null : au.play();
  if (ap && ap.catch)
    ap.catch(function () {
      function go(ev) {
        removeEventListener("pointerdown", go);
        removeEventListener("keydown", go);
        if (ev.target && ev.target.closest && ev.target.closest("#play,#prv,#nxt,#bar")) return;
        start();
      }
      addEventListener("pointerdown", go);
      addEventListener("keydown", go);
    });
  paint();
  (function () {
    var cv = document.getElementById("ascii");
    if (!cv) return;
    var cx = cv.getContext("2d"),
      CH = " .:-=+*#%@",
      cw = 8,
      chh = 14,
      cols,
      rows,
      dpr,
      W,
      H,
      mx = 0.5,
      my = 0.5,
      sx = 0.5,
      sy = 0.5;
    var B = [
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
      var x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
      return x - Math.floor(x);
    }
    function draw(t) {
      sx += (mx - sx) * 0.05;
      sy += (my - sy) * 0.05;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, W, H);
      cx.font = "11px 'JetBrains Mono',ui-monospace,monospace";
      cx.textBaseline = "alphabetic";
      var ar = W / H,
        P = B.map(function (b) {
          return [
            b[0] + Math.sin(t * b[3] * 6 + b[5]) * 0.08,
            b[1] + Math.cos(t * b[4] * 6 + b[5]) * 0.08,
            b[2],
          ];
        });
      P.push([sx, sy, 0.11]);
      var tk = Math.floor(t / 1800);
      for (var r = 0; r < rows; r++) {
        var y = (r * chh) / H;
        for (var c = 0; c < cols; c++) {
          var x = (c * cw) / W,
            v = 0;
          for (var k = 0; k < P.length; k++) {
            var p = P[k],
              dx = (x - p[0]) * ar,
              dy = y - p[1];
            v += Math.exp(-(dx * dx + dy * dy) / (p[2] * p[2])) * (k === P.length - 1 ? 0.7 : 1);
          }
          var n = hs(c, r, tk);
          if (n > 0.985) v += 0.14;
          else if (n > 0.96) v += 0.05;
          var i = Math.min(9, Math.floor(v * 9));
          if (i <= 0) continue;
          cx.fillStyle = "rgba(210,210,210," + (0.05 + i * 0.016).toFixed(3) + ")";
          cx.fillText(CH[i], c * cw, r * chh + 11);
        }
      }
    }
    size();
    addEventListener("resize", function () {
      size();
      draw(performance.now());
    });
    addEventListener("pointermove", function (e) {
      mx = e.clientX / innerWidth;
      my = e.clientY / innerHeight;
    });
    draw(performance.now());
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
      setInterval(function () {
        if (!document.hidden) draw(performance.now());
      }, 90);
  })();
  var ck = document.getElementById("clock");
  function tick() {
    ck.textContent = new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
  }
  tick();
  setInterval(tick, 3e4);
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      });
    },
    {
      threshold: 0.2,
    },
  );
  document.querySelectorAll(".rv").forEach(function (x) {
    io.observe(x);
  });
  var L = [].slice.call(document.querySelectorAll("nav a"));
  var first = true,
    rt;
  function route(p) {
    L.forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("href") === "#" + p);
    });
    if (first || p === document.body.dataset.page) {
      first = false;
      document.body.dataset.page = p;
      window.scrollTo(0, 0);
      return;
    }
    clearTimeout(rt);
    document.body.classList.add("leaving");
    rt = setTimeout(function () {
      document.body.dataset.page = p;
      document.body.classList.remove("leaving");
      window.scrollTo(0, 0);
    }, 260);
  }
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  L.forEach(function (a) {
    a.addEventListener("click", function (ev) {
      ev.preventDefault();
      route(a.getAttribute("href").slice(1));
    });
  });
  route(BACK ? "members" : "home");
})();

(function () {
  var CID = "1582342880079519887";
  var me = document.getElementById("me"),
    acct = document.getElementById("acct"),
    who = document.getElementById("who"),
    out = document.getElementById("logout");
  if (!me) return;
  function get(k) {
    try {
      return JSON.parse(localStorage.getItem(k));
    } catch (_) {
      return null;
    }
  }
  function put(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (_) {}
  }
  function del(k) {
    try {
      localStorage.removeItem(k);
    } catch (_) {}
  }
  function tok() {
    var o = get("dc_tok");
    return o && o.e > Date.now() ? o.t : null;
  }
  function avatar(u) {
    return u.avatar
      ? "https://cdn.discordapp.com/avatars/" + u.id + "/" + u.avatar + ".png?size=128"
      : "https://cdn.discordapp.com/embed/avatars/0.png";
  }
  function render(u) {
    me.classList.add("has");
    me.style.backgroundImage = 'url("' + avatar(u) + '")';
    me.textContent = "";
    me.setAttribute("aria-label", "Account menu");
    who.textContent = u.global_name || u.username;
    out.textContent = "Logout";
  }
  function reset() {
    me.classList.remove("has");
    me.style.backgroundImage = "";
    me.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
    me.setAttribute("aria-label", "Account menu");
    who.textContent = "Not logged in";
    out.textContent = "Login with Discord";
    acct.classList.remove("open");
  }
  function login() {
    if (CID.indexOf("YOUR") === 0) {
      who.textContent = "Set your Discord Client ID in script.js first.";
      acct.classList.add("open");
      return;
    }
    var s = Math.random().toString(36).slice(2) + Date.now().toString(36);
    try {
      sessionStorage.setItem("dc_state", s);
    } catch (_) {}
    location.href =
      "https://discord.com/oauth2/authorize?client_id=" +
      CID +
      "&response_type=token&scope=identify&redirect_uri=" +
      encodeURIComponent(location.origin + location.pathname) +
      "&state=" +
      s;
  }
  function logout() {
    del("dc_tok");
    del("dc_user");
    reset();
  }
  me.addEventListener("click", function (e) {
    e.stopPropagation();
    acct.classList.toggle("open");
  });
  out.addEventListener("click", function (e) {
    e.stopPropagation();
    if (tok()) logout();
    else login();
  });
  acct.addEventListener("click", function (e) {
    e.stopPropagation();
  });
  document.addEventListener("click", function () {
    acct.classList.remove("open");
  });
  reset();
  var t = tok();
  if (t) {
    var c = get("dc_user");
    if (c) render(c);
    fetch("https://discord.com/api/users/@me", {
      headers: {
        Authorization: "Bearer " + t,
      },
    })
      .then(function (r) {
        if (r.status === 401) {
          logout();
          return null;
        }
        return r.json();
      })
      .then(function (u) {
        if (u && u.id) {
          put("dc_user", {
            id: u.id,
            username: u.username,
            global_name: u.global_name,
            avatar: u.avatar,
          });
          render(u);
        }
      })
      .catch(function () {});
  }
})();

["selectstart", "dragstart", "copy", "cut"].forEach(function (n) {
  addEventListener(
    n,
    function (e) {
      e.preventDefault();
    },
    true,
  );
});