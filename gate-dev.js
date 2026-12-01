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
  const editor = document.getElementById("devLayoutEditor");
  if (!editor || editor.dataset.ready) return;
  const key = "youtify.dev.layout.v1";
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  const groups = [
    ["Navigation", "#sidebar .nav", [
      ["Home", '[data-view="home"]'], ["Search YouTube", '[data-view="search"]'],
      ["Downloads", '[data-view="downloads"]'], ["Stats", '[data-view="stats"]'],
      ["Albums", '[data-view="albums"]'], ["Playlists", '[data-view="playlists"]']
    ]],
    ["Playback buttons", "#player .player-controls", [
      ["Shuffle", "#shuffleBtn"], ["Previous", '[onclick^="previousTrack"]'],
      ["Play / pause", "#playPauseBtn"], ["Next", '[onclick^="nextTrack"]'], ["Repeat", "#repeatBtn"]
    ]],
    ["Home", "#homeView", [["Now playing", ".ios-home-hero"], ["Songs", ".queue-container"]]]
  ];
  const state = {};
  const resets = [];
  const status = editor.querySelector("output");
  function persist(message) {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      status.textContent = message;
    } catch { status.textContent = "Layout applied for this session. Storage is unavailable."; }
  }
  for (const [group, selector, items] of groups) {
    const defaults = items.map(([name]) => name);
    const prior = Array.isArray(saved?.[group]) ? saved[group] : [];
    const order = [...new Set([...prior.filter(name => defaults.includes(name)), ...defaults])];
    state[group] = order;
    // Keep unrelated children in their original slots and retain all live event handlers.
    function apply() {
      const container = document.querySelector(selector);
      if (!container) return;
      const nodes = new Map(items.map(([name, query]) => [name, container.querySelector(":scope > " + query)]));
      if ([...nodes.values()].some(node => !node)) return;
      const slots = [...container.children].filter(node => [...nodes.values()].includes(node))
        .map(node => container.insertBefore(document.createComment("layout"), node));
      slots.forEach((slot, i) => slot.replaceWith(nodes.get(order[i])));
    }
    if (order.some((name, i) => name !== defaults[i])) apply();
    if (selector === "#homeView") {
      const main = document.getElementById("mainContent");
      if (main) new MutationObserver(() => {
        if (order.some((name, i) => name !== defaults[i])) apply();
      }).observe(main, {childList: true});
    }
    const heading = document.createElement("h5");
    heading.textContent = group;
    const list = document.createElement("div");
    list.className = "dev-layout-list";
    editor.querySelector(".dev-layout-groups").append(heading, list);
    function move(name, to) {
      const from = order.indexOf(name);
      if (to < 0 || to >= order.length || from === to) return;
      order.splice(to, 0, order.splice(from, 1)[0]);
      apply();
      render();
      persist(name + " moved to position " + (to + 1) + ".");
    }
    function render() {
      list.replaceChildren();
      for (const [index, name] of order.entries()) {
        const row = document.createElement("div");
        row.className = "dev-layout-row";
        const handle = document.createElement("span");
        handle.className = "dev-layout-handle";
        handle.textContent = "⠿  " + name;
        let target = index;
        function highlight(event) {
          const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest(".dev-layout-row");
          const next = [...list.children].indexOf(hit);
          target = next;
          for (const item of list.children) item.classList.toggle("drop-target", item === hit && next !== index);
        }
        handle.onpointerdown = event => {
          if (!event.isPrimary || event.button !== 0) return;
          handle.setPointerCapture(event.pointerId);
        };
        handle.onpointermove = event => {
          if (handle.hasPointerCapture(event.pointerId)) highlight(event);
        };
        handle.onpointerup = event => {
          if (!handle.hasPointerCapture(event.pointerId)) return;
          highlight(event);
          move(name, target);
        };
        handle.onlostpointercapture = () => list.querySelector(".drop-target")?.classList.remove("drop-target");
        row.append(handle);
        for (const [delta, arrow, direction] of [[-1, "↑", "up"], [1, "↓", "down"]]) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "btn secondary";
          button.textContent = arrow;
          button.setAttribute("aria-label", "Move " + name + " " + direction);
          button.disabled = index + delta < 0 || index + delta >= order.length;
          button.onclick = () => {
            move(name, index + delta);
            const buttons = list.children[index + delta].querySelectorAll("button");
            (Array.from(buttons).find(b => b.textContent === arrow && !b.disabled) || Array.from(buttons).find(b => !b.disabled))?.focus();
          };
          row.append(button);
        }
        list.append(row);
      }
    }
    render();
    resets.push(() => { order.splice(0, order.length, ...defaults); apply(); render(); });
  }
  editor.querySelector(".dev-layout-reset").onclick = () => {
    resets.forEach(reset => reset());
    persist("Default layout restored.");
  };
  editor.dataset.ready = "true";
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
