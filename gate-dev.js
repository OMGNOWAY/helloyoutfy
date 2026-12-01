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
  const launch = document.getElementById("devLayoutEditor");
  const dialog = document.getElementById("devLayoutCanvas");
  if (!launch || !dialog || launch.dataset.ready) return;
  launch.dataset.ready = "true";
  const app = document.getElementById("app");
  const player = document.getElementById("player");
  const main = document.getElementById("mainContent");
  const chat = document.getElementById("ycWorkspace");
  const dock = document.getElementById("sidebar");
  const side = dialog.querySelector("select");
  const size = dialog.querySelector("input");
  const handles = [...dialog.querySelectorAll("[data-pane]")];
  const sides = ["left", "right", "top", "bottom"];
  const opposite = {left:"right", right:"left", top:"bottom", bottom:"top"};
  const narrow = matchMedia("(max-width: 860px)");
  const storageKey = () => "youtify.dev.panels.v1." + (narrow.matches ? "compact" : "wide");
  let layout;
  let initial;
  let drag;
  function restore() {
    layout = null;
    try {
      const data = JSON.parse(localStorage.getItem(storageKey()));
      if (sides.includes(data?.side) && Number.isFinite(data.size)) {
        layout = {side: data.side, size: Math.min(65, Math.max(25, data.size))};
      }
    } catch {}
  }
  function workspace() {
    let x = 8, y = 8, right = innerWidth - 8, bottom = innerHeight - 8;
    const nav = dock.getBoundingClientRect();
    if (nav.width && nav.height) {
      if (nav.height > nav.width && nav.height > innerHeight / 2) {
        if (nav.left < innerWidth / 2) x = nav.right + 8;
        else right = nav.left - 8;
      } else if (nav.top > innerHeight / 2) bottom = nav.top - 8;
      else if (nav.bottom < innerHeight / 2) y = nav.bottom + 8;
    }
    return {x, y, w: Math.max(1, right-x), h: Math.max(1, bottom-y)};
  }
  function place(el, r) {
    for (const prop of ["x","y","w","h"]) el.style.setProperty("--pane-" + prop, r[prop] + "px");
  }
  function render() {
    app.toggleAttribute("data-dev-panels", !!layout);
    if (layout) {
      const area = workspace();
      const horizontal = ["left","right"].includes(layout.side);
      const axis = horizontal ? "x" : "y";
      const dim = horizontal ? "w" : "h";
      const length = Math.max(2, area[dim] - 8);
      const a = {...area}, b = {...area};
      a[dim] = Math.round(length * layout.size / 100);
      b[dim] = length - a[dim];
      if (["left","top"].includes(layout.side)) b[axis] += a[dim] + 8;
      else a[axis] += b[dim] + 8;
      place(player, a);
      place(main, b);
      if (chat) place(chat, b);
    }
    if (!dialog.open) return;
    side.value = layout?.side || "";
    size.value = layout?.size ?? 35;
    size.disabled = !layout;
    dialog.querySelector("output").textContent = layout ? size.value + "%" : "Auto";
    const content = chat && !chat.hidden && chat.getClientRects().length ? chat : main;
    [player, content].forEach((el, index) => {
      const r = el.getBoundingClientRect();
      place(handles[index], {x:r.left, y:r.top, w:r.width, h:r.height});
    });
  }
  function setSide(value) {
    layout = sides.includes(value) ? {side:value, size:layout?.size ?? 35} : null;
    render();
  }
  function endDrag() {
    drag = null;
    delete dialog.dataset.drop;
    dialog.querySelector(".dev-panel-hint").textContent = "";
  }
  function target(event) {
    const r = workspace();
    const x = (event.clientX-r.x)/r.w, y = (event.clientY-r.y)/r.h;
    if (Math.min(x,y) < 0 || Math.max(x,y) > 1) return null;
    const distances = [x,1-x,y,1-y];
    return sides[distances.indexOf(Math.min(...distances))];
  }
  for (const handle of handles) {
    handle.onpointerdown = event => {
      if (!event.isPrimary || event.button !== 0) return;
      handle.setPointerCapture(event.pointerId);
      drag = {id:event.pointerId, x:event.clientX, y:event.clientY};
    };
    handle.onpointermove = event => {
      if (drag?.id !== event.pointerId) return;
      const edge = target(event);
      if (edge) dialog.dataset.drop = edge;
      else delete dialog.dataset.drop;
      dialog.querySelector(".dev-panel-hint").textContent = edge ? handle.textContent + " → " + edge : "";
    };
    handle.onpointerup = event => {
      if (drag?.id !== event.pointerId) return;
      const edge = target(event);
      if (edge && Math.hypot(event.clientX-drag.x,event.clientY-drag.y) > 6)
        setSide(handle.dataset.pane === "player" ? edge : opposite[edge]);
      endDrag();
    };
    handle.onlostpointercapture = endDrag;
  }
  launch.onclick = () => {
    document.querySelector("#settingsModal .app-dialog-close").click();
    initial = layout && {...layout};
    dialog.showModal();
    render();
  };
  side.onchange = () => setSide(side.value);
  size.oninput = () => { if (layout) { layout.size = Number(size.value); render(); } };
  dialog.querySelector("[data-reset]").onclick = () => setSide("");
  dialog.oncancel = () => { layout = initial; render(); };
  dialog.querySelector("[data-cancel]").onclick = () => { layout = initial; render(); dialog.close(); };
  dialog.querySelector("[data-save]").onclick = () => {
    try {
      if (layout) localStorage.setItem(storageKey(), JSON.stringify(layout));
      else localStorage.removeItem(storageKey());
    } catch { dialog.querySelector(".dev-panel-hint").textContent = "Couldn’t save this layout on this device."; return; }
    dialog.close();
  };
  dialog.onclose = () => { endDrag(); document.querySelector('#sidebar [onclick^="openSettings"]')?.focus(); };
  window.addEventListener("resize", render);
  narrow.addEventListener("change", () => { restore(); initial = layout && {...layout}; render(); });
  new ResizeObserver(render).observe(dock);
  restore();
  render();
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
