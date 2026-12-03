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
  const pick = dialog.querySelector("[data-element]");
  const presets = dialog.querySelector("[data-preset]");
  const presetName = dialog.querySelector("[data-preset-name]");
  const presetDelete = dialog.querySelector("[data-preset-delete]");
  const snap = dialog.querySelector("[data-snap]");
  const status = dialog.querySelector("output");
  const visibility = dialog.querySelector("[data-visibility]");
  const recovery = document.querySelector("#devLayoutRecovery");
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
  const picker = dialog.querySelector('[data-add-type]');
  const types = new Map(Array.from(picker.options, option => [option.value, option.text]));
  const extras = new Map();
  function extraType(id) {
    const match = /^([a-zA-Z]+)-([1-9]\d{0,8})$/.exec(id);
    return match && types.has(match[1]) ? match[1] : null;
  }
  const chat = document.querySelector("#ycWorkspace");
  const track = document.querySelector("#player .player-track");
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const key = version => "youtify.dev." + version + "." + (compact.matches ? "compact" : "wide");
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  let saved, draft, drag, selected = "art", reset = false;
  const storageKey = "youtify.dev.pieces.v2";
  const presetKey = "youtify.dev.custom-presets.v1";
  let customPresets = [];
  const viewport = () => ({w: document.documentElement.clientWidth || innerWidth, h: document.documentElement.clientHeight || innerHeight});
  const clearHidden = () => {
    for (const node of [...Object.values(nodes),chat,track].filter(Boolean)) node.removeAttribute("data-dev-removed");
    if (recovery) recovery.hidden = true;
  };
  function fit(rect) {
    // Bound the complete rectangle to the actual viewport, with zero inset.
    // This also repairs layouts and presets saved with off-screen coordinates.
    const w = clamp(rect.w, .02, 1), h = clamp(rect.h, .02, 1);
    return {x:clamp(rect.x,0,1-w), y:clamp(rect.y,0,1-h), w, h, z:Math.max(0,Math.round(rect.z || 0)), hidden:rect.hidden === true};
  }
  function normalizeLayout(data) {
    if (!parts.every(([id]) => ["x","y","w","h","z"].every(prop => Number.isFinite(data?.[id]?.[prop])))) return null;
    const layout = Object.fromEntries(parts.map(([id]) => [id,fit(data[id])]));
    for (const [id,rect] of Object.entries(data)) {
      if (extraType(id) && ["x","y","w","h","z"].every(prop => Number.isFinite(rect?.[prop]))) layout[id] = fit(rect);
    }
    Object.keys(layout).sort((a,b) => layout[a].z-layout[b].z).forEach((id,z) => layout[id].z=z);
    return layout;
  }
  function restore() {
    saved = normalizeLayout(read(storageKey) ?? read(key("pieces.v1")));
  }
  function loadCustomPresets() {
    const data = read(presetKey);
    customPresets = Array.isArray(data) ? data.filter(p => p && typeof p.id === "string" && typeof p.name === "string" && normalizeLayout(p.layout)).map(p => ({id:p.id,name:p.name.slice(0,60),layout:normalizeLayout(p.layout)})) : [];
    renderPresets();
  }
  function renderPresets(value = "") {
    presets.querySelector("[data-custom-presets]")?.remove();
    if (customPresets.length) {
      const group = document.createElement("optgroup");
      group.label = "Your saved presets";
      group.dataset.customPresets = "";
      for (const p of customPresets) group.append(new Option(p.name,"custom:"+p.id));
      presets.append(group);
    }
    presets.value = value;
    presetDelete.disabled = !presets.value.startsWith("custom:");
  }
  function persistPresets(next, value) {
    try { localStorage.setItem(presetKey,JSON.stringify(next)); }
    catch { status.textContent="Couldn’t save presets on this device."; return false; }
    customPresets = next;
    renderPresets(value);
    return true;
  }
  function markEdited() {
    // Keep the name available for saving an edited version.
    presets.value = "";
    presetDelete.disabled = true;
    reset = false;
  }
  function place(node, rect) {
    node.style.setProperty("--piece-x", rect.x * 100 + "%");
    node.style.setProperty("--piece-y", rect.y * 100 + "%");
    node.style.setProperty("--piece-w", rect.w * 100 + "%");
    node.style.setProperty("--piece-h", rect.h * 100 + "%");
    node.style.setProperty("--piece-z", rect.z);
  }
  function nativeLayout(useLegacy) {
    app.removeAttribute("data-free-layout");
    clearHidden();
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
    const v = viewport();
    for (const [id] of parts) {
      let node = nodes[id];
      if (id === "content" && chat && !chat.hidden && chat.getClientRects().length) node = chat;
      let {x,y,width:w,height:h} = node.getBoundingClientRect();
      if (id === "art" && !w) {
        const parent = track.getBoundingClientRect();
        const pseudo = getComputedStyle(track,"::before");
        const info = nodes.info.getBoundingClientRect();
        const available = Math.max(0, info.top - parent.top - (parseFloat(getComputedStyle(track).rowGap) || 0));
        const side = Math.min(parent.width || 120, available || parseFloat(pseudo.width) || 120);
        w = h = side;
        x = parent.x + (parent.width-side)/2; y = parent.y;
      }
      if (!w || !h) { x=innerWidth*.04; y=innerHeight*.42; w=innerWidth*.46; h=innerHeight*.18; }
      result[id] = fit({x:x/v.w,y:y/v.h,w:w/v.w,h:h/v.h,z:parts.findIndex(p=>p[0]===id)});
    }
    return result;
  }
  function presetLayout(name) {
    if (name === "default") return measure(false);
    const v = viewport();
    const narrow = v.w / v.h < 1;
    const box = (x,y,w,h,hidden=false) => ({x,y,w,h,hidden});
    const art = (x,y,w,h) => {
      const side = Math.min(w*v.w,h*v.h);
      return box(x+(w-side/v.w)/2,y+(h-side/v.h)/2,side/v.w,side/v.h);
    };
    let r;
    if (narrow) {
      r = {nav:box(.03,.91,.94,.08),content:box(.03,.43,.94,.46),art:art(.03,.03,.43,.28),
        info:box(.49,.05,.48,.13),controls:box(.49,.19,.48,.15),tools:box(.03,.35,.94,.07),mini:box(.03,.43,.94,.46,true)};
      if (name === "lyrics") { r.content.hidden=true; r.mini.hidden=false; }
      if (name === "minimal") { r.content.hidden=true; r.mini.hidden=true; }
      if (name === "library") { r.art.hidden=true; r.info=box(.03,.03,.94,.09); r.controls=box(.03,.13,.94,.12); r.tools=box(.03,.26,.94,.08); r.content=box(.03,.35,.94,.54); }
      if (name === "right") { r.art.x=1-r.art.x-r.art.w; r.info.x=.03; r.controls.x=.03; }
    } else if (name === "lyrics") {
      r={nav:box(.24,.90,.52,.08),art:art(.04,.04,.28,.36),info:box(.04,.42,.28,.09),controls:box(.04,.53,.28,.13),
         tools:box(.04,.68,.28,.08),mini:box(.36,.04,.60,.83),content:box(.36,.04,.60,.83,true)};
    } else if (name === "minimal") {
      r={nav:box(.24,.90,.52,.08),art:art(.25,.04,.50,.47),info:box(.27,.53,.46,.09),controls:box(.27,.64,.46,.12),
         tools:box(.27,.78,.46,.08),mini:box(.70,.05,.27,.50,true),content:box(.04,.05,.20,.78,true)};
    } else if (name === "library") {
      r={nav:box(.24,.90,.52,.08),art:art(.04,.76,.12,.11),info:box(.17,.76,.23,.11),controls:box(.42,.76,.30,.11),
         tools:box(.74,.76,.22,.11),mini:box(.04,.04,.32,.70,true),content:box(.04,.03,.92,.70)};
    } else {
      r={nav:box(.24,.90,.52,.08),art:art(.035,.035,.31,.36),info:box(.035,.41,.31,.08),controls:box(.035,.50,.31,.12),
         tools:box(.035,.63,.31,.075),mini:box(.035,.72,.31,.16),content:box(.38,.035,.585,.845)};
      if (name === "right") for (const id of Object.keys(r)) if(id!=="nav") r[id].x=1-r[id].x-r[id].w;
    }
    return Object.fromEntries(parts.map(([id],z)=>[id,fit({...r[id],z})]));
  }
  function paint() {
    const layout = dialog.open ? draft : saved;
    for (const [id,extra] of extras) {
      if (layout && id in layout) continue;
      extra.dispose();
      nodes[id].remove(); handles[id].remove();
      pick.querySelector('option[value="' + id + '"]').remove();
      delete nodes[id]; delete handles[id]; extras.delete(id);
    }
    if (!layout || !(selected in layout)) selected = "art";
    if (!layout) { nativeLayout(true); return; }
    for (const id of Object.keys(layout)) {
      if (nodes[id]) continue;
      const type = extraType(id);
      const name = types.get(type) + " " + id.split("-")[1];
      const node = document.createElement("section");
      node.className = "layout-widget";
      node.dataset.widget = type;
      node.setAttribute("aria-label",name);
      document.getElementById("player").append(node);
      nodes[id] = node;
      registerHandle(id,name);
      extras.set(id, createLayoutWidget(node,type));
    }
    pick.value = selected;
    if (recovery) { const n=layout.nav; recovery.hidden = !n.hidden && n.x>=0 && n.y>=0 && n.x+n.w<=1 && n.y+n.h<=1; }
    app.removeAttribute("data-dev-panels");
    app.setAttribute("data-free-layout","");
    for (const [id,rect] of Object.entries(layout)) {
      place(nodes[id],rect);
      nodes[id].toggleAttribute("data-dev-removed",rect.hidden);
      if (id==="art") { place(track,rect); track.toggleAttribute("data-dev-removed",rect.hidden); }
      if (id==="content" && chat) { place(chat,rect); chat.toggleAttribute("data-dev-removed",rect.hidden); }
      if (dialog.open) {
        place(handles[id],layout[id]);
        handles[id].hidden = rect.hidden;
        pick.querySelector(`option[value="${id}"]`).textContent = handles[id].getAttribute("aria-label") + (rect.hidden ? " (removed)" : "");
        handles[id].classList.toggle("selected",id===selected);
      }
    }
    if (dialog.open) {
      dialog.querySelector("[data-remove-copy]").hidden = !extras.has(selected);
      visibility.textContent = layout[selected].hidden ? "Show" : "Hide";
      dialog.querySelector("[data-front]").disabled = layout[selected].hidden;
    }
  }
  function select(id) {
    selected = pick.value = id;
    paint();
  }
  function change(id, base, dx, dy, resize) {
    const r = {...base};
    const bounds = dialog.getBoundingClientRect();
    const v = bounds.width && bounds.height ? {w:bounds.width,h:bounds.height} : viewport();
    if (resize) {
      // Keep the top-left anchor fixed and stop resizing at the screen edge.
      const maxW = Math.max(.02,1-base.x), maxH = Math.max(.02,1-base.y);
      r.w = clamp(base.w+dx/v.w,Math.min(maxW,Math.max(.02,Math.min(.1,56/v.w))),maxW);
      r.h = clamp(base.h+dy/v.h,Math.min(maxH,Math.max(.02,Math.min(.1,30/v.h))),maxH);
    } else {
      r.x += dx/v.w; r.y += dy/v.h;
      if (snap.checked) {
        if (Math.abs(r.x*v.w)<12) r.x=0;
        else if (Math.abs((r.x+r.w-1)*v.w)<12) r.x=1-r.w;
        if (Math.abs(r.y*v.h)<12) r.y=0;
        else if (Math.abs((r.y+r.h-1)*v.h)<12) r.y=1-r.h;
      }
    }
    draft[id] = fit(r);
    markEdited();
    paint();
  }
  function registerHandle(id,label) {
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
    grip.setAttribute("aria-hidden","true");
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
      dialog.dataset.dragging = "";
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
    handle.onlostpointercapture = () => { drag=null; delete dialog.dataset.dragging; };
    handle.onkeydown = e => {
      const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if (!delta) return;
      e.preventDefault();
      change(id,draft[id],delta[0]*8,delta[1]*8,e.shiftKey);
    };
  }
  for (const [id,label] of parts) registerHandle(id,label);
  dialog.querySelector("[data-add-copy]").onclick = () => {
    const type = picker.value;
    let number = 1;
    while (draft[type + "-" + number]) number++;
    const id = type + "-" + number;
    const control = type.endsWith("Button");
    const v = viewport();
    const w = Math.min(.9, (control ? 50 : type === "volume" ? 200 : 330)/v.w);
    const h = Math.min(.85, (control || type === "volume" ? 50 : 250)/v.h);
    const offset = ((number-1)%5)*.025;
    draft[id] = fit({x:(1-w)/2+offset,y:(1-h)/2+offset,w,h,z:Math.max(...Object.values(draft).map(r=>r.z))+1});
    selected = id;
    markEdited(); paint(); handles[id].focus({preventScroll:true});
  };
  dialog.querySelector("[data-remove-copy]").onclick = () => {
    if (!extras.has(selected)) return;
    delete draft[selected]; selected="art"; markEdited(); paint();
  };
  if (chat) chat.dataset.layoutPiece="content";
  const openEditor = () => {
    if (dialog.open) return;
    document.querySelector("#settingsModal .app-dialog-close")?.click();
    draft = saved ? structuredClone(saved) : measure(true);
    reset = false;
    presetName.value = "";
    renderPresets();
    dialog.showModal();
    select(selected);
  };
  launch.onclick = openEditor;
  if (recovery) recovery.onclick = openEditor;
  document.addEventListener("keydown",e=>{ if (e.ctrlKey && e.shiftKey && e.code==="KeyL" && !e.repeat) { e.preventDefault(); openEditor(); } });
  pick.onchange = () => { select(pick.value); if (!draft[selected].hidden) handles[selected].focus(); };
  visibility.onclick = () => { draft[selected].hidden = !draft[selected].hidden; markEdited(); paint(); };
  presets.onchange = () => {
    const value = presets.value;
    presetDelete.disabled = !value.startsWith("custom:");
    if (!value) return;
    const custom = customPresets.find(p => "custom:"+p.id === value);
    if (custom) { draft = normalizeLayout(custom.layout); presetName.value = custom.name; reset = false; }
    else { draft=presetLayout(value); presetName.value=""; reset=value==="default"; }
    status.textContent="";
    paint();
  };
  dialog.querySelector("[data-preset-save]").onclick = () => {
    const name = presetName.value.trim();
    if (!name) { status.textContent="Enter a preset name."; presetName.focus(); return; }
    const existing = customPresets.find(p => p.name.toLowerCase()===name.toLowerCase());
    if (existing && !window.confirm('Replace the saved preset "'+existing.name+'"?')) return;
    const id = existing?.id || (globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)+"-"+Math.random().toString(36).slice(2));
    const entry = {id,name,layout:structuredClone(draft)};
    const next = existing ? customPresets.map(p=>p.id===id?entry:p) : [...customPresets,entry];
    if (persistPresets(next,"custom:"+id)) { presetName.value=name; status.textContent="Preset saved."; }
  };
  presetDelete.onclick = () => {
    const p = customPresets.find(p=>"custom:"+p.id===presets.value);
    if (!p || !window.confirm('Delete the saved preset "'+p.name+'"?')) return;
    if (persistPresets(customPresets.filter(item=>item.id!==p.id),"")) { presetName.value=""; status.textContent="Preset deleted. Current layout kept."; }
  };
  dialog.querySelector("[data-recover-piece]").onclick = () => {
    const r=draft[selected];
    draft[selected]=fit({...r,x:(1-r.w)/2,y:(1-r.h)/2,hidden:false});
    markEdited(); paint();
  };
  dialog.querySelector("[data-front]").onclick = () => {
    const previous=draft[selected].z;
    const front = Math.max(...Object.values(draft).map(rect=>rect.z));
    for (const rect of Object.values(draft)) if (rect.z>previous) rect.z--;
    draft[selected].z=front;
    markEdited(); paint();
  };
  const moveToolbar = toolbar.querySelector("[data-toolbar]");
  moveToolbar.onclick = () => {
    const atTop = toolbar.classList.toggle("at-top");
    moveToolbar.title = atTop ? "Move editor to bottom" : "Move editor to top";
    moveToolbar.setAttribute("aria-label", moveToolbar.title);
  };
  const collapse = toolbar.querySelector("[data-collapse]");
  const editorBody = toolbar.querySelector(".dev-editor-body");
  collapse.onclick = () => {
    editorBody.hidden = !editorBody.hidden;
    collapse.setAttribute("aria-expanded", String(!editorBody.hidden));
    collapse.title = editorBody.hidden ? "Expand controls" : "Collapse controls";
    collapse.setAttribute("aria-label", collapse.title);
  };
  dialog.querySelector("[data-reset]").onclick = () => { draft=measure(false); renderPresets("default"); presetName.value=""; reset=true; paint(); };
  dialog.querySelector("[data-cancel]").onclick = () => dialog.close();
  dialog.querySelector("[data-save]").onclick = () => {
    try {
      if (reset) { for (const mode of ["wide","compact"]) { localStorage.removeItem("youtify.dev.panels.v1."+mode); localStorage.removeItem("youtify.dev.pieces.v1."+mode); } localStorage.removeItem(storageKey); }
      else localStorage.setItem(storageKey,JSON.stringify(draft));
    } catch { dialog.querySelector("output").textContent="Couldn’t save on this device."; return; }
    restore(); dialog.close();
  };
  dialog.onclose = () => { drag=null; draft=null; delete dialog.dataset.dragging; status.textContent=""; paint(); };
  // The same normalized layout survives zoom and breakpoint changes.
  window.addEventListener("resize",paint);
  compact.addEventListener("change",paint);
  loadCustomPresets();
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
