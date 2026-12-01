/* ===================== config.js ===================== */
/* config.js — loaded on every page load (before login), so keep secrets OUT of here.
   Firebase web config values are public by design; what protects your data is your
   Realtime Database rules, not hiding these. */
window.YOUTIFY_CHAT_CONFIG = {
    apiKey: "AIzaSyBkgs-8vgQYIT1N1wteHjl0-0Y2bcmftz0",
    authDomain: "youtify-server-2.firebaseapp.com",
    projectId: "youtify-server-2",
    storageBucket: "youtify-server-2.firebasestorage.app",
    messagingSenderId: "400559221389",
    appId: "1:400559221389:web:7d84a40530d1e10cb350c4",
    measurementId: "G-19V0GRZXFC",
    databaseURL: "https://youtify-server-2-default-rtdb.firebaseio.com"
  };

/* Change this if you ever want a fresh/separate chat (e.g. "youtify-v2"). */
window.YOUTIFY_CHAT_ROOT = "youtify";

/* Login gate settings */
window.YOUTIFY_GATE = {
  /* where the app is loaded from AFTER login (nothing below is in the page before that) */
  appHtml: "https://helloyoutfyi.vercel.app/app-dev.html",
  appJs:   "https://helloyoutfyi.vercel.app/app-main-dev.js",
  libs: [
    "https://cdnjs.cloudflare.com/ajax/libs/jsmediatags/3.9.5/jsmediatags.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
  ],
  /* false = invite-only look: the gate only shows "log in", no "create account".
     NOTE: this only hides the button. Anyone can still call Firebase's signup API
     directly with the public apiKey — to truly block signups, see the rules notes. */
  signupsOpen: false
};

/* ===================== gate-dev.js (login wall) ===================== */
(function () {
'use strict';
/* gate-dev.js — login wall. Nothing from the app (markup, CSS, JS) is loaded
   until Firebase says you're signed in. Uses the SAME accounts as the chat
   (username@users.youtify.chat), so existing users just log in. */

const CFG  = window.YOUTIFY_CHAT_CONFIG || {};
const ROOT = window.YOUTIFY_CHAT_ROOT || "youtify";
const G    = window.YOUTIFY_GATE || {};
const FB   = "https://www.gstatic.com/firebasejs/10.12.5/";
const $    = (id) => document.getElementById(id);

let auth, db, authfns, dbfns;
let launched = false;   // app code has been loaded
let busy = false;       // a login/signup is in flight (ignore auth observer)
let mode = "login";     // "login" | "signup"

/* ---------- helpers (match the chat's account scheme) ---------- */
function usernameKey(raw) {
  return (raw || "").trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 24);
}
function pseudoEmail(key) { return key + "@users.youtify.chat"; }
function localUid() {
  let u = localStorage.getItem("yc_uid");
  if (!u) { u = "u" + Math.random().toString(36).slice(2, 10); localStorage.setItem("yc_uid", u); }
  return u;
}
function authErrorMessage(err) {
  const code = err && err.code;
  if (code === "auth/email-already-in-use") return "that name's already taken — try logging in, or pick another";
  if (code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/invalid-login-credentials") return "wrong username or password";
  if (code === "auth/user-not-found") return "no account with that name — check the spelling";
  if (code === "auth/weak-password") return "password needs to be at least 6 characters";
  if (code === "auth/too-many-requests") return "too many tries — wait a bit and try again";
  if (code === "auth/network-request-failed") return "couldn't reach the server — check your connection";
  if (code === "auth/operation-not-allowed") return "login isn't turned on — enable Email/Password sign-in in Firebase";
  if (code === "auth/invalid-email") return "that name has characters that won't work — try letters and numbers";
  return "something went wrong — try again";
}
const setNote = (t) => { const n = $("gNote"); if (n) n.textContent = t || ""; };

/* ---------- UI ---------- */
function showLoading(text) {
  $("gForm").hidden = true;
  const l = $("gLoading"); l.hidden = false; l.textContent = text || "connecting…";
}
function showForm(m) {
  mode = (m === "signup" && G.signupsOpen) ? "signup" : "login";
  $("gLoading").hidden = true;
  $("gForm").hidden = false;
  const signup = mode === "signup";
  $("gTitle").textContent = signup ? "Create account" : "Log in";
  $("gSub").textContent = signup
    ? "Pick a username and password."
    : (G.signupsOpen ? "Log in with your Youtify chat account." : "Youtify is invite-only. Log in with your account.");
  $("gPass2").hidden = !signup;
  $("gPass").autocomplete = signup ? "new-password" : "current-password";
  $("gSubmit").textContent = signup ? "Create account" : "Log in";
  $("gSubmit").disabled = false;
  const sw = $("gSwitch");
  sw.hidden = !G.signupsOpen;
  sw.textContent = signup ? "Already have an account? Log in" : "New here? Create an account";
  setNote("");
}

/* ---------- boot ---------- */
async function boot() {
  if (!CFG.databaseURL || String(CFG.databaseURL).includes("PASTE")) {
    showLoading("login isn't configured (config.js)");
    return;
  }
  try {
    const appMod = await import(FB + "firebase-app.js");
    dbfns   = await import(FB + "firebase-database.js");
    authfns = await import(FB + "firebase-auth.js");
    const app = appMod.initializeApp(CFG, "youtify-chat");   // same name the chat uses
    db   = dbfns.getDatabase(app);
    auth = authfns.getAuth(app);
  } catch (e) {
    console.error("[gate] firebase load failed", e);
    showLoading("couldn't reach Firebase — refresh to try again");
    return;
  }

  authfns.onAuthStateChanged(auth, (user) => {
    if (launched) { if (!user) location.reload(); return; }   // logged out from inside the app
    if (busy) return;                                          // login/signup handler will launch
    if (user && localStorage.getItem("yc_name")) { launch(); return; }
    if (user) { authfns.signOut(auth).catch(() => {}); return; }   // signed in but no chat name -> start clean
    showForm("login");
    const n = localStorage.getItem("yc_name"); if (n) $("gName").value = n;
  });
}

/* ---------- submit ---------- */
async function submit(ev) {
  ev.preventDefault();
  if (busy || !auth) return;

  const rawName = ($("gName").value || "").trim().slice(0, 24);
  const key = usernameKey(rawName);
  const pass = $("gPass").value || "";
  const pass2 = $("gPass2").value || "";

  if (!key) { setNote("enter your username"); return; }
  if (pass.length < 6) { setNote("password needs to be at least 6 characters"); return; }
  if (mode === "signup" && !G.signupsOpen) { setNote("signups are closed"); return; }
  if (mode === "signup" && pass !== pass2) { setNote("passwords don't match"); return; }

  busy = true;
  $("gSubmit").disabled = true;
  setNote(mode === "login" ? "logging in…" : "setting up…");

  const { ref, get, set } = dbfns;
  try {
    let uid = localUid(), name = rawName;

    if (mode === "login") {
      await authfns.signInWithEmailAndPassword(auth, pseudoEmail(key), pass);
      const rec = (await get(ref(db, `${ROOT}/usernames/${key}`))).val();
      if (rec && rec.uid) { uid = rec.uid; name = rec.name || rawName; }
      localStorage.setItem("yc_uid", uid);
      localStorage.setItem("yc_name", name);
      try {                                   // re-assert chat uid -> auth uid link (same as chat does)
        const authUid = auth.currentUser && auth.currentUser.uid;
        if (authUid) {
          const linkRef = ref(db, `${ROOT}/accountLinks/${uid}`);
          if ((await get(linkRef)).val() !== authUid) await set(linkRef, authUid);
        }
      } catch (e) { console.warn("[gate] couldn't refresh account link", e); }
    } else {
      if ((await get(ref(db, `${ROOT}/usernames/${key}`))).exists()) {
        setNote(`"${key}" is already registered — log in instead`);
        busy = false; $("gSubmit").disabled = false; return;
      }
      try {                                   // one account per browser, same rule as the chat
        if ((await get(ref(db, `${ROOT}/accountLinks/${uid}`))).exists()) {
          setNote("this browser already has an account — log in to it");
          busy = false; $("gSubmit").disabled = false; return;
        }
      } catch (e) { /* can't tell — don't lock people out */ }

      const cred = await authfns.createUserWithEmailAndPassword(auth, pseudoEmail(key), pass);
      localStorage.setItem("yc_uid", uid);
      localStorage.setItem("yc_name", name);
      await set(ref(db, `${ROOT}/usernames/${key}`), { uid, name, authUid: cred.user.uid, ts: Date.now() });
      await set(ref(db, `${ROOT}/accountLinks/${uid}`), cred.user.uid);
    }

    $("gPass").value = ""; $("gPass2").value = "";
    busy = false;
    launch();
  } catch (err) {
    console.error("[gate]", err);
    busy = false;
    $("gSubmit").disabled = false;
    setNote(authErrorMessage(err));
  }
}

/* ---------- let the user into the app (everything is already loaded) ---------- */
function launch() {
  if (launched) return;
  launched = true;
  loadApp();
}

/* ---------- nothing from the app exists until this runs ----------
   1. fetch the app markup (app-dev.html)      -> put it in the page
   2. load the libraries + app-main-dev.js     -> the app code
   3. replay DOMContentLoaded / load       -> the app code was loaded late, so its
                                              startup listeners would otherwise never fire
   4. remove the login screen                                                       */

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    const url = new URL(src);
    url.searchParams.set("_cb", Date.now().toString());
    s.src = url.href;
    s.async = false;
    const timeout = setTimeout(() => { s.remove(); reject(new Error("loading timed out: " + src)); }, 20000);
    s.onload = () => { clearTimeout(timeout); resolve(); };
    s.onerror = () => { clearTimeout(timeout); s.remove(); reject(new Error("failed to load " + src)); };
    document.head.appendChild(s);
  });
}
function setupLayoutEditor() {
  const app = document.querySelector("#app");
  const dialog = document.querySelector("#devLayoutCanvas");
  const launch = document.querySelector("#devLayoutEditor");
  if (!launch || !dialog || launch.dataset.ready) return;
  const pick = dialog.querySelector("select");
  const toolbar = dialog.querySelector(".dev-panel-tools");
  const compact = matchMedia("(max-width: 860px)");
  const parts = [
    ["content", "Songs / main content", "#mainContent"],
    ["art", "Album art", "#playerImg"],
    ["info", "Title and artist", "#player .player-info"],
    ["controls", "Progress and playback", "#player .player-controls-section"],
    ["tools", "Lyrics, EQ and volume", "#player .player-right"],
    ["mini", "Mini panel", "#playerEmbed"],
    ["nav", "Navigation and search", "#sidebar"]
  ];
  const nodes = Object.fromEntries(parts.map(([id,,selector]) => [id,document.querySelector(selector)]));
  if (!app || Object.values(nodes).some(node => !node)) return;
  launch.dataset.ready = "true";
  const handles = {};
  const chat = document.querySelector("#ycWorkspace");
  const track = document.querySelector("#player .player-track");
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const key = version => "youtify.dev." + version + "." + (compact.matches ? "compact" : "wide");
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  let saved, draft, drag, selected = "art", reset = false;
  function fit(rect) {
    const w = clamp(rect.w, 0.02, 1), h = clamp(rect.h, 0.02, 1);
    return {x:clamp(rect.x,0,1-w), y:clamp(rect.y,0,1-h), w, h, z:clamp(Math.round(rect.z || 0),0,7)};
  }
  function restore() {
    const data = read(key("pieces.v1"));
    saved = null;
    if (parts.every(([id]) => ["x","y","w","h","z"].every(prop => Number.isFinite(data?.[id]?.[prop]))))
      saved = Object.fromEntries(parts.map(([id]) => [id,fit(data[id])]));
  }
  function place(node, rect) {
    node.style.setProperty("--piece-x", rect.x * innerWidth + "px");
    node.style.setProperty("--piece-y", rect.y * innerHeight + "px");
    node.style.setProperty("--piece-w", rect.w * innerWidth + "px");
    node.style.setProperty("--piece-h", rect.h * innerHeight + "px");
    node.style.setProperty("--piece-z", rect.z);
  }
  function nativeLayout(useLegacy) {
    app.removeAttribute("data-free-layout");
    // Restore existing two-pane preferences until a new layout is saved.
    const old = useLegacy && read(key("panels.v1"));
    const valid = old && ["left","right","top","bottom"].includes(old.side) && Number.isFinite(old.size);
    app.toggleAttribute("data-dev-panels", !!valid);
    if (!valid) return;
    const nav = nodes.nav.getBoundingClientRect();
    let x=8, y=8, right=innerWidth-8, bottom=innerHeight-8;
    if (nav.height > nav.width && nav.height > innerHeight/2) {
      if (nav.left < innerWidth/2) x=nav.right+8; else right=nav.left-8;
    } else if (nav.top > innerHeight/2) bottom=nav.top-8;
    else if (nav.bottom < innerHeight/2) y=nav.bottom+8;
    const a={x,y,w:right-x,h:bottom-y}, b={...a};
    const horizontal=["left","right"].includes(old.side);
    const axis=horizontal?"x":"y", dim=horizontal?"w":"h";
    a[dim]=(b[dim]-8)*clamp(old.size,25,65)/100;
    b[dim]-=a[dim]+8;
    if (["left","top"].includes(old.side)) b[axis]+=a[dim]+8; else a[axis]+=b[dim]+8;
    for (const [el,r] of [[document.querySelector("#player"),a],[nodes.content,b],[chat,b]])
      if (el) for (const prop of ["x","y","w","h"]) el.style.setProperty("--pane-"+prop,r[prop]+"px");
  }
  function measure(useLegacy) {
    nativeLayout(useLegacy);
    const result = {};
    for (const [id] of parts) {
      let node = nodes[id];
      if (id === "content" && chat && !chat.hidden && chat.getClientRects().length) node = chat;
      let {x,y,width:w,height:h} = node.getBoundingClientRect();
      if (id === "art" && !w) {
        const parent = track.getBoundingClientRect();
        const pseudo = getComputedStyle(track,"::before");
        w = parseFloat(pseudo.width) || Math.min(parent.width || 120,120);
        h = parseFloat(pseudo.height) || w;
        x = parent.x + (parent.width-w)/2; y = parent.y;
      }
      if (!w || !h) { x=innerWidth*.04; y=innerHeight*.42; w=innerWidth*.46; h=innerHeight*.18; }
      result[id] = fit({x:x/innerWidth,y:y/innerHeight,w:w/innerWidth,h:h/innerHeight,z:parts.findIndex(p=>p[0]===id)});
    }
    return result;
  }
  function paint() {
    const layout = dialog.open ? draft : saved;
    if (!layout) { nativeLayout(true); return; }
    app.removeAttribute("data-dev-panels");
    app.setAttribute("data-free-layout","");
    for (const [id] of parts) {
      place(nodes[id],layout[id]);
      if (id==="art") place(track,layout.art);
      if (id==="content" && chat) place(chat,layout.content);
      if (dialog.open) {
        place(handles[id],layout[id]);
        handles[id].classList.toggle("selected",id===selected);
      }
    }
  }
  function select(id) {
    selected = pick.value = id;
    paint();
  }
  function change(id, base, dx, dy, resize) {
    const r = {...base};
    if (resize) {
      r.w = clamp(base.w+dx/innerWidth,Math.min(56/innerWidth,1-r.x),1-r.x);
      r.h = clamp(base.h+dy/innerHeight,Math.min(30/innerHeight,1-r.y),1-r.y);
    } else {
      r.x += dx/innerWidth; r.y += dy/innerHeight;
    }
    draft[id] = fit(r);
    reset = false;
    paint();
  }
  for (const [id,label] of parts) {
    nodes[id].dataset.layoutPiece = id;
    pick.add(new Option(label,id));
    const handle = document.createElement("div");
    handle.className = "dev-piece";
    handle.tabIndex = 0;
    handle.setAttribute("role","group");
    handle.setAttribute("aria-label",label);
    const name = document.createElement("span");
    name.textContent = label;
    const grip = document.createElement("span");
    grip.className = "dev-resize";
    grip.textContent = "◢";
    grip.title = "Resize " + label;
    handle.append(name,grip);
    handles[id] = handle;
    dialog.insertBefore(handle,toolbar);
    handle.onfocus = () => select(id);
    handle.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      e.preventDefault();
      handle.focus({preventScroll:true});
      select(id);
      drag = {pointer:e.pointerId, base:{...draft[id]}, x:e.clientX,y:e.clientY,resize:e.target===grip};
      handle.setPointerCapture(e.pointerId);
    };
    handle.onpointermove = e => {
      if (drag?.pointer===e.pointerId && handle.hasPointerCapture(e.pointerId))
        change(id,drag.base,e.clientX-drag.x,e.clientY-drag.y,drag.resize);
    };
    handle.onpointerup = e => {
      if (drag?.pointer === e.pointerId)
        change(id,drag.base,e.clientX-drag.x,e.clientY-drag.y,drag.resize);
    };
    handle.onpointercancel = e => {
      if (drag?.pointer === e.pointerId) { draft[id]=drag.base; paint(); }
    };
    handle.onlostpointercapture = () => { drag=null; };
    handle.onkeydown = e => {
      const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if (!delta) return;
      e.preventDefault();
      change(id,draft[id],delta[0]*8,delta[1]*8,e.shiftKey);
    };
  }
  if (chat) chat.dataset.layoutPiece="content";
  launch.onclick = () => {
    document.querySelector("#settingsModal .app-dialog-close").click();
    draft = saved ? structuredClone(saved) : measure(true);
    reset = false;
    dialog.showModal();
    select(selected);
  };
  pick.onchange = () => { select(pick.value); handles[selected].focus(); };
  dialog.querySelector("[data-front]").onclick = () => {
    const previous=draft[selected].z;
    for (const [id] of parts) if (draft[id].z>previous) draft[id].z--;
    draft[selected].z=parts.length-1;
    reset=false; paint();
  };
  dialog.querySelector("[data-toolbar]").onclick = () => toolbar.classList.toggle("at-top");
  dialog.querySelector("[data-reset]").onclick = () => { draft=measure(false); reset=true; paint(); };
  dialog.querySelector("[data-cancel]").onclick = () => dialog.close();
  dialog.querySelector("[data-save]").onclick = () => {
    try {
      if (reset) { localStorage.removeItem(key("panels.v1")); localStorage.removeItem(key("pieces.v1")); }
      else localStorage.setItem(key("pieces.v1"),JSON.stringify(draft));
    } catch { dialog.querySelector("output").textContent="Couldn’t save on this device."; return; }
    restore(); dialog.close();
  };
  dialog.onclose = () => { drag=null; draft=null; dialog.querySelector("output").textContent=""; paint(); };
  window.addEventListener("resize",paint);
  compact.addEventListener("change",() => { if (dialog.open) dialog.close(); restore(); paint(); });
  restore();
  paint();
}
async function loadApp() {
  showLoading("loading…");
  let insertedNodes = [];
  try {
    const url = new URL(G.appHtml);
    url.searchParams.set("_cb", Date.now().toString());
    const res = await fetch(url.href, { cache: "no-store", signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error("app-dev.html " + res.status);
    const html = await res.text();
    const t = document.createElement("template");
    t.innerHTML = html;
    insertedNodes = Array.from(t.content.childNodes);
    document.body.appendChild(t.content);

    for (const lib of (G.libs || [])) { try { await loadScript(lib); } catch (e) { console.warn("[gate]", e.message); } }
    await loadScript(G.appJs);

    document.dispatchEvent(new Event("DOMContentLoaded"));
    window.dispatchEvent(new Event("load"));

    setupLayoutEditor();
    const el = $("gate");
    if (el) el.remove();
  } catch (err) {
    console.error("[gate] couldn't load the app", err);
    insertedNodes.forEach(node => node.remove());
    launched = false;
    showLoading("couldn't load the app — check your connection and try again");
    const retry = document.createElement('button');
    retry.type = 'button'; retry.textContent = 'Try again';
    retry.className = 'gate-retry';
    retry.addEventListener('click', launch, { once: true });
    $('gLoading').appendChild(retry);
  }
}

$("gForm").addEventListener("submit", submit);
$("gSwitch").addEventListener("click", () => showForm(mode === "login" ? "signup" : "login"));
boot();
})();
