/* ===================== changelog.js ===================== */
var version = "2.1";
const CHANGELOG_DATA = {
  "Release 2.1": [
    "You can change your layout now, its in settings",
    `Redid the mini lyrics and the lyrics popout (<(they both use am-lyrics now)>)`,
    `Added a karaoke mode to the lyrics settings (<(so the words do the lil animation thing)>)`,
    `Fixed some of the lag with the big lyrics being in the mini lyrics (<(hopefully its a bit better now)>)`,
    `Added a Library thing in settings so you can reset the folder you picked and pick a different one (<(you guys are welcome.)>)`,
    `Got rid of AAB and Sidebar at Bottom in settings (<(they didnt do anything...)>)`,
    `You can pick what lyrics provider you want to use now`,
    `Added Hybrid Lyrics (<(its in settings)>) so it can use the syllables from one provider and the background vocals from another`,
    `Made the background use the part of the album cover you can actually see (<(cause youtube likes to add weird borders on their covers)>)`,
    `Theres going to be more.`
  ],
  "Release 2": [
    `Redesigned THE WHOLE APP 👀`,
    `The app should be less laggy now..! (<(you can always turn on performance mode if its laggy)>)`,
    `Added settings page to the big lyrics`,
    `Fixed the volume and song progress sliders (<(so they actually slide now)>)`,
    `Made it so when you change the song cover, name, or artist, it actually saves.`
  ],
  "Release 1.5": [
    `Redesigned the big lyrics view with an updated layout and visuals`
  ],
  "Release 1.4.8": [
    `Title, artist, artwork and lyrics now blend smoothly with crossfade`,
    `Improved lyrics loading and saved lyric fallback`,
    `Fixed Next repeating the same song with repeat one enabled`,
    `Fixed partly visible lyrics not following and saving the wrong unsynced line`,
    `Reduced chat lag from unnecessary message updates`,
    `Added a Christmas theme in settings, with lights and snow`,
    `Hidden a small game somewhere in the app`
  ],
  "Release 1.4.7": [
    `Added undo for removed songs and cleared queues`,
    `Improved song search across titles, artists and albums`,
    `Fixed album Play next order and outdated YouTube search results`,
    `Fixed volume controls and API key changes not applying correctly`
  ],
  "Release 1.4.6": [
    `Added Discord formatting messages thing (<so like **hi** and stuff>)`,
    `Added am-lyrics (<(there will be bugs)>)`
  ],
  "Release 1.4.5": [
    `Added Group chats`,
    `You can share songs and themes in chat now (<(click the music note next to the picture button)>)`,
    `Added more download servers so people can download their songs (<or something>)`,
    `Your themes now save to the server... (<(hope this doesnt break the server)>)`,
    `Also updates should be able to popup after refresh now`,
    `Added playlists, so you can make playlists now or something...`,
    `Fixed a bug with playing a album (<(it would make the album your songs on the home page)>)`,
    `Thats it for now i think`,
  ],
  "Release 1.4.4": [
    `Redid (<(kinda)>) the chat UI`,
    `Made the sidebar go to the top, and if you want you can make it go to the bottom`,
    `Made it so you can save your API keys now (<(so they will be saved with your account)>)`,
    `Thats it for now (<(no more updates for a while unless you guys give me more ideas)>)`
  ],
  "Release 1.4.3": [
    `Added an ACTUAL queue.`,
    `Uhm I think thats all... (<(maybe uhm the download server might be faster?)>)`,
  ],
  "Release 1.4.2" : [
    `I redid the youtube download API (<(you are welcome, also its better and yes i copied the same text from last update, also no more key for downloading)>)`,
    `CHECK CHAT FOR COOL LITTLE THING (<(please)>)`,
    `You can upload images in DM'S not the general chat (<(and or room)>)`,
    `Fixed some lag with the chat (<(i hope...)>)`,
    `Guys give me ideas, im not burnt out anymore (<and dont give me shit ideas or else>)`,
  ],
  "Release 1.4.1" : [
    `DMs now load the rest when you scroll up (<(well it should at least)>)`,
    `The chat remembers your DMs so it doesnt re-download them every time (<(this was also the reason why the server was slow)>)`,
    `Added a reconnecting screen so you know when its dropped`,
    `You cant accidentally make a second account on the same browser anymore`,
    `Pictures and GIFs get squished more before sending (<(they were taking up 98% of the server :\)>)`,
    `I fixed the youtube download API (<(you are welcome)>)`,
  ],
  "Release 1.4.0" : [
    `Added an emoji picker (<(1900 of them, and it doesnt lag, ive tested it :\)>)`,
    `Emojis look the same for everyone now (<(cause these fucking chromebook emojis are ugly)>)`,
    `You can type :shortcodes: to find emojis (<(like discord, also this is another QoL)>)`,
    `Added a loading screen so it doesnt look empty while it connects (<(cause it will do that and i know it will)>)`,
    `The chat pushes the app over instead of covering it (<(like the old lyrics thing, alan would know what im talking about)>)`,
  ],
  "Release 1.3.4" : [
    `Added notifications for DMs and @mentions (<(only when youre not looking, its in your profile)>) (<(also this is just a QoL thing)>)`,
    `Your pfp, bio and stats now save to the server (<(so they stay the same on every device, cause i want that)>)`,
    `GIFs look a bit nicer`,
    `Fixed emojis and replies making giant empty space`,
    `Fixed everything being see-through in performance mode`,
    `Fixed text being unreadable on the dark themes`,
    `You cant set a pfp before logging in anymore (<(it wasnt supposed to do that anyways but i was lazy so its fixed now)>)`,
    `Fixed one person not being able to send messages at all`
  ],
  "Release 1.3.3" : [
    `Added listening jams (<(kinda like spotify but not really)>)`,
    `Added typing indicators (<(room and DMs)>)`,
    `Added read receipts in DMs (<(you can turn them off in your profile)>)`,
    `Added reactions to messages (<(cause some people wanted it)>)`,
  ],
  "Release 1.3.0" : [
    `Added replying and editing messages (<(THAT ARE YOUR OWN)>)`,
    `Added a sorting system for the queue (<(due to alan asking and wanted to do that for a while)>)`,
    `Added the ability to @ people and made it so the room (<(and or global chat)>) doesnt ping you`,
    `Muting actually works now (<(refreshing doesnt get you out of it anymore)>)`
  ],
  "Release 1.2.0" : [
    `Mostly bug fixes...`,
    `Fixed the non-read messages (<(so like the badges)>)`,
    `Added like a bio section to the thing!`,
    `Also you can you change your profile and stuff...`
  ],
  "Release 1.1.1" : [
    `I added photo upload!`,
    `I also added so if someone messages you, it shows it on the title`,
    `Added update button thingy, so go in settings`,
    `(<(server wise, i added a button that i can click if you need to update your version)>)`
  ],
  "Release 1.1.0" : [
    `I added chat back (<(IT WORKS NOW! OKAY?)>)`,
    `I added annoucments to it now cause i need to tell you guys when updates are available`,
    `All of you please go put your name in the chat thing (<(its so i can give you guys updates, also no bad names)>)`,
    `Thats it for now.`
  ],
  "Release 1.0.0": [
    `I've added so many updates that i dont know what version we are on...`,
    `If you guys have any problems and or features you want me to add, email me. (<(daniel.warren@student.pinecrestnv.org)>)`, 
    `Also i merged the lyrics and youtube thing together`,
    `Also people were complaining about lag so there is performance mode now (<(check settings)>)`
  ],
  "0.9 beta": [
    `Very big update! (<(Release might come soon)>)`,
    `REDID the entire ui! (<(i hope you like it)>)`,
    `Fixed some bugs with crossfade!`,
    `Fixed the searching bug with the queue and the songs!`,
    `Fixed the mobile volume slider disappearing (<(yes there is a ui for mobile devices.)>)`,
    `Fixed the bottom of the page getting eaten by the player bar (<(finally)>)`,
    `Added a queue count + time thing so you know how long your music pile is`,
    `Added a Clear Search button for songs (<(cause backspacing is boring)>)`,
    `Press Escape while searching and it clears it now`,
    `Added a Now Playing jump button so you can find the song that is actually playing`,
    `Added Random Track button (<(for when you dont know what to play)>)`,
    `Added Shuffle button in the Songs header too`,
    `Added Copy Now Playing (<(very unnecessary but i need stuff to add...)>)`,
    `Added shortcuts for random tracks and jumping to the current song`,
    `Made the lyrics and eq buttons behave better again`,
    `Made mobile spacing less annoying (<(hopefully no more playbar jumpscare)>)`,
    `uhm thats it... (<(for now)>)`,
  ],
  "0.8 Beta": [
    `Okay so basically this update is big but isnt...`,
    `Music now loads from the folder where the music is!`,
    `Fixed the play/pause button! (<(it wouldn't update when it paused from unplugging headphones)>)`,
    `Fixed the media session thing to show the actual song playing and not the "next song" in the queue.`,
    `(<(ill fix the crossfade later)>)`
  ],
  "0.7 Beta": [
    `Fixed the crossfade, so it should work now! (<(i know its been a while)>)`,
    `Gave the UI a lil touch up so everything might be a lil dark... (<(if you want to see it enable the Album Art Background in settings)>)`,
    `Made code cleaner (<(so its easier for me to diagnose bugs)>)`,
    `Playback speed slider now actually changes pitch!`,
    `Crossfade settings now save again! (<(and redid it)>)`, 
    `Moved the stuff in settings around a bit`,
    `Can now edit and delete themes!`,
    `Changed the theme maker UI to be more user-friendly (<(or something)>)`,
    `This is going to be the new font for the Change Log...`,
    `(<(if you have AAB on and go to the console, type getAABTheme();)>)`,
  ],
  "0.6 Beta": [
    `Got rid of the server/server commands (<(cause it isnt needed)>)`,
    `Removed the music quality option & the lyrics toggle button from settings (<(cause that also isnt needed and why were they still there)>)`,
  ],
  "0.5 Beta": [
   `"One, Two, Skip a few" ahh update 😭😭 (<(Anyways big update...)>)`,
   `Fully REVAMPED the Album Art Cover Background Thingy`,
   `Added the ability to drag songs around to change the queue or whatever (<(dont know if it saves or not)>)`,
  ],
  "0.4 Beta": [
    `Added loading thing for songs (<(so you know if they are loading or not)>) (<(YES I STOLE IT FROM THE LYRICS PANEL)>)`,
    `Fixed the theme problem where it wouldn't apply custom themes`,
    `Changed 'Your Queue' to 'Songs' (<(cause it makes more sense)>)`,
    `(<(maybe the next update is going to be a new ui 👀)>)`
  ],
  "0.3 Beta": [
    `Got fully rid of the chat (<(the chat was really never needed...)>)`,
    `(<(Next update is going to be good trust 👀)>)`
  ],
  "0.2 Beta": [
    `I THINK i fixed the problem with the songs not loading (<(might be wrong though)>)`,
    "Added like the ability to see past updates (<(you are looking at it!)>)",
    "New text formatting for small notes!"
  ],
  "0.1 Beta": [
    "Added a popup if you don't have access to download files.",
    "Put storage info on the Queue.",
    "Added a changelog thingy and the button (<(Hurray ^-^)>)"
  ],
  "0.9 Alpha": [
    "TRIED to fix 'Database connection test failed' errors by syncing IDB versions.",
    "Improved layout responsiveness: Player buttons no longer disappear on small screens. (<(at least i hope...)>)",
    "Added 'Stale Connection' auto-refresh logic for smoother playback. (<(which doesnt work :/)>)",
    "Fixed race condition where the 'tracks' store wouldn't be created on first load."
  ],
};

/* ===================== app.js ===================== */
// ============================================================================
// BOOTSTRAP
// ============================================================================
console.log('It works now');
let backgroundImages = '';
try { backgroundImages = localStorage.getItem('youtifiy_bgimage') || ''; } catch (e) {}

// ============================================================================
// UTILS — static helpers used everywhere
// ============================================================================

class Utils {
  static escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  static matchesTrack(track, query) {
    const normalize = value => String(value || '').normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase();
    const words = normalize(query).trim().split(/\s+/).filter(Boolean);
    const text = [track.title, track.artist, track.album].map(normalize).join(' ');
    return words.every(word => text.includes(word));
  }

  static formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  static centeredLyricsTop(container, line, topAligned = false) {
    const height = container.clientHeight || container.getBoundingClientRect().height;
    let center;
    if (line.offsetParent === container && line.offsetHeight > 0) {
      // Layout offsets stay accurate while the fullscreen overlay scales in.
      center = line.offsetTop + (topAligned ? -height * .10 : (line.offsetHeight - height) / 2);
    } else {
      const view = container.getBoundingClientRect();
      const rect = line.getBoundingClientRect();
      center = container.scrollTop + rect.top - view.top + (topAligned ? -height * .10 : (rect.height - height) / 2);
    }
    const limit = Number.isFinite(container.scrollHeight) ? container.scrollHeight - height : Infinity;
    return Math.max(0, Math.min(center, limit));
  }

  static amLyricsCredits(renderer) {
    const source = renderer?.lyricsSource || '';
    const selected = renderer?.availableSources?.[renderer.currentSourceIndex];
    const credits = source && selected?.source === source ? selected : renderer;
    return {
      source,
      songwriters: credits?.songwriters || '',
      ...(Array.isArray(credits?.contributors) ? { contributors: credits.contributors } : {})
    };
  }

  static lyricsProviderLabel(attribution, source = attribution?.source || '', hybrid) {
    let provider = source;
    if (Array.isArray(attribution?.contributors)) {
      const names = attribution.contributors.map(person => String(person?.username || '').trim()).filter(Boolean);
      const handles = names.map(name => name.startsWith('@') ? name : `@${name}`);
      provider = handles.length ? `Community lyrics · Made by ${handles.join(', ')}` : 'Community lyrics';
    } else if (source && !/^(saved$|local\b)/i.test(source)) {
      provider = `Provided by ${source.replace(/^Spicy Lyrics \((.+)\)$/, '$1')}`;
    }

    if (hybrid?.timingSource) provider += ' · syllable timing: ' + hybrid.timingSource;
    if (hybrid?.backingSource) provider += ' · backing vocals: ' + hybrid.backingSource;
    return provider;
  }

  static lyricsBoundsNeedScroll(viewport, bounds, margin) {
    if (viewport.height <= 0 || bounds.height <= 0) return false;
    const top = viewport.top + margin, bottom = viewport.bottom - margin;
    if (bounds.height > bottom - top) {
      const visible = Math.min(bounds.bottom, bottom) - Math.max(bounds.top, top);
      return visible < Math.min(64, (bottom - top) / 2);
    }
    return bounds.top < top - 2 || bounds.bottom > bottom + 2;
  }

  static formatDuration(seconds) {
    if (!seconds || isNaN(seconds)) return '0 min';
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours} hr ${mins} min` : `${mins} min`;
  }

  static formatFileSize(bytes) {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i];
  }

  /** Converts raw bytes to a human-readable string (KB / MB / GB). */
  static formatBytes(bytes) {
    const gb = bytes / Math.pow(1024, 3);
    if (gb >= 1) return gb.toFixed(2) + ' GB';
    const mb = bytes / (1024 * 1024);
    if (mb >= 1) return mb.toFixed(2) + ' MB';
    return (bytes / 1024).toFixed(2) + ' KB';
  }

  static generateUID() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  static timeAgo(isoString) {
    const seconds = Math.floor((Date.now() - new Date(isoString)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }

  static toast(message, duration = 3000) {
    const toastEl = document.getElementById('toast');
    const messageEl = document.getElementById('toastMessage');
    if (!toastEl || !messageEl) return;

    // Cancel any pending hide from a previous toast. Without this, an earlier
    // toast's timer fires partway through the new one and cuts it off, so
    // back-to-back messages would flash and vanish.
    clearTimeout(Utils._toastHideTimer);
    clearTimeout(Utils._toastVisTimer);

    messageEl.textContent = message;
    toastEl.style.visibility = "visible";
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');

    // Restart the slide-in even if a toast is already on screen.
    toastEl.classList.remove('show');
    void toastEl.offsetWidth;
    toastEl.classList.add('show');

    Utils._toastHideTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
    Utils._toastVisTimer  = setTimeout(() => { toastEl.style.visibility = "hidden"; }, duration + 400);
  }

  static createModal(title, wide = false, onClose) {
    const opener = document.activeElement;
    const backdrop = document.createElement('div');
    backdrop.className = 'app-dialog-overlay transient-dialog active';

    const modalEl = document.createElement('div');
    modalEl.className = wide ? 'app-dialog app-dialog-wide' : 'app-dialog';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-label', title);

    const header = document.createElement('header');
    header.className = 'app-dialog-header';
    header.innerHTML = `
      <h2 class="app-dialog-title"></h2>
      <button class="app-dialog-close" type="button" aria-label="Close dialog">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18"/>
        </svg>
      </button>`;
    header.firstElementChild.textContent = title;

    const body = document.createElement('div');
    body.className = 'app-dialog-body dialog-stack';

    modalEl.append(header, body);
    backdrop.appendChild(modalEl);
    document.body.appendChild(backdrop);

    const close = () => {
      if (!backdrop.isConnected) return;
      backdrop.remove();
      onClose?.();
      opener?.focus({ preventScroll: true });
    };
    const closeButton = header.querySelector('.app-dialog-close');
    closeButton.addEventListener('click', close);
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    backdrop.addEventListener('keydown', event => Utils.handleDialogKeys(event, backdrop, close));
    closeButton.focus({ preventScroll: true });

    return { element: backdrop, body, close };
  }

  static handleDialogKeys(event, dialog, close) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (event.key === 'Tab') {
      const controls = [...dialog.querySelectorAll('button, input, select, textarea, summary, a[href], [tabindex]')]
        .filter(node => !node.matches(':disabled') && node.tabIndex >= 0 && node.getClientRects().length && getComputedStyle(node).visibility === 'visible');
      const first = controls[0];
      const last = controls.at(-1);
      const target = event.shiftKey && event.target === first ? last : !event.shiftKey && event.target === last ? first : null;
      if (target) {
        event.preventDefault();
        target.focus();
      }
    }
  }

  static addGlobalCSS(cssRules) {
    const styleEl = document.createElement('style');
    styleEl.textContent = cssRules;
    document.body.appendChild(styleEl);
  }

  static similarity(str1, str2) {
    const len = Math.max(str1.length, str2.length);
    return 1 - Utils.levenshtein(str1.toLowerCase(), str2.toLowerCase()) / len;
  }

  static levenshtein(a, b) {
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        matrix[i][j] = b[i - 1] === a[j - 1]
          ? matrix[i - 1][j - 1]
          : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
      }
    }
    return matrix[b.length][a.length];
  }
}

// Expose globally for legacy HTML inline calls
const escapeHtml    = (...args) => Utils.escapeHtml(...args);
const toast         = (...args) => Utils.toast(...args);
const formatTime    = (...args) => Utils.formatTime(...args);
const formatFileSize = (...args) => Utils.formatFileSize(...args);
const formatDuration = (...args) => Utils.formatDuration(...args);
const generateUID   = (...args) => Utils.generateUID(...args);
const createModal   = (...args) => Utils.createModal(...args);
const addGlobalCSS  = (...args) => Utils.addGlobalCSS(...args);

// ============================================================================
// DEV CONSOLE
// ============================================================================

class DevConsoleClass {
  constructor() {
    this.history = [];
    this.historyIndex = -1;
    this.commandCounter = 0;
    this.isOpen = false;
    this.maxHistory = 1000;
    this.autoCompleteIndex = -1;
    this.autoCompleteItems = [];
    this.objectIdCounter = 0;
    this.originalConsole = {};
    this.elements = {};
  }

  init() {
    this.cacheElements();
    this.setupEventListeners();
    this.hijackConsole();
    this.setupErrorHandling();
    this.setupDraggable();

    try {
      const saved = localStorage.getItem('devConsole_history');
      if (saved) this.history = JSON.parse(saved);
    } catch (e) {}

    window.$_ = undefined;
    window.DevConsole = this;

    console.log('Developer console ready');
    return this;
  }

  cacheElements() {
    this.elements = {
      container:      document.getElementById('devConsole'),
      output:         document.getElementById('consoleOutput'),
      input:          document.getElementById('consoleInput'),
      status:         document.getElementById('consoleStatus'),
      toggleBtn:      document.getElementById('consoleToggleBtn'),
      autocompleteBox:document.getElementById('autocompleteBox'),
      preserveLog:    document.getElementById('preserveLog'),
      catchErrors:    document.getElementById('catchErrors'),
    };
  }

  setupEventListeners() {
    const { input } = this.elements;
    input.addEventListener('keydown', (e) => this.handleInputKeydown(e));
    input.addEventListener('input', () => this.autoResizeInput());

    document.addEventListener('keydown', (e) => {
      if (e.key === '`' && e.ctrlKey && !e.repeat) {
        e.preventDefault();
        if (document.activeElement !== input) this.toggle();
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.console-input-area')) this.hideAutocomplete();
    });
  }

  handleInputKeydown(e) {
    const { input } = this.elements;
    switch (e.key) {
      case 'Enter':
        if (!e.shiftKey) { e.preventDefault(); this.execute(); }
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.autoCompleteItems.length > 0 ? this.navigateAutocomplete(-1) : this.navigateHistory(-1);
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.autoCompleteItems.length > 0 ? this.navigateAutocomplete(1) : this.navigateHistory(1);
        break;
      case 'Tab':
        e.preventDefault();
        this.autoCompleteItems.length > 0 ? this.applyAutocomplete(this.autoCompleteIndex) : this.handleAutocomplete();
        break;
      case 'Escape':
        this.autoCompleteItems.length > 0 ? this.hideAutocomplete() : input.blur();
        break;
      case 'k':
        if (e.ctrlKey) { e.preventDefault(); this.clear(); }
        break;
      case '`':
        if (e.ctrlKey) { e.preventDefault(); this.toggle(); }
        break;
    }
  }

  setupDraggable() {
    const header = document.getElementById('consoleHeader');
    const container = this.elements.container;
    let isDragging = false, startX, startY, startLeft, startTop;

    header.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || e.target.closest('button') || container.classList.contains('maximized') || matchMedia('(max-width: 620px)').matches) return;
      isDragging = true;
      startX = e.clientX; startY = e.clientY;
      const rect = container.getBoundingClientRect();
      startLeft = rect.left; startTop = rect.top;
      container.style.transition = 'none';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const x = startLeft + (e.clientX - startX);
      const y = startTop + (e.clientY - startY);
      container.style.left = Math.max(0, Math.min(window.innerWidth - 100, x)) + 'px';
      container.style.top  = Math.max(0, Math.min(window.innerHeight - 100, y)) + 'px';
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) { isDragging = false; container.style.transition = ''; }
    });
  }

  hijackConsole() {
    const methods = ['log','warn','error','info','debug','table','clear','dir','trace','group','groupEnd','time','timeEnd','count','assert'];
    methods.forEach(method => {
      this.originalConsole[method] = console[method];
      console[method] = (...args) => {
        this.originalConsole[method].apply(console, args);
        if (method === 'clear') {
          if (!this.elements.preserveLog?.checked) this.clear();
        } else if (method === 'table') {
          this.printTable(args[0], args[1]);
        } else if (method === 'dir') {
          this.print('log', args);
        } else {
          this.print(method, args);
        }
      };
    });
  }

  setupErrorHandling() {
    window.addEventListener('error', (e) => {
      if (this.elements.catchErrors?.checked) {
        if (!(e.lineno === 1 && e.colno === 9)) {
          this.print('error', [`${e.message} at ${e.filename}:${e.lineno}:${e.colno}`]);
          if (e.error?.stack) this.print('stack', [e.error.stack]);
        }
      }
    });

    window.addEventListener('unhandledrejection', (e) => {
      if (this.elements.catchErrors?.checked) {
        this.print('error', [`Unhandled Promise Rejection: ${e.reason}`]);
      }
    });
  }

  execute() {
    const { input } = this.elements;
    const code = input.value.trim();
    if (!code) return;

    if (this.history.length === 0 || this.history[this.history.length - 1] !== code) {
      this.history.push(code);
      if (this.history.length > this.maxHistory) this.history.shift();
      try { localStorage.setItem('devConsole_history', JSON.stringify(this.history)); } catch (e) {}
    }
    this.historyIndex = this.history.length;
    this.printCommand(code);

    try {
      this.setStatus('Running...', 'var(--tool-accent)');
      const startTime = performance.now();
      const result = (0, eval)(code);
      const duration = (performance.now() - startTime).toFixed(2);
      window.$_ = result;
      this.printResult(result, duration);
      this.setStatus('Ready', 'var(--tool-accent)');
    } catch (err) {
      this.printError(err);
      this.setStatus('Error', 'var(--tool-error)');
    }

    input.value = '';
    input.style.height = 'auto';
    this.hideAutocomplete();
    setTimeout(() => input.focus(), 0);
  }

  printCommand(code) { this.print('command', [code]); }

  printResult(result, duration) {
    const formatted = this.formatValue(result, true, 0, new WeakSet());
    const timeStr = `<span style="color:var(--tool-muted);font-size:11px;margin-left:8px;">(${duration}ms)</span>`;
    const entry = document.createElement('div');
    entry.className = 'console-entry entry-result';
    entry.innerHTML = `<div class="entry-content"><span class="entry-icon">◀</span><div class="entry-body">${formatted + timeStr}</div></div>`;
    this.elements.output.appendChild(entry);
    this.scrollToBottom();
  }

  printError(err) {
    this.print('error', [err.toString()]);
    if (err.stack) this.print('stack', [err.stack]);
  }

  print(type, args) {
    const { output } = this.elements;
    const entry = document.createElement('div');
    entry.className = `console-entry entry-${type}`;

    const icons = { log:'', warn:'⚠️', error:'❌', info:'ℹ️', debug:'🐛', command:'❯', result:'◀', stack:'   ' };
    let content;

    if (type === 'stack') {
      content = `<div class="entry-stack">${this.escapeHtml(args[0])}</div>`;
    } else {
      const formatted = args.map((arg, i) => (i > 0 ? ' ' : '') + this.formatValue(arg, true, 0, new WeakSet())).join('');
      content = `<div class="entry-body">${formatted}</div>`;
    }

    entry.innerHTML = `<div class="entry-content"><span class="entry-icon">${icons[type] || ''}</span>${content}</div>`;
    output.appendChild(entry);
    this.scrollToBottom();
  }

  formatValue(val, allowExpand = true, depth = 0, seen) {
    if (!seen) seen = new WeakSet();
    if (val !== null && typeof val === 'object') {
      if (seen.has(val)) return '<span class="syntax-weakref">[Circular]</span>';
      seen.add(val);
    }

    if (val === null)      return '<span class="syntax-null">null</span>';
    if (val === undefined) return '<span class="syntax-undefined">undefined</span>';

    const type = typeof val;
    if (type === 'string') {
      const str = val.length > 500 && !allowExpand ? this.escapeHtml(val.substring(0, 500)) + '...' : this.escapeHtml(val);
      return `<span class="syntax-string">"${str}"</span>`;
    }
    if (type === 'number')   return `<span class="syntax-number">${val}</span>`;
    if (type === 'boolean')  return `<span class="syntax-boolean">${val}</span>`;
    if (type === 'bigint')   return `<span class="syntax-bigint">${val}n</span>`;
    if (type === 'symbol')   return `<span class="syntax-symbol">${val.toString()}</span>`;
    if (type === 'function') {
      const name = val.name || 'anonymous';
      const preview = val.toString().substring(0, 50).replace(/\n/g, ' ');
      return `<span class="syntax-function">ƒ ${name}()</span> <span style="color:var(--tool-muted);font-size:11px;">{${this.escapeHtml(preview)}${preview.length > 50 ? '...' : ''}}</span>`;
    }
    if (val instanceof Date)    return `<span class="syntax-date">Date</span> <span style="color:var(--tool-ink);">"${val.toISOString()}"</span>`;
    if (val instanceof RegExp)  return `<span class="syntax-regexp">${val.toString()}</span>`;
    if (val instanceof Error)   return `<span class="syntax-error">${val.name}: ${val.message}</span>`;
    if (val instanceof Promise) return `<span class="syntax-promise">Promise</span> {<pending>}`;

    if (Array.isArray(val)) {
      if (val.length === 0) return '<span style="color:var(--tool-accent);">[]</span>';
      if (!allowExpand || depth > 2) {
        const preview = Array.from({ length: Math.min(3, val.length) }, (_, i) => this.formatValue(val[i], false, depth + 1, seen));
        return `<span style="color:var(--tool-accent);">Array(${val.length})</span> <span style="color:var(--tool-muted);">[${preview.join(', ')}${val.length > 3 ? ', ...' : ''}]</span>`;
      }
      const id = 'arr-' + (++this.objectIdCounter);
      let html = `<div style="display:inline-block;vertical-align:top;"><span class="object-preview tree-expanded" onclick="DevConsole.toggleExpand('${id}',this)" data-target="${id}">Array(${val.length})</span><div id="${id}" class="object-tree">`;
      for (let i = 0; i < val.length; i++) {
        html += `<div class="tree-item"><span class="tree-key">${i}:</span> ${this.formatValue(val[i], true, depth + 1, seen)}</div>`;
      }
      return html + '</div></div>';
    }

    if (type === 'object') {
      const keys = Object.keys(val);
      if (keys.length === 0) return '<span style="color:var(--tool-accent);">{}</span>';
      if (!allowExpand || depth > 2) {
        const preview = [];
        for (let i = 0; i < Math.min(3, keys.length); i++) {
          try { preview.push(`${keys[i]}: ${this.formatValue(val[keys[i]], false, depth + 1, seen)}`); }
          catch { preview.push(`${keys[i]}: [Error]`); }
        }
        return `<span style="color:var(--tool-accent);">Object</span> <span style="color:var(--tool-muted);">{${preview.join(', ')}${keys.length > 3 ? ', ...' : ''}}</span>`;
      }
      const id = 'obj-' + (++this.objectIdCounter);
      let html = `<div style="display:inline-block;vertical-align:top;"><span class="object-preview tree-expanded" onclick="DevConsole.toggleExpand('${id}',this)" data-target="${id}">Object</span><div id="${id}" class="object-tree">`;
      for (const key of keys) {
        try { html += `<div class="tree-item"><span class="tree-key">${key}:</span> ${this.formatValue(val[key], true, depth + 1, seen)}</div>`; }
        catch { html += `<div class="tree-item"><span class="tree-key">${key}:</span> <span style="color:var(--tool-error);">[Error accessing]</span></div>`; }
      }
      const proto = Object.getPrototypeOf(val);
      if (proto && proto !== Object.prototype) {
        html += `<div class="tree-item" style="color:var(--tool-muted);font-style:italic;">[[Prototype]]: ${proto.constructor?.name || 'Object'}</div>`;
      }
      return html + '</div></div>';
    }
    return String(val);
  }

  toggleExpand(id, element) {
    const target = document.getElementById(id);
    if (!target || !element) return;
    const isHidden = target.style.display === 'none';
    target.style.display = isHidden ? 'block' : 'none';
    element.classList.toggle('tree-expanded', isHidden);
    element.classList.toggle('tree-collapsed', !isHidden);
  }

  printTable(data, columns) {
    if (!data || (typeof data !== 'object' && !Array.isArray(data))) { this.print('log', [data]); return; }
    const isArray = Array.isArray(data);
    const entries = isArray ? data : Object.entries(data);
    if (entries.length === 0) { this.print('log', ['(empty table)']); return; }

    const allKeys = new Set();
    if (isArray) data.forEach(row => { if (row && typeof row === 'object') Object.keys(row).forEach(k => allKeys.add(k)); });
    else Object.keys(data).forEach(k => allKeys.add(k));
    const keys = columns || Array.from(allKeys).slice(0, 10);

    let html = '<div style="margin:8px 0;overflow-x:auto;"><table style="border-collapse:collapse;font-size:12px;border:1px solid var(--tool-edge);"><thead><tr style="background:var(--tool-inset);">';
    if (!isArray) html += '<th style="padding:6px 12px;border:1px solid var(--tool-edge);color:var(--tool-muted);">(key)</th>';
    keys.forEach(key => { html += `<th style="padding:6px 12px;border:1px solid var(--tool-edge);color:var(--tool-muted);">${this.escapeHtml(String(key))}</th>`; });
    html += '</tr></thead><tbody>';

    entries.forEach(([key, row], idx) => {
      const actualRow = isArray ? row : key;
      html += `<tr style="background:${idx % 2 === 0 ? 'var(--tool-surface)' : 'var(--tool-inset)'};">`;
      if (!isArray) html += `<td style="padding:6px 12px;border:1px solid var(--tool-edge);color:var(--tool-muted);font-style:italic;">${this.escapeHtml(String(key))}</td>`;
      keys.forEach(k => {
        const v = isArray ? row?.[k] : actualRow?.[k];
        let display = v === undefined ? '<span style="color:var(--tool-muted);">-</span>'
          : v === null ? '<span class="syntax-null">null</span>'
          : typeof v === 'object' ? `<span style="color:var(--tool-accent);">{${Object.keys(v).length}}</span>`
          : this.escapeHtml(String(v).substring(0, 50));
        html += `<td style="padding:6px 12px;border:1px solid var(--tool-edge);">${display}</td>`;
      });
      html += '</tr>';
    });

    html += '</tbody></table></div>';
    const entry = document.createElement('div');
    entry.className = 'console-entry entry-log';
    entry.innerHTML = `<div class="entry-content"><span class="entry-icon"></span><div class="entry-body">${html}</div></div>`;
    this.elements.output.appendChild(entry);
    this.scrollToBottom();
  }

  handleAutocomplete() {
    const val = this.elements.input.value;
    const words = val.split(/[\s\.\[\]\(\)\{\}\+\-\*\/]+/);
    const lastWord = words[words.length - 1];
    if (!lastWord) return;

    const suggestions = [];
    try {
      Object.keys(window).forEach(k => {
        if (k.toLowerCase().startsWith(lastWord.toLowerCase()) && k !== lastWord)
          suggestions.push({ type: 'global', value: k, full: k });
      });
    } catch (e) {}

    if (words.length > 1) {
      try {
        const path = words.slice(0, -1).join('.');
        const obj = (0, eval)(path);
        if (obj && typeof obj === 'object') {
          Object.getOwnPropertyNames(obj).forEach(p => {
            if (p.toLowerCase().startsWith(lastWord.toLowerCase()))
              suggestions.push({ type: 'prop', value: p, full: path + '.' + p });
          });
        }
      } catch (e) {}
    }

    if (suggestions.length === 0) return;
    this.autoCompleteItems = suggestions.slice(0, 15);
    this.autoCompleteIndex = 0;
    this.renderAutocomplete();
  }

  renderAutocomplete() {
    const box = this.elements.autocompleteBox;
    box.innerHTML = this.autoCompleteItems.map((item, i) => `
      <div class="autocomplete-item ${i === this.autoCompleteIndex ? 'selected' : ''}" data-index="${i}" onclick="DevConsole.applyAutocomplete(${i})">
        <span class="autocomplete-type">${item.type}</span>
        <span>${item.value}</span>
      </div>`).join('');
    box.style.display = 'block';
  }

  navigateAutocomplete(direction) {
    this.autoCompleteIndex = Math.max(0, Math.min(this.autoCompleteIndex + direction, this.autoCompleteItems.length - 1));
    this.renderAutocomplete();
  }

  applyAutocomplete(index) {
    const item = this.autoCompleteItems[index];
    if (!item) return;
    const input = this.elements.input;
    const words = input.value.split(/([\s\.\[\]\(\)\{\}\+\-\*\/]+)/);
    words[words.length - 1] = item.full;
    input.value = words.join('');
    this.hideAutocomplete();
    input.focus();
  }

  hideAutocomplete() {
    this.elements.autocompleteBox.style.display = 'none';
    this.autoCompleteItems = [];
    this.autoCompleteIndex = -1;
  }

  navigateHistory(direction) {
    if (this.history.length === 0) return;
    this.historyIndex = Math.max(0, Math.min(this.historyIndex + direction, this.history.length - 1));
    this.elements.input.value = this.history[this.historyIndex] || '';
    this.autoResizeInput();
  }

  toggle() {
    this.isOpen = !this.isOpen;
    const { container, toggleBtn, input } = this.elements;
    container.classList.toggle('active', this.isOpen);
    if (this.isOpen) setTimeout(() => { input.focus(); this.scrollToBottom(); }, 100);
  }

  minimize() { this.toggle(); }

  maximize() {
    const c = this.elements.container;
    const expanded = c.classList.toggle('maximized');
    const button = c.querySelector('[data-console-maximize]');
    button.setAttribute('aria-pressed', String(expanded));
    button.title = expanded ? 'Restore window' : 'Maximize window';
    button.setAttribute('aria-label', button.title);
  }

  clear() {
    if (!this.elements.preserveLog?.checked) this.elements.output.innerHTML = '';
    const header = document.createElement('div');
    header.className = 'welcome-message';
    header.innerHTML = `<div class="welcome-title">Console cleared</div><div style="font-size:11px;">${new Date().toLocaleTimeString()}</div>`;
    this.elements.output.appendChild(header);
  }

  copyOutput() {
    const text = Array.from(this.elements.output.children)
      .map(el => el.textContent.replace(/[▼▶❯◀⚠️❌ℹ️🐛]/g, '').trim())
      .filter(t => t).join('\n');
    navigator.clipboard.writeText(text)
      .then(() => this.print('info', ['Output copied to clipboard']))
      .catch(() => this.print('error', ['Failed to copy']));
  }

  runLastCommand() {
    if (this.history.length > 0) {
      this.elements.input.value = this.history[this.history.length - 1];
      this.execute();
    }
  }

  autoResizeInput() {
    const input = this.elements.input;
    input.style.height = 'auto';
    input.style.height = Math.min(200, input.scrollHeight) + 'px';
  }

  scrollToBottom() { const { output } = this.elements; output.scrollTop = output.scrollHeight; }
  setStatus(text, color) { const { status } = this.elements; status.textContent = text; status.style.color = color; }
  escapeHtml(text) { return Utils.escapeHtml(String(text)); }
}

const DevConsole = new DevConsoleClass();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => DevConsole.init());
} else {
  DevConsole.init();
}

// ============================================================================
// STATE & CONFIGURATION
// ============================================================================

window.addEventListener('beforeunload', (e) => { e.preventDefault(); e.returnValue = true; });

let tracks = [];
let queue = [];
let currentTrackIndex = -1;

// ===================== REAL "UP NEXT" QUEUE (sketch) =====================
// `queue` above is really your library/playlist. `userQueue` is the actual queue:
// tracks here play BEFORE the normal order, then playback resumes where it left off.
let userQueue = [];
let uqReturnIndex = -1;   // where to resume in `queue` once userQueue runs dry
let uqInternal = false;   // true while next()/crossfade starts a queued track

function uqPeek() { // library index of the next queued track (also accepts album tracks)
  while (userQueue.length) {
    const wanted = userQueue[0];
    let i = queue.findIndex(t => t.uid === wanted.uid);
    if (i !== -1) return i;

    // Album tracks may not currently be present in `queue` (for example after
    // playing an album, which can temporarily make queue album-only). Put the
    // queued track back into the playable queue instead of silently dropping it.
    const libraryTrack = tracks.find(t => t.uid === wanted.uid);
    if (libraryTrack) {
      queue.push(libraryTrack);
      return queue.length - 1;
    }

    userQueue.shift();
  }
  return -1;
}
function uqTake(idx) { // call when queue[idx] is about to start as "next"
  if (userQueue.length && queue[idx] && queue[idx].uid === userQueue[0].uid) {
    if (uqReturnIndex < 0) uqReturnIndex = currentTrackIndex;
    userQueue.shift();
    uqRender();
    return true;
  }
  return false;
}
function addToUserQueue(index, playNext = false) {
  const t = queue[index];
  if (!t) return;
  if (playNext) userQueue.unshift(t); else userQueue.push(t);
  uqRender();
  toast(playNext ? `Playing next: ${t.title || 'Unknown Track'}` : `Added to queue: ${t.title || 'Unknown Track'}`);
}

function addTracksToUserQueue(trackList, playNext = false) {
  const valid = (trackList || []).filter(t => t && t.uid);
  if (!valid.length) return;

  if (playNext) {
    // Preserve the order of an album: the first track should be next.
    userQueue = valid.concat(userQueue);
  } else {
    userQueue.push(...valid);
  }

  uqRender();
  toast(playNext
    ? `Playing next: ${valid.length} album track${valid.length === 1 ? '' : 's'}`
    : `Added ${valid.length} album track${valid.length === 1 ? '' : 's'} to Up Next`);
}

function addAlbumToUserQueue(trackUids, playNext = false) {
  const albumTracks = String(trackUids || '')
    .split(',')
    .map(uid => tracks.find(t => t.uid === uid))
    .filter(Boolean);

  addTracksToUserQueue(albumTracks, playNext);
}

function uqRemove(i) { userQueue.splice(i, 1); uqRender(); }
function uqClear() { userQueue = []; uqRender(); }
function uqPlayAt(i) {
  const t = userQueue[i];
  if (!t) return;

  let idx = queue.findIndex(x => x.uid === t.uid);
  if (idx < 0) {
    const libraryTrack = tracks.find(x => x.uid === t.uid);
    if (!libraryTrack) return;
    queue.push(libraryTrack);
    idx = queue.length - 1;
  }

  userQueue.splice(i, 1);
  if (uqReturnIndex < 0) uqReturnIndex = currentTrackIndex;
  uqInternal = true;
  playTrackAtIndex(0, audio, idx);
  uqRender();
}
function uqToggle() {
  // Desktop: Queue is a third face on the lyrics/EQ card. Narrow screens (card hidden)
  // keep using the floating Up Next panel.
  if (typeof PlayerEmbed !== 'undefined' && PlayerEmbed.isEmbedActive()) {
    PlayerEmbed.toggleQueue();
    return;
  }
  const panel = document.getElementById('uqPanel');
  panel?.classList.toggle('open');
  document.getElementById('uqBtn')?.classList.toggle('panel-open', !!panel?.classList.contains('open'));
}
function uqEnsureUI() {
  // Up Next is part of Youtify's actual HTML/CSS now. JavaScript only wires
  // the existing controls to the queue instead of creating a separate UI.
  return !!document.getElementById('uqPanel') && !!document.getElementById('uqBtn');
}

// ---- reordering (Spotify-style: row menu, no dragging) ----
function uqMove(from, to) {
  if (from === to || from < 0 || to < 0 || from >= userQueue.length || to >= userQueue.length) return;
  const [t] = userQueue.splice(from, 1);
  userQueue.splice(to, 0, t);
  uqRender();
}
function uqCloseMenu() { document.getElementById('uqMenu')?.remove(); }
function uqOpenMenu(e, i) {
  e.stopPropagation();
  e.preventDefault();
  uqCloseMenu();
  if (!userQueue[i]) return;
  const last = userQueue.length - 1;
  const entries = [
    ['Play now', () => uqPlayAt(i), false],
    ['Move to top', () => uqMove(i, 0), i === 0],
    ['Move up', () => uqMove(i, i - 1), i === 0],
    ['Move down', () => uqMove(i, i + 1), i === last],
    ['Move to bottom', () => uqMove(i, last), i === last],
    ['Remove from queue', () => uqRemove(i), false, true],
  ];
  const m = document.createElement('div');
  m.id = 'uqMenu';
  m.className = 'uq-menu';
  m.setAttribute('role', 'menu');
  entries.forEach(([label, fn, disabled, danger]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'menuitem');
    b.textContent = label;
    b.disabled = !!disabled;
    if (danger) b.className = 'uq-menu-danger';
    b.addEventListener('click', ev => { ev.stopPropagation(); uqCloseMenu(); fn(); });
    m.appendChild(b);
  });
  document.body.appendChild(m);
  const mw = m.offsetWidth, mh = m.offsetHeight;
  let x, y;
  if (e.type === 'contextmenu') { x = e.clientX; y = e.clientY; }
  else { const r = e.currentTarget.getBoundingClientRect(); x = r.right - mw; y = r.bottom + 4; }
  x = Math.max(8, Math.min(x, window.innerWidth - mw - 8));
  if (y + mh > window.innerHeight - 8) y = Math.max(8, (e.type === 'contextmenu' ? y : e.currentTarget.getBoundingClientRect().top - 4) - mh);
  m.style.left = x + 'px';
  m.style.top = y + 'px';
}
document.addEventListener('click', e => { if (!e.target.closest('.uq-menu, .uq-item-more')) uqCloseMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') uqCloseMenu(); });
window.addEventListener('resize', uqCloseMenu);
window.addEventListener('scroll', uqCloseMenu, true);

// ---- drag to reorder: pointer-based, so the row itself follows the cursor (no ghost image) ----
let uqDrag = null;
let uqSuppressClick = false;
function uqDragDown(e) {
  if (e.button !== 0 || uqDrag) return;
  const row = e.target.closest && e.target.closest('.uq-item');
  if (!row || !row.parentElement.matches('#uqList, .uq-embed-list')) return;
  if (e.target.closest('.uq-item-more')) return;
  if (e.pointerType === 'touch' && !e.target.closest('.uq-item-grip')) return; // touch: grip only, so the list still scrolls
  const list = row.parentElement;
  const rows = [...list.querySelectorAll('.uq-item')];
  const from = rows.indexOf(row);
  if (from < 0) return;
  uqDrag = { row, list, rows, from, to: from, startY: e.clientY, lastY: e.clientY, scrollStart: list.scrollTop, active: false, raf: 0 };
}
function uqDragMove(e) {
  const d = uqDrag;
  if (!d) return;
  d.lastY = e.clientY;
  if (!d.active) {
    if (Math.abs(e.clientY - d.startY) < 5) return;
    d.active = true;
    uqCloseMenu();
    d.rects = d.rows.map(r => r.getBoundingClientRect());
    d.spacing = d.rows.length > 1 ? d.rects[1].top - d.rects[0].top : d.rects[0].height;
    d.row.classList.add('uq-lifting');
    d.list.classList.add('uq-reordering');
    document.body.classList.add('uq-no-select');
    const tick = () => {
      if (!uqDrag || !uqDrag.active) return;
      const lr = d.list.getBoundingClientRect();
      if (d.lastY < lr.top + 28) d.list.scrollTop -= 8;
      else if (d.lastY > lr.bottom - 28) d.list.scrollTop += 8;
      uqDragUpdate();
      d.raf = requestAnimationFrame(tick);
    };
    d.raf = requestAnimationFrame(tick);
  }
  uqDragUpdate();
}
function uqDragUpdate() {
  const d = uqDrag;
  if (!d || !d.active) return;
  const dy = (d.lastY - d.startY) + (d.list.scrollTop - d.scrollStart);
  d.row.style.transform = `translateY(${dy}px)`;
  const fr = d.rects[d.from];
  const center = fr.top + fr.height / 2 + dy;
  let to = d.from;
  d.rects.forEach((r, i) => {
    const c = r.top + r.height / 2;
    if (i > d.from && center > c) to = Math.max(to, i);
    if (i < d.from && center < c) to = Math.min(to, i);
  });
  d.to = to;
  d.rows.forEach((r, i) => {
    if (i === d.from) return;
    let shift = 0;
    if (d.from < to && i > d.from && i <= to) shift = -d.spacing;
    else if (to < d.from && i >= to && i < d.from) shift = d.spacing;
    r.style.transform = shift ? `translateY(${shift}px)` : '';
  });
}
function uqDragEnd(commit) {
  const d = uqDrag;
  uqDrag = null;
  if (!d || !d.active) return;
  cancelAnimationFrame(d.raf);
  d.rows.forEach(r => { r.style.transform = ''; r.classList.remove('uq-lifting'); });
  d.list.classList.remove('uq-reordering');
  document.body.classList.remove('uq-no-select');
  uqSuppressClick = true;
  setTimeout(() => { uqSuppressClick = false; }, 60);
  if (commit && d.to !== d.from) uqMove(d.from, d.to);
}
document.addEventListener('pointerdown', uqDragDown);
document.addEventListener('pointermove', uqDragMove);
document.addEventListener('pointerup', () => uqDragEnd(true));
document.addEventListener('pointercancel', () => uqDragEnd(false));
document.addEventListener('click', e => {
  if (uqSuppressClick) { e.stopPropagation(); e.preventDefault(); }
}, true);

function uqItemsHTML() {
  if (!userQueue.length) return '<div class="uq-empty">Nothing queued...</div>';
  return userQueue.map((t, i) => `
    <div class="uq-item" onclick="uqPlayAt(${i})" oncontextmenu="uqOpenMenu(event,${i})" ondragstart="return false">
      <div class="uq-item-grip" title="Drag to reorder">&#8942;&#8942;</div>
      <div class="uq-item-number">${i + 1}</div>
      <div class="uq-item-art">
        <img class="uq-item-icon" src="${Utils.escapeHtml(t.albumArt || '')}" alt="" draggable="false" onerror="this.style.visibility='hidden'">
        <span class="uq-item-play">&#9654;</span>
      </div>
      <div class="uq-item-info">
        <div class="uq-t">${Utils.escapeHtml(t.title || 'Unknown Track')}</div>
        <div class="uq-a">${Utils.escapeHtml(t.artist || 'Unknown Artist')}</div>
      </div>
      <button class="uq-item-more" onclick="uqOpenMenu(event,${i})" title="More options" aria-label="More options" aria-haspopup="true">&#8943;</button>
    </div>`).join('');
}
function uqRenderNow() {
  const el = document.getElementById('uqEmbedNow');
  if (!el) return;
  const t = (typeof queue !== 'undefined') ? queue[currentTrackIndex] : null;
  el.innerHTML = t ? `Now playing: <b>${Utils.escapeHtml(t.title || 'Unknown Track')}</b> — ${Utils.escapeHtml(t.artist || 'Unknown Artist')}` : '';
}
function uqRender() {
  lyricsManager?.updateLyricPreloads();
  uqEnsureUI();
  uqCloseMenu();
  const html = uqItemsHTML();
  for (const list of document.querySelectorAll('#uqList, #uqEmbedList, [data-widget="queue"] .uq-embed-list')) list.innerHTML = html;
  const badge = document.getElementById('uqBadge');
  if (badge) {
    badge.textContent = userQueue.length > 99 ? '99+' : userQueue.length;
    badge.classList.toggle('show', userQueue.length > 0);
  }
  ['uqCount', 'uqEmbedCount'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = userQueue.length; });
  uqRenderNow();
  if (document.getElementById('fullLyricsQueuePanel')?.hidden === false) FullLyricsPlayer.renderQueue();
  if (document.getElementById('fullLyricsEndingInfo')) FullLyricsPlayer.syncEndingInfo();
}
document.addEventListener('DOMContentLoaded', () => {
  const t = document.getElementById('playerTitle');
  if (t) new MutationObserver(uqRenderNow).observe(t, { childList: true, characterData: true, subtree: true });
});
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', uqRender); else setTimeout(uqRender, 0);
// =========================================================================
// Counts consecutive playback failures across calls to playTrackAtIndex. Reset to 0 on any
// successful play. If this hits MAX_CONSECUTIVE_PLAY_FAILURES, a systemic problem (e.g. a
// broken IndexedDB connection affecting every track) is likely, so we stop auto-skipping and
// surface a persistent error instead of silently cycling through the entire queue.
let consecutivePlayFailures = 0;
const MAX_CONSECUTIVE_PLAY_FAILURES = 5;
let favoriteTracks = new Set();
let contextTrackIndex = -1;
let isPlaying1 = false;
isPlaying2 = false;
let isShuffle = false;
// Shuffle memory: songs already played (most recent last) so Previous retraces what you actually heard,
// and the songs you backed out of so Next replays them in order before rolling anything new.
// Stored as uids so sorting / removing songs in the queue doesn't break it.
let shuffleBack = [];
let shuffleFwd = [];
let shuffleSkip = false; // true while Previous is navigating (it manages the stacks itself)
function shuffleIndexOf(uid) { return queue.findIndex(t => t.uid === uid); }
function shuffleRecord(newIndex) { // call right before currentTrackIndex changes to newIndex
  if (shuffleSkip) return;
  const prev = queue[currentTrackIndex]?.uid, nu = queue[newIndex]?.uid;
  if (!prev || !nu || prev === nu) return;
  shuffleBack.push(prev);
  if (shuffleBack.length > 300) shuffleBack.shift();
  if (shuffleFwd.length && shuffleFwd[shuffleFwd.length - 1] === nu) shuffleFwd.pop();
  else shuffleFwd.length = 0;
}
function shuffleForwardIndex() { // next song to replay after going back, or -1
  while (shuffleFwd.length) {
    const i = shuffleIndexOf(shuffleFwd[shuffleFwd.length - 1]);
    if (i >= 0) return i;
    shuffleFwd.pop();
  }
  return -1;
}
let repeatMode = 'off';
let currentVolume = 1;
try { const saved = localStorage.getItem('youtifiy_volume'); if (saved !== null && Number.isFinite(Number(saved))) currentVolume = Math.max(0, Math.min(1, Number(saved))); } catch {}
let isMuted = currentVolume === 0;
let previousVolume = currentVolume || 1;
let currentView = 'home';
let downloads = [];
let customThemes = [];
let apiKey = localStorage.getItem('youtifiy_api_key') || '';
let svgfile = localStorage.getItem('youtifiy_file_url') || '';
let playbackSpeed = 1;
let crossfadeDuration = localStorage.getItem('youtifiy_crossfade') || '0';
let isCrossfading = false;
// Handle for the crossfade's volume-fade setInterval (see PlayerController.startCrossfade).
// Any code path that changes the current track outside of the crossfade completing on its
// own (manual next/previous, clicking a queue item, etc.) must cancel this via
// PlayerController.cancelCrossfade() or the fade keeps running in the background and can
// swap audio/audio2 and overwrite currentTrackIndex several seconds later, out of sync with
// whatever the user actually navigated to.
let crossfadeTickHandle = null;
let audioContext = null;
// EQ/gain graph. createMediaElementSource() permanently binds to one specific physical
// <audio> DOM element — it cannot be redirected later. But crossfade only swaps which
// *physical* element the `audio`/`audio2` variables point to (see startCrossfade) — it
// never touches the DOM elements themselves. A single EQ chain built once against
// whichever element was `audio` at init time would silently stop affecting playback after
// the first crossfade, since the audible element and the EQ'd element would diverge.
// Fix: build one EQ chain per physical element (keyed by the element itself, which never
// changes) so both elements are always correctly wired, and always adjust whichever
// chain belongs to the currently-active `audio` element.
let eqChains = new WeakMap(); // audio element -> { gainNode, bassNode, midNode, trebleNode }
let gainNode = null;
let bassNode = null;
let midNode = null;
let trebleNode = null;
// Current EQ/gain settings, independent of any specific chain/element. Used to seed a
// newly-built chain (e.g. audio2's, built lazily on first crossfade) with whatever the
// user already has dialed in, instead of the new chain silently starting flat/unequalized.
let eqSettings = { bass: 0, mid: 0, treble: 0, gain: 1 };
let waveformData = new Map();
let lyricsManager = null;
let albumArtBackground = false; // Deprecated in the dev layout.
let performanceModeEnabled = localStorage.getItem('youtify_performance_mode') === 'on';
let sidebarBottom = false; // Deprecated in the dev layout.

let playStats = { totalPlays: 0, totalTime: 0, trackStats: {} };
let playHistory = [];

let audio  = document.getElementById('audioPlayer');
let audio2 = document.getElementById('audioPlayer2');
const aab_button = document.getElementById('aab');
const performanceModeButton = document.getElementById('performanceModeBtn');
const sidebarPosButton = document.getElementById('sidebarPosBtn');             

// ============================================================================
// YOUTUBE API
// ============================================================================

class YouTubeAPI {
  constructor(keys, hosts) {
    this.keys = [].concat(keys || []).filter(Boolean);   // string or array
    this.hosts = hosts || [
      'https://foryoutify.vercel.app',
    ];
    this.keyIdx = 0;
    this.hostIdx = 0;
    this.cooldowns = new Map();   // host -> timestamp it's benched until
  }

  get key() { return this.keys[0] || ''; }
  set key(value) { this.keys = [].concat(value || []).filter(Boolean); this.keyIdx = 0; }

  // ---------- round robin helpers ----------
  nextHost() {
    for (let i = 0; i < this.hosts.length; i++) {
      const h = this.hosts[this.hostIdx++ % this.hosts.length];
      if ((this.cooldowns.get(h) || 0) < Date.now()) return h;
    }
    // everything is benched, just keep rotating
    return this.hosts[this.hostIdx++ % this.hosts.length];
  }

  benchHost(host, ms = 60000) {
    this.cooldowns.set(host, Date.now() + ms);
  }

  parseID(input) {
    const value = String(input || '').trim();
    if (/^[\w-]{11}$/.test(value)) return value;
    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
      const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
      let id = '';
      if (host === 'youtu.be') id = url.pathname.split('/')[1];
      else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
        id = url.searchParams.get('v') || (/^\/(shorts|embed|live|v)\//.test(url.pathname) ? url.pathname.split('/')[2] : '');
      }
      return /^[\w-]{11}$/.test(id || '') ? id : '';
    } catch { return ''; }
  }

  // ---------- search (rotates keys, skips rate-limited ones) ----------
  async search(query, signal) {
    if (!this.keys.length) throw new Error('API key not set');
    let lastErr;
    for (let i = 0; i < this.keys.length; i++) {
      const key = this.keys[this.keyIdx++ % this.keys.length];
      try {
        const res = await fetch('https://youtube-v2.p.rapidapi.com/search/?query=' + encodeURIComponent(query), {
          method: 'GET',
          signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(15000)]) : AbortSignal.timeout(15000),
          headers: { 'x-rapidapi-key': key, 'x-rapidapi-host': 'youtube-v2.p.rapidapi.com' }
        });
        if (res.status === 429 || res.status === 403) {   // quota / rate limit -> next key
          lastErr = new Error('Key limited (' + res.status + ')');
          continue;
        }
        if (!res.ok) throw new Error('Search failed (HTTP ' + res.status + ')');
        return await res.json();
      } catch (e) {
        if (signal?.aborted) throw e;
        lastErr = e;
      }
    }
    throw lastErr || new Error('All keys failed');
  }

  async getJSON(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  // ---------- backend call pinned to one host ----------
  async api(host, path, options = {}) {
    const res = await fetch(`${host}${path}`, options);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const e = new Error(err.detail || `${path} failed (${res.status})`);
      e.retryable = res.status >= 500 || res.status === 429;
      throw e;
    }
    return res;
  }

  // ---------- download (tries the next host if one dies) ----------
  async download(track) {
    track.status = 'Fetching...';
    renderDownloads();

    let lastErr;
    for (let i = 0; i < this.hosts.length; i++) {
      const host = this.nextHost();
      try {
        await this._downloadFrom(host, track);
        return;
      } catch (e) {
        lastErr = e;
        console.error(`[${host}]`, e);
        const retryable = e.retryable || e instanceof TypeError;   // TypeError = network failure
        if (!retryable) break;                                     // bad video etc, no point retrying
        this.benchHost(host);
        track.progress = 0;
        track.status = 'Retrying...';
        renderDownloads();
      }
    }

    console.error(lastErr);
    track.status = 'Error';
    renderDownloads();
  }

  async _downloadFrom(host, track) {
    const url = `https://www.youtube.com/watch?v=${track.id}`;

    // analyze (first request can take ~1 min if Render was asleep)
    const info = await (await this.api(host, '/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    })).json();

    if (info.title && (!track.title || track.title.startsWith('YT: '))) track.title = info.title;
    if (!track.albumArt) {
      track.albumArt = info.thumbnailUrl || `https://i.ytimg.com/vi/${track.id}/hqdefault.jpg`;
    }

    const mp3 = (info.formats || []).find(f => f.ext === 'mp3');
    if (!mp3) throw new Error('No mp3 format');   // not retryable

    track.status = 'Downloading...';
    track.progress = 0;
    renderDownloads();

    const res = await this.api(host, '/api/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, formatId: mp3.formatId, title: track.title || info.title || '' })
    });

    const total = +res.headers.get('Content-Length') || 0;
    const reader = res.body.getReader();
    const chunks = [];
    let got = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      got += value.length;
      if (total) {
        track.progress = Math.round((got / total) * 1000); // 0-1000, renderDownloads does /10
        renderDownloads();
      }
    }

    const blobUrl = URL.createObjectURL(new Blob(chunks, { type: 'audio/mpeg' }));
    track.url = blobUrl;
    track.src = blobUrl;
    track.type = 'youtube';
    track.status = 'Ready';
    renderDownloads();
  }
}

// one key or many, one host or many:
const youtubeAPI = new YouTubeAPI(apiKey);

// ============================================================================
// STREAMING AUDIO MANAGER
// ============================================================================

class StreamingAudioManager {
  constructor() {
    this.currentSource = null;
    this.db = null;
    this.currentTrackId = null;
    this.activeURLs = new Set();
    this.folderSources = new WeakMap();
    this.isInitialized = false;
    this.initPromise = null;
    this.dbReady = false;
  }

  async init(dbInstance) {
    if (this.initPromise) return this.initPromise;
    this.initPromise = this._doInit(dbInstance);
    return this.initPromise;
  }

  async _doInit(dbInstance) {
    try {
      this.db = dbInstance;
      if (!this.db) await this.reopenDatabase();
      await this.testConnection();
      this.isInitialized = true;
      this.dbReady = true;
      console.log('✅ StreamingAudioManager initialized');
    } catch (error) {
      console.error('❌ StreamingAudioManager init failed:', error);
      this.dbReady = false;
      throw error;
    }
  }

  async testConnection() {
    return new Promise((resolve, reject) => {
      if (window.indexedDBManager?.db()) this.db = window.indexedDBManager.db();
      if (!this.db) { reject(new Error('Database not available')); return; }
      try {
        const tx = this.db.transaction(['tracks'], 'readonly');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.objectStore('tracks').getAllKeys(1);
      } catch (err) { reject(err); }
    });
  }

  async reopenDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('YoutifiyMusicDB', 3);
      request.onerror = () => reject(request.error);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('tracks')) {
          const store = db.createObjectStore('tracks', { keyPath: 'id', autoIncrement: true });
          store.createIndex('uid', 'uid', { unique: true });
          store.createIndex('title', 'title', { unique: false });
          store.createIndex('dateAdded', 'dateAdded', { unique: false });
        }
      };
      request.onsuccess = () => {
        this.db = request.result;
        this.db.onclose = () => { this.dbReady = false; this.isInitialized = false; this.initPromise = null; console.warn('Database connection closed unexpectedly'); };
        this.db.onversionchange = () => { this.db.close(); this.dbReady = false; this.isInitialized = false; this.initPromise = null; };
        resolve(this.db);
      };
    });
  }

  async ensureConnection() {
    if (!this.dbReady || !this.db) {
      this.initPromise = null;
      await this.reopenDatabase();
      this.dbReady = true;
      return;
    }
    try {
      await this.testConnection();
    } catch {
      console.log('🔄 Refreshing stale database connection...');
      this.initPromise = null;
      await this.reopenDatabase();
      this.dbReady = true;
    }
  }

  async createStreamingURL(trackId, _retryCount = 0) {
    try {
      await this.ensureConnection();
      this.cleanup();
      const track = await this.getTrackFromDB(trackId);
      if (!track?.audioData) throw new Error('Track not found in database');
      this.currentTrackId = trackId;
      const blob = new Blob([track.audioData], { type: track.mimeType || 'audio/mpeg' });
      const url = URL.createObjectURL(blob);
      this.activeURLs.add(url);
      this.currentSource = url;
      console.log(`✅ Created streaming URL for track ${trackId}`);
      return url;
    } catch (error) {
      console.error('Error creating streaming URL:', error);
      if (error.name === 'InvalidStateError' && error.message.includes('database connection is closing')) {
        if (_retryCount >= 5) {
          // Was previously an unbounded recursive retry with no cap - if the
          // DB connection stayed broken this would spin forever every 100ms
          // with no user-facing error. Give up after a few tries instead.
          console.error('❌ Giving up on streaming URL after repeated database connection errors');
          throw error;
        }
        console.log(`🔄 Retrying after connection error... (attempt ${_retryCount + 1})`);
        this.dbReady = false;
        this.initPromise = null;
        await new Promise(r => setTimeout(r, 100));
        return this.createStreamingURL(trackId, _retryCount + 1);
      }
      throw error;
    }
  }

  async getTrackFromDB(trackId) {
    await this.ensureConnection();
    return new Promise((resolve, reject) => {
      try {
        const tx = this.db.transaction(['tracks'], 'readonly');
        const req = tx.objectStore('tracks').get(trackId);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (err) { reject(err); }
    });
  }

  cleanup() {
    if (this.currentSource) {
      URL.revokeObjectURL(this.currentSource);
      this.activeURLs.delete(this.currentSource);
      this.currentSource = null;
      this.currentTrackId = null;
    }
  }

  cleanupAll() {
    this.activeURLs.forEach(url => URL.revokeObjectURL(url));
    this.activeURLs.clear();
    this.currentSource = null;
    this.currentTrackId = null;
  }

  async prepareTrackForPlayback(track) {
    if (track.type === 'folder' && track.fileHandle) {
      const file = await track.fileHandle.getFile();
      return URL.createObjectURL(file);
    }
    if (track.type === 'import' && track.file) {
      return URL.createObjectURL(track.file);
    }
    if (track.type === 'local' && track.idbId) return await this.createStreamingURL(track.idbId);
    return track.src;
  }

  setPlaybackSource(element, track, url) {
    element.src = url;
    if (track.type === 'folder' && track.fileHandle) {
      this.folderSources.set(element, { handle: track.fileHandle, url });
    } else {
      this.folderSources.delete(element);
    }
  }

  async refreshFolderPlayback(track) {
    // Saving invalidates File snapshots behind existing object URLs.
    let file;
    for (const element of [audio, audio2]) {
      const source = this.folderSources.get(element);
      if (source?.handle !== track.fileHandle || source.url !== element.src) continue;
      file ??= await track.fileHandle.getFile();
      if (element.src !== source.url) continue;

      const position = element.currentTime;
      const rate = element.playbackRate;
      const wasPlaying = !element.paused;
      this.setPlaybackSource(element, track, URL.createObjectURL(file));
      element.currentTime = position;
      element.playbackRate = rate;
      URL.revokeObjectURL(source.url);
      if (wasPlaying) {
        void element.play().catch(error => {
          if (error.name !== 'AbortError') console.warn('Could not resume edited track:', error);
        });
      }
    }
  }
}

const streamingManager = new StreamingAudioManager();

// ============================================================================
// STORAGE INFO
// ============================================================================

function setStorageInfo() {
  const el = document.getElementById('StorageInfo');
  if (!navigator.storage?.estimate) return;
  navigator.storage.estimate().then(({ usage, quota }) => {
    if (el) el.innerHTML = `${Utils.formatBytes(usage)} / ${Utils.formatBytes(quota)}`;
  });
}

function getStorage() {
  if (!navigator.storage?.estimate) return;
  navigator.storage.estimate().then(({ usage, quota, usageDetails }) => {
    console.log(`Used storage: ${Utils.formatBytes(usage)}`);
    console.log(`Estimated quota: ${Utils.formatBytes(quota)}`);
    if (usageDetails?.indexedDB) {
      console.log(`IndexedDB usage: ${Utils.formatBytes(usageDetails.indexedDB)}`);
    }
  });
}

// ============================================================================
// AUDIO ENGINE — context, EQ, effects, playback speed, crossfade
// ============================================================================

class AudioEngine {
  // Builds (or returns the existing) EQ chain for a specific physical <audio> element.
  // Each physical element gets its own MediaElementAudioSourceNode + filter chain, since
  // a source node can never be re-pointed at a different element once created.
  static buildChainFor(el) {
    if (eqChains.has(el)) return eqChains.get(el);
    const source = audioContext.createMediaElementSource(el);
    const chain = {
      gainNode: audioContext.createGain(),
      fadeNode: audioContext.createGain(),
      bassNode: audioContext.createBiquadFilter(),
      midNode: audioContext.createBiquadFilter(),
      trebleNode: audioContext.createBiquadFilter(),
    };
    chain.bassNode.type = 'lowshelf';    chain.bassNode.frequency.value = 250;
    chain.midNode.type  = 'peaking';     chain.midNode.frequency.value  = 1000; chain.midNode.Q.value = 1;
    chain.trebleNode.type = 'highshelf'; chain.trebleNode.frequency.value = 4000;

    // Seed with whatever EQ/gain the user already has set, so a chain built lazily
    // (e.g. audio2's, built on first crossfade) doesn't silently start flat/unequalized
    // while the other element's chain is already adjusted.
    chain.bassNode.gain.value = eqSettings.bass;
    chain.midNode.gain.value = eqSettings.mid;
    chain.trebleNode.gain.value = eqSettings.treble;
    chain.gainNode.gain.value = eqSettings.gain;

    source.connect(chain.bassNode);
    chain.bassNode.connect(chain.midNode);
    chain.midNode.connect(chain.trebleNode);
    chain.trebleNode.connect(chain.gainNode);
    chain.fadeNode.gain.value = 1;
    chain.gainNode.connect(chain.fadeNode);
    chain.fadeNode.connect(audioContext.destination);

    eqChains.set(el, chain);
    return chain;
  }

  // Points the module-level gainNode/bassNode/midNode/trebleNode at whichever physical
  // element is currently the active `audio`, building its chain first if needed. Must be
  // called after every crossfade swap (see rebindAudioListeners) so EQ/gain controls keep
  // affecting whatever is actually audible, instead of a chain wired to the wrong element.
  static syncActiveChain() {
    if (!audioContext) return;
    const chain = AudioEngine.buildChainFor(audio);
    gainNode = chain.gainNode;
    bassNode = chain.bassNode;
    midNode = chain.midNode;
    trebleNode = chain.trebleNode;
  }

  static init() {
    if (audioContext) return;
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      AudioEngine.buildChainFor(audio);
      AudioEngine.buildChainFor(audio2);
      AudioEngine.syncActiveChain();

      console.log('✅ Audio context initialized');
    } catch (e) { console.error('❌ Failed to init audio context:', e); }
  }

  static updateEQ(type, value) {
    if (!audioContext) AudioEngine.init();
    value = parseFloat(value);
    if (type in eqSettings) eqSettings[type] = value;
    // Apply to every chain that currently exists (not just the active one), so an
    // adjustment made mid-crossfade — when both audio and audio2 chains are live and
    // audible simultaneously — takes effect on both instead of only the "active" one.
    [audio, audio2].forEach(el => {
      const chain = eqChains.get(el);
      if (!chain) return;
      const nodes = { bass: chain.bassNode, mid: chain.midNode, treble: chain.trebleNode };
      if (nodes[type]) nodes[type].gain.value = value;
    });
    const ids = { bass: 'bassValue', mid: 'midValue', treble: 'trebleValue' };
    const el = document.getElementById(ids[type]);
    if (el) el.textContent = value > 0 ? `+${value}` : value;
    syncLayoutEQ(type, value);
  }

  static updateGain(value) {
    if (!audioContext) AudioEngine.init();
    eqSettings.gain = value / 100;
    [audio, audio2].forEach(el => {
      const chain = eqChains.get(el);
      if (chain) chain.gainNode.gain.value = value / 100;
    });
    const el = document.getElementById('gainValue');
    if (el) el.textContent = value + '%';
    syncLayoutEQ('gain', Number(value));
  }

  static setPlaybackSpeed(speed) {
    playbackSpeed = speed;
    syncLayoutEQ('speed', Number(speed));
    audio.playbackRate = speed;
    audio.preservesPitch = false;
    audio2.playbackRate = speed;
    audio2.preservesPitch = false;
    document.querySelectorAll('.speed-btn').forEach(btn => {
      btn.classList.toggle('active', btn.textContent === speed + 'x');
    });
  }

  static updateCrossfade(value) {
    crossfadeDuration = parseInt(value);
    syncLayoutEQ('crossfade', crossfadeDuration);
    const el = document.getElementById('crossfadeValue');
    if (el) el.textContent = value
    localStorage.setItem('youtifiy_crossfade', value);
  }

  static toggleEffects() {
    const panel = document.getElementById('effectsPanel');
    const isOpen = panel.classList.contains('open');
    panel.classList.toggle('open', !isOpen);
    document.body.classList.toggle('effects-open', !isOpen);
    if (!isOpen && !audioContext) AudioEngine.init();
  }

  static async generateWaveform(track) {
    if (waveformData.has(track.uid) || !track.src || !audioContext) return;
    try {
      const buffer = await fetch(track.src).then(r => r.arrayBuffer());
      const audioBuffer = await audioContext.decodeAudioData(buffer);
      const rawData = audioBuffer.getChannelData(0);
      const samples = 100;
      const blockSize = Math.floor(rawData.length / samples);
      const filtered = Array.from({ length: samples }, (_, i) => {
        let sum = 0;
        for (let j = 0; j < blockSize; j++) sum += Math.abs(rawData[i * blockSize + j]);
        return sum / blockSize;
      });
      const max = Math.max(...filtered);
      waveformData.set(track.uid, filtered.map(n => n / max));
    } catch (e) { console.error('Waveform error:', e); }
  }
}

// Legacy global wrappers for HTML inline handlers
const initAudioContext  = () => AudioEngine.init();
const updateEQ          = (...args) => AudioEngine.updateEQ(...args);
const updateGain        = (...args) => AudioEngine.updateGain(...args);
const setPlaybackSpeed  = (...args) => AudioEngine.setPlaybackSpeed(...args);
const updateCrossfade   = (...args) => AudioEngine.updateCrossfade(...args);
const toggleEffects     = () => AudioEngine.toggleEffects();

// The audio elements are routed through Web Audio for EQ. Some browsers may suspend
// the AudioContext when the page loses focus, so explicitly resume it when returning
// from a background tab/window. Crossfade itself is scheduled on the audio thread,
// so background-tab timer throttling does not affect the audible fade.
async function resumeAudioContextIfNeeded() {
  if (!audioContext || audioContext.state === 'running') return;
  try { await audioContext.resume(); } catch (e) { console.warn('AudioContext resume failed:', e); }
}
document.addEventListener('visibilitychange', resumeAudioContextIfNeeded);
window.addEventListener('focus', resumeAudioContextIfNeeded);
window.addEventListener('pageshow', resumeAudioContextIfNeeded);

// ============================================================================
// THEME MANAGER
// ============================================================================

class ThemeManager {
  static THEME_CSS_VARS = ['--bg-primary','--bg-secondary','--bg-tertiary','--bg-hover',
    '--text-primary','--text-secondary','--accent','--accent-secondary','--accent-hover','--border','--player-bg','--card-bg', '--shadow-glow'];

  // AAB (Album Art Background) sets these inline via setProperty() in applyAlbumColors().
  // Every place that clears AAB overrides must remove this exact same list, or a bug like
  // the stuck-text-color issue (fixed previously) can come back. If applyAlbumColors() ever
  // gains a new setProperty() call, add the matching property here — this is the only list.
  static AAB_INLINE_PROPS = ['--accent','--accent-hover','--accent-secondary','--shadow-glow',
    '--glass-tint','--bg-primary','--bg-secondary','--bg-tertiary','--bg-hover','--text-primary', '--bg-primary','--bg-secondary','--bg-tertiary','--bg-hover',
    '--text-primary','--text-secondary','--accent','--accent-secondary','--accent-hover','--border','--player-bg','--card-bg', '--shadow-glow'];

  static clearAABInlineOverrides() {
    ThemeManager.AAB_INLINE_PROPS.forEach(p => document.documentElement.style.removeProperty(p));
  }

  static usesLayoutTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme;
    return document.body.classList.contains('big-lyrics-layout') &&
      ((theme && theme !== 'default') || root.classList.contains('christmas') || !!document.getElementById('_te_wrap'));
  }

  static resetToDefault(showBlobs = true) {
    ThemeManager.clearAABInlineOverrides();
    const playerImg = document.getElementById('playerImg');
    if (playerImg) { playerImg.style.boxShadow = ''; playerImg.style.border = ''; }
    const progressFill = document.getElementById('progressFill');
    if (progressFill) progressFill.style.background = '';
    const playBtn = document.getElementById('playPauseBtn');
    if (playBtn) playBtn.style.boxShadow = '';
    const defaultColors = ['#c2185b','#7b1fa2','#4a148c','#880e4f','#6a1b9a','#ad1457'];
    ['blob1','blob2','blob3','blob4','blob5','blob6'].forEach((id, i) => {
      const el = document.getElementById(id);
      el.style.background = defaultColors[i];
      el.classList.toggle('visible', showBlobs); // ← changed
    });
    document.body.classList.remove('art-active');
    const bgDiv = document.body.querySelector('[data-bg]');
    if (bgDiv) bgDiv.remove();
    document.body.style.background = '';
  }

  static applyAlbumColors(track) {
    if (ThemeManager.usesLayoutTheme()) return;
    if (!albumArtBackground || !track.albumArt) {
      ThemeManager.resetToDefault(albumArtBackground);
      return;
    }
    const tempImg = new Image();
    tempImg.onload = function () {
      if (!albumArtBackground || ThemeManager.usesLayoutTheme()) return;
      const SIZE = 80; // upsized from the old 50px sample so quantization has more data to work with
      const canvas = document.createElement('canvas');
      canvas.width = SIZE; canvas.height = SIZE;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(tempImg, 0, 0, SIZE, SIZE);
      const pixels = ctx.getImageData(0, 0, SIZE, SIZE).data;

      // --- Dominant color extraction ---
      // Quantizes every pixel into a fine RGB bucket, tallies bucket population, then
      // greedily merges buckets within a perceptual distance of each other (largest-first)
      // so a real dominant tone consolidates even when photographic grain/gradient noise
      // scatters its exact pixel values across many nearby buckets. Filters out
      // near-black/near-white/transparent noise before bucketing.
      function colorDist(a, b) {
        const dr = a.r-b.r, dg = a.g-b.g, db = a.b-b.b;
        return Math.sqrt(dr*dr + dg*dg + db*db);
      }
      function extractDominantColors(maxColors) {
        const BUCKET = 16;
        const buckets = new Map();
        for (let i = 0; i < pixels.length; i += 4) {
          const r = pixels[i], g = pixels[i+1], b = pixels[i+2], a = pixels[i+3];
          if (a < 125) continue;
          const bright = (r + g + b) / 3;
          if (bright < 5 || bright > 230) continue;

          const qr = Math.round(r / BUCKET) * BUCKET;
          const qg = Math.round(g / BUCKET) * BUCKET;
          const qb = Math.round(b / BUCKET) * BUCKET;
          const key = qr + ',' + qg + ',' + qb;

          let entry = buckets.get(key);
          if (!entry) { entry = { r: 0, g: 0, b: 0, count: 0 }; buckets.set(key, entry); }
          entry.r += r; entry.g += g; entry.b += b; entry.count++;
        }

        let clusters = Array.from(buckets.values())
          .map(e => ({ r: Math.round(e.r / e.count), g: Math.round(e.g / e.count), b: Math.round(e.b / e.count), count: e.count }))
          .sort((a, b) => b.count - a.count);

        const DIST_THRESHOLD = 40;
        const merged = [];
        for (const c of clusters) {
          let best = null, bestDist = Infinity;
          for (const m of merged) {
            const d = colorDist(m, c);
            if (d < DIST_THRESHOLD && d < bestDist) { best = m; bestDist = d; }
          }
          if (best) {
            const total = best.count + c.count;
            best.r = Math.round((best.r * best.count + c.r * c.count) / total);
            best.g = Math.round((best.g * best.count + c.g * c.count) / total);
            best.b = Math.round((best.b * best.count + c.b * c.count) / total);
            best.count = total;
          } else {
            merged.push(Object.assign({}, c));
          }
          merged.sort((a, b) => b.count - a.count); // keep greedy "merge into largest nearby" correct
        }
        return merged.slice(0, maxColors);
      }

      function luminance01(r, g, b) { return (r + g + b) / 3 / 255; }
      function saturationOf(r, g, b) {
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        return max === 0 ? 0 : (max - min) / max;
      }
      // Picks the seed color for the background specifically. A small flat, saturated
      // splash of color (e.g. a red graphic) can end up as a single big bucket while a
      // genuinely dominant dark/muted region gets fragmented by grain/gradient noise into
      // several smaller buckets that individually rank below the splash. This groups all
      // dark, low-saturation clusters together and compares their combined weight against
      // the single largest cluster, so the background reflects what the image actually
      // reads as (e.g. "mostly dark") instead of getting hijacked by a minor color accent.
      function pickBackgroundSeed(clusters, totalPixelCount) {
        let darkNeutralWeight = 0, sumR = 0, sumG = 0, sumB = 0;
        for (const c of clusters) {
          const l = luminance01(c.r, c.g, c.b), s = saturationOf(c.r, c.g, c.b);
          if (l < 0.42 && s < 0.55) {
            darkNeutralWeight += c.count;
            sumR += c.r * c.count; sumG += c.g * c.count; sumB += c.b * c.count;
          }
        }
        const topOverall = clusters[0];
        if (darkNeutralWeight > totalPixelCount * 0.35 && darkNeutralWeight >= topOverall.count) {
          return { r: Math.round(sumR / darkNeutralWeight), g: Math.round(sumG / darkNeutralWeight), b: Math.round(sumB / darkNeutralWeight) };
        }
        return topOverall;
      }

      function luminance(r, g, b) {
        const lin = [r, g, b].map(c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
        return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
      }
      function contrastRatio(l1, l2) {
        const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
        return (hi + 0.05) / (lo + 0.05);
      }
      // Picks readable near-white or near-black text against a given background,
      // so AAB text never lands back in the "text color unreadable" state.
      function readableTextFor(r, g, b) {
        const bgL = luminance(r, g, b);
        const whiteL = luminance(245, 245, 250), darkL = luminance(15, 15, 20);
        return contrastRatio(bgL, whiteL) >= contrastRatio(bgL, darkL) ? [245, 245, 250] : [15, 15, 20];
      }
      function scale(c, f) { return Math.max(0, Math.min(255, Math.floor(c * f))); }

      let dominant = extractDominantColors(6);
      if (dominant.length === 0) dominant = [{ r: 60, g: 60, b: 70, count: 1 }];
      // Pad out to 6 entries (for the 6 background blobs) by repeating/darkening
      // existing dominant colors if the artwork didn't yield enough distinct ones.
      while (dominant.length < 6) {
        const src = dominant[dominant.length % Math.max(1, dominant.length)] || { r: 60, g: 60, b: 70 };
        dominant.push({ r: scale(src.r, 0.75), g: scale(src.g, 0.75), b: scale(src.b, 0.75) });
      }

      const blobColors = dominant.slice(0, 6).map(c => [c.r, c.g, c.b]);
      const [r1, g1, b1] = blobColors[0];
      const [r2, g2, b2] = blobColors[1];
      const [r3, g3, b3] = blobColors[2];
      const [r4, g4, b4] = blobColors[3];

      // Background: use the dedicated background-seed pick (see pickBackgroundSeed above),
      // darkened, so text stays readable regardless of how bright/saturated the seed is.
      const bgSeed = pickBackgroundSeed(dominant, (SIZE * SIZE));
      const dR = scale(bgSeed.r, 0.35), dG = scale(bgSeed.g, 0.35), dB = scale(bgSeed.b, 0.35);

      // Accent: the single most dominant color (not the background seed — the accent should
      // still reflect the most eye-catching color even if it lost the background vote),
      // boosted toward full saturation/brightness so it reads clearly as an accent.
      const top = dominant[0];
      const accentR = scale(top.r, 1.25), accentG = scale(top.g, 1.25), accentB = scale(top.b, 1.25);

      const [tR, tG, tB] = readableTextFor(dR, dG, dB);

      document.documentElement.style.setProperty('--accent', `rgb(${accentR},${accentG},${accentB})`);
      document.documentElement.style.setProperty('--accent-hover', `rgb(${Math.min(255,r1+40)},${Math.min(255,g1+40)},${Math.min(255,b1+40)})`);
      document.documentElement.style.setProperty('--bg-primary', `rgb(${dR},${dG},${dB})`);
      document.documentElement.style.setProperty('--text-primary', `rgb(${tR},${tG},${tB})`);
      document.documentElement.style.setProperty('--bg-secondary', `rgb(${r3},${g3},${b3})`);
      document.documentElement.style.setProperty('--bg-tertiary', `rgb(${r4},${g4},${b4})`);
      document.documentElement.style.setProperty('--bg-hover', `rgb(${Math.min(255,r2+40)},${Math.min(255,g2+40)},${Math.min(255,b2+40)})`);
      document.documentElement.style.setProperty('--accent-secondary', `rgb(${r3},${g3},${b3})`);
      document.documentElement.style.setProperty('--shadow-glow', `${accentR},${accentG},${accentB}`);
      document.documentElement.style.setProperty('--glass-tint', `rgb(${accentR},${accentG},${accentB})`);

      const playerImg = document.getElementById('playerImg');
      if (playerImg) {
        playerImg.style.boxShadow = `0 0 22px 6px rgba(${r1},${g1},${b1},0.65), 0 4px 16px rgba(0,0,0,0.3)`;
        playerImg.style.border = `1px solid rgba(${r1},${g1},${b1},0.5)`;
      }
      const progressFill = document.getElementById('progressFill');
      if (progressFill) progressFill.style.background = `linear-gradient(90deg, rgb(${r1},${g1},${b1}), rgb(${r3},${g3},${b3}))`;
      const playBtn = document.getElementById('playPauseBtn');
      if (playBtn) playBtn.style.boxShadow = `0 4px 20px rgba(${r1},${g1},${b1},0.5)`;

      ['blob1','blob2','blob3','blob4','blob5','blob6'].forEach(id => document.getElementById(id).classList.remove('visible'));
      setTimeout(() => {
        ['blob1','blob2','blob3','blob4','blob5','blob6'].forEach((id, i) => {
          const [r,g,b] = blobColors[i];
          const el = document.getElementById(id);
          el.style.background = `rgb(${r},${g},${b})`;
          el.classList.add('visible');
        });
      }, (crossfadeDuration || 1000));
    };
    tempImg.src = track.albumArt;
  }

  static hideBlobs() {
    ['blob1','blob2','blob3','blob4','blob5','blob6'].forEach(id => {
      document.getElementById(id)?.classList.remove('visible');
    });
  }

  /* Themes are user-editable, so we can't hard-code the text colour that sits on
     top of --accent. The "dark" theme's accent is rgb(17,17,17), which made dark
     ink on accent surfaces (your own chat bubbles) unreadable. Work it out from
     the actual luminance instead. */
  static applyAccentInk() {
    try {
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;opacity:0;pointer-events:none';
      document.body.appendChild(probe);
      const read = (v) => { probe.style.color = 'rgb(0,0,0)'; probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
      const a = read('--accent'), b = read('--accent-secondary');
      const bgCol = read('--bg-primary');      // must happen before the probe is detached
      probe.remove();
      const lum = (c) => {
        const m = String(c).match(/[\d.]+/g);
        if (!m || m.length < 3) return 1;
        const f = (x) => { x = Number(x) / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
        return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]);
      };
      const contrast = (x, y) => (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      const DARK = 0.0045, LIGHT = 0.93;
      const L1 = lum(a), L2 = lum(b);

      const root = document.documentElement;
      const bestFor = (stops) => {
        const worst = (ink) => Math.min(...stops.map((L) => contrast(L, ink)));
        const d = worst(DARK), l = worst(LIGHT);
        return { ink: d >= l ? '#0a0a0f' : '#f5f5fa', score: Math.max(d, l) };
      };

      /* Some accent pairs simply can't carry one readable text colour across the
         whole gradient — the "dark" theme runs near-black to light grey, and
         plenty of custom combinations land in the same trap. Judge it by the
         contrast we can actually achieve, not by how far apart the two colours
         are, then fall back to a flat accent when the gradient can't be saved. */
      const withGradient = bestFor([L1, L2]);
      const flat = bestFor([L1]);
      const useFlat = withGradient.score < 4.0 && flat.score > withGradient.score;

      if (useFlat) root.style.setProperty('--accent-grad-2', 'var(--accent)');
      else root.style.removeProperty('--accent-grad-2');
      root.style.setProperty('--accent-ink', (useFlat ? flat : withGradient).ink);

      /* Accent drawn ON the page background rather than behind text. The dark
         theme's accent is rgb(17,17,17), which is invisible on a near-black
         panel — fall back to the normal text colour when it can't be seen. */
      const background = lum(bgCol);
      const usable = contrast(L1, background) >= 2.2;
      root.style.setProperty('--accent-on-bg', usable ? 'var(--accent)' : 'var(--text-primary)');
      root.dataset.themeTone = background > .34 ? 'light' : 'dark';
    } catch (e) {}
  }

  static selectSwatch(theme) {
    document.querySelectorAll('#themeGrid .color-swatch').forEach(swatch => {
      const selected = swatch.dataset.theme === theme;
      swatch.classList.toggle('active', selected);
      swatch.setAttribute('aria-pressed', String(selected));
    });
  }

  static change(theme) {
    document.getElementById('ctb').innerText = "Create Theme";
    ThemeManager.clearAABInlineOverrides();
    ThemeManager.hideBlobs();
    document.documentElement.setAttribute('data-theme', theme === 'default' ? '' : theme);
    ThemeManager.selectSwatch(theme);
    localStorage.setItem('theme', theme);
    ThemeManager.applyAccentInk();
    toast(`Theme changed to ${theme}`);
  }

  static addToGrid(theme) {
    const themeGrid = document.getElementById('themeGrid');
    if (!themeGrid) return;
    let swatch = Array.from(themeGrid.children).find(button => button.dataset.theme === theme.name);
    if (!swatch) {
      swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'color-swatch';
      swatch.dataset.theme = theme.name;
      const preview = document.createElement('span');
      preview.className = 'settings-swatch-preview';
      preview.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.className = 'settings-swatch-label';
      label.textContent = theme.name;
      const check = document.createElement('span');
      check.className = 'settings-swatch-check';
      check.textContent = '✓';
      check.setAttribute('aria-hidden', 'true');
      swatch.append(preview, label, check);
      swatch.setAttribute('aria-pressed', 'false');
      themeGrid.appendChild(swatch);
    }
    swatch.style.setProperty('--swatch-base', theme.theme[0]);
    swatch.style.setProperty('--swatch-mid', theme.theme[1]);
    swatch.style.setProperty('--swatch-accent', theme.theme[6]);
    swatch.title = theme.name;
    swatch.onclick = () => {
      document.getElementById('ctb').innerText = "Edit Theme";
      ThemeManager.clearAABInlineOverrides();
      ThemeManager.hideBlobs();
      document.documentElement.setAttribute('data-theme', theme.name);
      ThemeManager.applyAccentInk();
      ThemeManager.selectSwatch(theme.name);
      localStorage.setItem('theme', theme.name);
      toast(`Theme changed to ${theme.name}`);
    };
  }

  static applyCSS(theme) {
    Utils.addGlobalCSS(`[data-theme="${theme.name}"] { ${ThemeManager.THEME_CSS_VARS.map((v, i) => `${v}: ${theme.theme[i]};`).join('\n')} }`);
  }

  static loadCustom() {
    try {
      const saved = localStorage.getItem('youtifiy_custom_themes');
      if (!saved) { ThemeSync.init(); return; }
      customThemes = JSON.parse(saved);
      if (!Array.isArray(customThemes)) customThemes = [];
      customThemes.forEach(theme => { ThemeManager.applyCSS(theme); ThemeManager.addToGrid(theme); });
      const cur = localStorage.getItem('theme');
      if (cur) ThemeManager.selectSwatch(cur);
      if (customThemes.some(t => t.name === cur)) document.getElementById('ctb').textContent = 'Edit Theme';
      ThemeSync.init();
    } catch (e) { console.error('Error loading custom themes:', e); }
  }

  static openMaker() {
    ThemeManager.openEditor();
  }


  static openEditor() {
    if (!document.getElementById('_te_styles')) {
      const s = document.createElement('style');
      s.id = '_te_styles';
      s.textContent = `
        body .app-dialog #_te_wrap { background: transparent !important; }
        .theme-editor-palette { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 12px; }
        .te-swatch-mini {
          width:26px; height:26px; border-radius:6px;
          border:2px solid rgba(255,255,255,.1);
          transition:transform .15s, border-color .15s;
          flex-shrink:0;
        }
        .te-swatch-mini:hover { transform:scale(1.25); border-color:rgba(255,255,255,.35); }

        .theme-editor-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 14px;
        }
        @media (max-width: 620px) { .theme-editor-grid { grid-template-columns: minmax(0, 1fr); } }

        .theme-editor-row {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
          padding-block: 7px;
          border-bottom: 1px solid var(--layout-stroke);
        }

        .te-color-btn {
          width:30px; height:30px; border-radius:7px; flex-shrink:0;
          border:2px solid rgba(255,255,255,.14); cursor:pointer;
          position:relative; overflow:hidden;
          transition:border-color .15s, transform .15s;
        }
        .te-color-btn:hover { border-color:rgba(255,255,255,.4); transform:scale(1.1); }
        .te-color-btn:focus-within { outline: 2px solid var(--layout-focus); outline-offset: 2px; }
        .te-color-btn input[type=color] {
          position:absolute; inset:0; opacity:0; cursor:pointer;
          width:100%; height:100%; border:none; padding:0;
        }

        .te-label {
          flex:1; font-size:12px; font-weight:500; letter-spacing:.01em;
          color:var(--text-secondary,#aaa);
          white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
        }

        .te-hex {
          width: 76px;
          min-height: 34px;
          padding: 5px 8px;
          font: .77rem ui-monospace, monospace;
        }

        #_te_json_out {
          display: none;
          margin-top: 12px;
          font: .8rem ui-monospace, monospace;
          min-height: 64px;
        }
      `;
      document.head.appendChild(s);
    }

    const VARS = [
      { css:'--bg-primary',       label:'Background Primary'   },
      { css:'--bg-secondary',     label:'Background Secondary' },
      { css:'--bg-tertiary',      label:'Background Tertiary'  },
      { css:'--bg-hover',         label:'Hover Background'     },
      { css:'--text-primary',     label:'Text Primary'         },
      { css:'--text-secondary',   label:'Text Secondary'       },
      { css:'--accent',           label:'Accent'               },
      { css:'--accent-secondary', label:'Accent Secondary'     },
      { css:'--accent-hover',     label:'Accent Hover'         },
      { css:'--border',           label:'Border'               },
      { css:'--player-bg',        label:'Player Background'    },
      { css:'--card-bg',          label:'Card Background'      },
      { css:'--shadow-glow',      label:'Shadow Glow (RGB)'    },
    ];

    const activeName    = localStorage.getItem('theme') || '';
    const existingTheme = customThemes.find(t => t.name === activeName) || null;
    const isEditMode    = !!existingTheme;

    const root = document.documentElement;

    function getVar(css) {
      if (isEditMode) {
        const idx = VARS.findIndex(v => v.css === css);
        if (idx !== -1 && existingTheme.theme[idx] !== undefined) return existingTheme.theme[idx];
      }
      return getComputedStyle(root).getPropertyValue(css).trim();
    }

    function toHex(val) {
      if (!val) return '#000000';
      val = val.trim();
      if (/^#[0-9a-f]{6}$/i.test(val)) return val;
      if (/^\d+,\s*\d+,\s*\d+$/.test(val)) {
        const [r,g,b] = val.split(',').map(n => parseInt(n,10));
        return '#' + [r,g,b].map(n => n.toString(16).padStart(2,'0')).join('');
      }
      try {
        const cv = document.createElement('canvas'); cv.width = cv.height = 1;
        const cx = cv.getContext('2d'); cx.fillStyle = val; cx.fillRect(0,0,1,1);
        const [r,g,b] = cx.getImageData(0,0,1,1).data;
        return '#' + [r,g,b].map(n => n.toString(16).padStart(2,'0')).join('');
      } catch { return '#000000'; }
    }

    function fromHex(hex, css) {
      if (css === '--shadow-glow') {
        const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
        return `${r},${g},${b}`;
      }
      return hex;
    }

    
    const originalColors = VARS.map(({ css }) => [css, root.style.getPropertyValue(css), root.style.getPropertyPriority(css)]);
    let saved = false;
    const modal = Utils.createModal(
      isEditMode ? `Edit Theme — ${activeName}` : 'Theme Builder',
      true,
      () => {
        if (!saved) {
          for (const [css, value, priority] of originalColors) root.style.setProperty(css, value, priority);
        }
        ThemeManager.applyAccentInk();
      }
    );
    const wrap = document.createElement('div');
    wrap.id = '_te_wrap';
    wrap.className = 'dialog-stack';

    const preview = document.createElement('div');
    preview.className = 'dialog-card';
    const bannerText = document.createElement('p');
    bannerText.className = 'dialog-card-description';
    bannerText.textContent = isEditMode
      ? `Editing "${activeName}" — Save Changes will overwrite it`
      : 'No custom theme active — enter a name below to create one';
    const palette = document.createElement('div');
    palette.className = 'theme-editor-palette';
    VARS.forEach(v => {
      const sw = document.createElement('div');
      sw.className = 'te-swatch-mini';
      sw.title = v.label;
      const raw = getVar(v.css);
      sw.style.background = v.css !== '--shadow-glow'
        ? toHex(raw)
        : 'repeating-linear-gradient(45deg,#555 0,#555 4px,#333 4px,#333 8px)';
      palette.appendChild(sw);
      v._swatch = sw;
    });
    preview.append(bannerText, palette);
    wrap.appendChild(preview);

    const colors = document.createElement('div');
    colors.className = 'dialog-card';
    const grid = document.createElement('div');
    grid.className = 'theme-editor-grid';

    VARS.forEach(v => {
      const raw = getVar(v.css);
      const hex = toHex(raw);

      const row      = document.createElement('div');
      row.className  = 'theme-editor-row';

      const colorBtn = document.createElement('div');
      colorBtn.className    = 'te-color-btn';
      colorBtn.style.background = v.css !== '--shadow-glow' ? hex
        : 'repeating-linear-gradient(45deg,#555 0,#555 4px,#333 4px,#333 8px)';

      const picker  = document.createElement('input');
      picker.type   = 'color';
      picker.value  = hex;
      colorBtn.appendChild(picker);

      const label       = document.createElement('span');
      label.className   = 'te-label';
      label.textContent = v.label;
      label.title       = v.css;

      const hexInp       = document.createElement('input');
      hexInp.className   = 'te-hex';
      hexInp.value       = raw || hex;
      hexInp.spellcheck  = false;

      function sync(newHex) {
        const newVal = fromHex(newHex, v.css);
        picker.value = newHex;
        hexInp.value = newVal;
        if (v.css !== '--shadow-glow') {
          colorBtn.style.background = newHex;
          if (v._swatch) v._swatch.style.background = newHex;
        }
        root.style.setProperty(v.css, newVal);
        v._current = newVal;
        if (['--accent', '--accent-secondary', '--bg-primary'].includes(v.css)) ThemeManager.applyAccentInk();
      }

      picker.addEventListener('input', () => sync(picker.value));
      hexInp.addEventListener('input', () => sync(toHex(hexInp.value.trim())));

      v._current = raw || hex;
      row.append(colorBtn, label, hexInp);
      grid.appendChild(row);
    });

    colors.appendChild(grid);
    wrap.appendChild(colors);

    const jsonOut     = document.createElement('textarea');
    jsonOut.id        = '_te_json_out';
    jsonOut.className = 'form-input';
    jsonOut.readOnly  = true;
    jsonOut.setAttribute('aria-label', 'Theme JSON');

    const footer = document.createElement('div');
    footer.className = 'dialog-card';
    const nameLabel = document.createElement('label');
    nameLabel.className = 'form-label';
    nameLabel.htmlFor = '_te_name';
    nameLabel.textContent = 'Theme name';

    const nameInp       = document.createElement('input');
    nameInp.id          = '_te_name';
    nameInp.className   = 'form-input';
    if (isEditMode) {
      nameInp.value    = activeName;
    }

    const saveBtn       = document.createElement('button');
    saveBtn.className   = 'btn primary';
    saveBtn.textContent = isEditMode ? 'Save Changes' : 'Save Theme';

    const copyBtn       = document.createElement('button');
    copyBtn.className   = 'btn secondary';
    copyBtn.textContent = 'Copy JSON';

    const resetBtn      = document.createElement('button');
    resetBtn.className  = 'btn secondary';
    resetBtn.textContent = 'Reset';

    const deleteBtn      = document.createElement('button');
    deleteBtn.className  = 'btn dialog-danger';
    deleteBtn.textContent = 'Delete';

    const actions = document.createElement('div');
    actions.className = 'dialog-actions';
    actions.append(saveBtn, copyBtn, isEditMode ? deleteBtn : resetBtn);
    footer.append(nameLabel, nameInp, actions, jsonOut);
    wrap.appendChild(footer);
    modal.body.appendChild(wrap);
    ThemeManager.applyAccentInk();
    function buildThemeObj() {
      const name = isEditMode ? (nameInp.value != activeName ? (nameInp.value.length == 0 ? activeName : (nameInp.value.trim() != "") ? nameInp.value : activeName) : activeName) : (nameInp.value.trim() || ('custom_' + Date.now()));
      return { name, theme: VARS.map(v => v._current) };
    }

    saveBtn.addEventListener('click', () => {
      const theme = buildThemeObj();
      const idx   = customThemes.findIndex(t => t.name === theme.name);
      
      if (isEditMode) {
        if (nameInp.value != activeName) {
          const idxs = customThemes.findIndex(t => t.name === activeName);
          if (idxs !== -1) {customThemes[idxs] = theme;}
          else {customThemes.push(theme);}
        } else {
          if (idx !== -1) {customThemes[idx] = theme;}
          else {customThemes.push(theme);}
        }
      } else {
        if (idx !== -1) {
          if (!confirm(`A theme called "${theme.name}" already exists. Overwrite it?`)) return;
          customThemes[idx] = theme;
        } else {
          customThemes.push(theme);
        }
      }

      localStorage.setItem('youtifiy_custom_themes', JSON.stringify(customThemes)); ThemeSync.changed();
      ThemeManager.applyCSS(theme);
      ThemeManager.addToGrid(theme);
      ThemeManager.clearAABInlineOverrides();
      document.documentElement.setAttribute('data-theme', theme.name);
      localStorage.setItem('theme', theme.name);
      document.getElementById('ctb').textContent = 'Edit Theme';
      ThemeManager.selectSwatch(theme.name);
      toast(isEditMode ? `"${theme.name}" updated` : `Theme "${theme.name}" saved`);
      saved = true;
      modal.close();
    });

    copyBtn.addEventListener('click', () => {
      const json = JSON.stringify(buildThemeObj());
      jsonOut.value         = json;
      jsonOut.style.display = 'block';
      navigator.clipboard.writeText(json)
        .then(() => { copyBtn.textContent = '✓ Copied!'; setTimeout(() => copyBtn.textContent = 'Copy JSON', 2200); })
        .catch(() => { jsonOut.select(); document.execCommand('copy'); });
    });

    resetBtn.addEventListener('click', () => {
      if (!confirm('Discard unsaved changes and revert to the current saved values?')) return;
      modal.close();
      ThemeManager.openEditor();
    });

    deleteBtn.addEventListener('click', () => {
      const themeGrid = document.querySelector('.theme-grid');
      const theme = buildThemeObj();
      // Reuse the in-memory customThemes array (kept in sync with
      // localStorage elsewhere) instead of re-parsing localStorage here,
      // which previously had no error handling and could throw on
      // corrupted storage.
      let themes = Array.isArray(customThemes) ? customThemes : [];

      themes.forEach(t => {
        if (t.name === `${theme.name}`) {
          themeGrid.querySelector(`[data-theme="${theme.name}"]`)?.remove();
        }
      });

      themes = themes.filter(t => t.name !== `${theme.name}`);

      customThemes = themes;
      localStorage.setItem('youtifiy_custom_themes', JSON.stringify(themes)); ThemeSync.changed();

      toast('Theme deleted');
      modal.close();
    });
  }

  static openImporter() {
    const imodal = Utils.createModal('Import Theme');
    imodal.body.innerHTML = `
      <div class="dialog-card">
        <label class="form-label" for="themejson">Paste theme JSON code</label>
        <textarea id="themejson" class="form-input" rows="5" spellcheck="false"></textarea>
        <div class="dialog-actions"><button id="applytheme" class="btn primary">Import Theme</button></div>
      </div>`;

    document.getElementById('applytheme').addEventListener('click', () => {
      try {
        const theme = JSON.parse(document.getElementById('themejson').value);
        if (!theme.name || !Array.isArray(theme.theme) || theme.theme.length !== 13) { toast('Invalid theme format. Must have name and 13 colors.'); return; }
        const idx = customThemes.findIndex(t => t.name === theme.name);
        if (idx !== -1) { if (!confirm(`Theme "${theme.name}" already exists. Overwrite?`)) return; customThemes[idx] = theme; }
        else customThemes.push(theme);
        localStorage.setItem('youtifiy_custom_themes', JSON.stringify(customThemes)); ThemeSync.changed();
        ThemeManager.applyCSS(theme);
        ThemeManager.addToGrid(theme);
        ThemeManager.clearAABInlineOverrides();
        ThemeManager.hideBlobs();
        document.documentElement.setAttribute('data-theme', theme.name);
        localStorage.setItem('theme', theme.name);
        document.getElementById('ctb').textContent = 'Edit Theme';
        ThemeManager.applyAccentInk();
        ThemeManager.selectSwatch(theme.name);
        toast('Theme imported: ' + theme.name);
        imodal.close();
      } catch (e) { toast('Invalid theme JSON: ' + e.message); }
    });
  }
}

// Legacy global wrappers
const resetToDefaultTheme = (...args) => ThemeManager.resetToDefault(...args);
const changeTheme         = (...args) => ThemeManager.change(...args);
const openThemeMaker      = () => ThemeManager.openMaker();
const importThemeUI       = () => ThemeManager.openImporter();
const editThemes          = () => ThemeManager.openEditor();
const loadCustomThemes    = () => ThemeManager.loadCustom();
const addThemeToGrid      = (...args) => ThemeManager.addToGrid(...args);

/* ===================== theme-sync.js =====================
   Cloud sync for custom themes (Firebase Auth + Cloud Firestore).
   Cloud layout:  users/{uid}/themes/{themeId}
                  { name, theme:[13 colours], deleted:bool, editedAt:ms, updatedAt:serverTimestamp }
   - every theme gets a random id, so renames/edits keep the same cloud record
   - only themes that actually changed are written (one batched request)
   - deletes write a small "deleted" marker so other devices can remove it too
   - pulls are incremental (updatedAt > last seen), so unchanged themes cost 0 reads
   - an empty local list never deletes anything; deleting is always per-theme
   - both devices edited the same theme -> cloud copy wins, your version is kept
     as "<name> (this device)" so nothing is lost
   Local themes keep working with no network / no login; changes queue up in
   localStorage and go out when you're back online and signed in. */
const ThemeSync = (() => {
  const LS_THEMES = 'youtifiy_custom_themes';
  const LS_STATE  = 'youtifiy_theme_sync';
  const FB        = 'https://www.gstatic.com/firebasejs/10.12.5/';
  const BUILTIN   = ['dark', 'default', 'darkgreen', 'coffee', 'og', 'violet', 'red', 'darkred'];
  const PUSH_DELAY = 1500, NET_TIMEOUT = 20000, RETRY_MAX = 300000;

  let fs = null, db = null, uid = null, started = false, inited = false;
  let state = { uid: null, seen: null, items: {} };   // items[id] = { sync, pending, name, editedAt }
  let prevIds = [];                                   // theme ids by array position after the last reconcile
  let pushTimer = null, retryTimer = null, retryMs = 5000;
  let pushing = false, pulling = false, pulled = false, warned = false;   // pulled = did the login check succeed yet

  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
  const jsonOf = (t) => JSON.stringify({ name: t.name, theme: t.theme });
  const list = () => (Array.isArray(customThemes) ? customThemes : (customThemes = []));
  const withTimeout = (p) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), NET_TIMEOUT))]);

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(LS_STATE) || 'null');
      if (s && typeof s === 'object' && s.items && typeof s.items === 'object') state = { uid: s.uid || null, seen: s.seen || null, items: s.items };
    } catch (e) {}
  }
  function saveState() { try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e) {} }
  function saveThemes() { try { localStorage.setItem(LS_THEMES, JSON.stringify(list())); } catch (e) {} }

  /* Same colour whitelist as YoutifyPlayer.sanitizeTheme (cloud data goes into a <style> rule),
     but names keep their original characters/length except the ones that could break the CSS selector. */
  function validate(d) {
    try {
      if (!d || typeof d !== 'object' || !Array.isArray(d.theme)) return null;
      if (d.theme.length !== ThemeManager.THEME_CSS_VARS.length) return null;
      let name = String(d.name || '').replace(/["\\<>\u0000-\u001f]/g, '').trim().slice(0, 60);
      if (!name) return null;
      const OK = /^(#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.,%\s\/deg-]+\)|[0-9.,\s]+|[a-z]{3,20})$/i;
      const colors = d.theme.map((v) => String(v == null ? '' : v).trim());
      if (colors.some((c) => c.length > 60 || !OK.test(c))) return null;
      if (BUILTIN.includes(name.toLowerCase())) name += ' (cloud)';
      return { name, theme: colors };
    } catch (e) { return null; }
  }

  function uniqueName(name, exceptId) {
    let n = name, i = 2;
    while (list().some((t) => t && t.id !== exceptId && t.name === n)) n = `${name} ${i++}`;
    return n;
  }

  /* Works out which themes were added/edited/deleted since last time. The editor, importer,
     shared-theme installer etc. replace theme objects, so ids are carried over by array position
     (edits/renames replace in place) or by name (overwrite). Anything else is a new theme. */
  function reconcile() {
    const arr = list();
    const present = new Set(arr.filter((t) => t && t.id).map((t) => t.id));
    const orphans = prevIds.filter((id) => id && !present.has(id));
    const used = new Set();
    let assigned = false;
    arr.forEach((t, i) => {
      if (!t) return;
      if (t.id && !used.has(t.id)) { used.add(t.id); return; }
      let id = null;
      const pi = prevIds[i];
      if (pi && orphans.includes(pi) && !used.has(pi)) id = pi;
      else id = orphans.find((o) => !used.has(o) && state.items[o] && state.items[o].name === t.name) || null;
      t.id = id || uuid();
      used.add(t.id);
      assigned = true;
    });
    // ids that disappeared = deleted locally
    Object.keys(state.items).forEach((id) => {
      if (used.has(id)) return;
      const it = state.items[id];
      if (it.pending === 'del') return;
      if (it.sync == null) delete state.items[id];      // never reached the cloud, nothing to delete there
      else { it.pending = 'del'; it.editedAt = Date.now(); }
    });
    arr.forEach((t) => {
      if (!t) return;
      const it = state.items[t.id] || (state.items[t.id] = { sync: null, pending: null, name: t.name });
      const cur = jsonOf(t);
      if (cur !== it.sync) { if (it.pending !== 'set') { it.pending = 'set'; it.editedAt = Date.now(); } }
      else if (it.pending) it.pending = null;
      it.name = t.name;
    });
    prevIds = arr.map((t) => t && t.id);
    if (assigned) saveThemes();
    saveState();
  }

  function schedulePush() {
    clearTimeout(pushTimer);
    pushTimer = setTimeout(sync, PUSH_DELAY);
  }
  function scheduleRetry() {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(sync, retryMs);
    retryMs = Math.min(retryMs * 2, RETRY_MAX);
  }
  const hasPending = () => Object.keys(state.items).some((id) => state.items[id].pending);

  async function sync() {
    if (!db || !uid || !navigator.onLine) return;
    if (!pulled) await pull();       // the only pull: once per login (retried only if it failed)
    if (pulled) await push();
  }

  async function pull() {
    if (pulling || !db || !uid) return;
    pulling = true;
    try {
      const col = fs.collection(db, 'users', uid, 'themes');
      const q = state.seen ? fs.query(col, fs.where('updatedAt', '>', new fs.Timestamp(state.seen.s, state.seen.n))) : col;
      const snap = await withTimeout(fs.getDocs(q));
      pulled = true;
      const remote = [];
      snap.forEach((d) => remote.push({ id: d.id, data: d.data() }));
      if (remote.length) applyRemote(remote);
      retryMs = 5000;
    } catch (e) {
      console.warn('[theme-sync] pull failed', e);
      noteError(e);
      scheduleRetry();
    } finally { pulling = false; }
  }

  function applyRemote(remote) {
    const added = [], removed = [];
    let newCount = 0;
    for (const { id, data } of remote) {
      const ts = data && data.updatedAt && data.updatedAt.seconds != null ? data.updatedAt : null;
      if (!ts) continue;
      if (!state.seen || ts.seconds > state.seen.s || (ts.seconds === state.seen.s && ts.nanoseconds > state.seen.n)) state.seen = { s: ts.seconds, n: ts.nanoseconds };
      const it = state.items[id];
      const idx = list().findIndex((t) => t && t.id === id);

      if (data.deleted) {
        if (it && it.pending === 'set') continue;           // a local edit beats a remote delete, it will be re-uploaded
        if (idx !== -1) { removed.push(list()[idx].name); list().splice(idx, 1); }
        delete state.items[id];
        continue;
      }
      const clean = validate(data);
      if (!clean) continue;                                  // broken/unsafe record: ignore it
      const remoteJson = jsonOf(clean);

      if (it && it.pending === 'del') {
        if (it.sync === remoteJson) continue;                // nothing new remotely, our delete stands
        it.pending = null;                                   // edited elsewhere after we deleted: bring it back
      } else if (it && it.pending === 'set' && idx !== -1) {
        const local = list()[idx];
        if (jsonOf(local) === remoteJson) { it.sync = remoteJson; it.pending = null; continue; }
        if (it.sync === remoteJson) continue;                // just an old/echoed version, our edit stands
        // both sides changed it: cloud wins, but keep this device's version as a copy
        const copy = { id: uuid(), name: uniqueName(local.name + ' (this device)'), theme: local.theme.slice() };
        list().push(copy);
        state.items[copy.id] = { sync: null, pending: 'set', name: copy.name, editedAt: Date.now() };
        added.push(copy);
      } else if (idx !== -1 && jsonOf(list()[idx]) === remoteJson) {
        state.items[id] = { sync: remoteJson, pending: null, name: clean.name };   // our own write coming back
        continue;
      }

      const theme = { id, name: uniqueName(clean.name, id), theme: clean.theme };
      if (idx !== -1) { if (list()[idx].name !== theme.name) removed.push(list()[idx].name); list()[idx] = theme; }
      else { list().push(theme); newCount++; }
      state.items[id] = { sync: remoteJson, pending: null, name: theme.name };
      added.push(theme);
    }
    saveThemes();
    reconcile();
    try {
      removed.forEach((n) => { if (!list().some((t) => t.name === n)) document.querySelector('.theme-grid')?.querySelector(`[data-theme="${n}"]`)?.remove(); });
      added.forEach((t) => { ThemeManager.applyCSS(t); ThemeManager.addToGrid(t); });
      const cur = localStorage.getItem('theme');
      if (cur) ThemeManager.selectSwatch(cur);
      if (added.some(theme => theme.name === cur)) ThemeManager.applyAccentInk();
      if (newCount) toast(`${newCount} theme${newCount > 1 ? 's' : ''} restored from your account`);
    } catch (e) { console.warn('[theme-sync] UI refresh failed', e); }
    if (hasPending()) schedulePush();
  }

  async function push() {
    if (pushing || !db || !uid || !navigator.onLine) return;
    const ids = Object.keys(state.items).filter((id) => state.items[id].pending);
    if (!ids.length) return;
    pushing = true;
    let failed = false;
    try {
      for (let i = 0; i < ids.length; i += 400) {
        const batch = fs.writeBatch(db);
        const sent = [];
        for (const id of ids.slice(i, i + 400)) {
          const it = state.items[id];
          const ref = fs.doc(db, 'users', uid, 'themes', id);
          if (it.pending === 'del') {
            batch.set(ref, { name: String(it.name || 'deleted').slice(0, 60) || 'deleted', theme: [], deleted: true, editedAt: it.editedAt || Date.now(), updatedAt: fs.serverTimestamp() });
            sent.push([id, 'del', null]);
          } else {
            const t = list().find((x) => x && x.id === id);
            const clean = t && validate(t);
            if (!clean) { it.pending = null; continue; }     // vanished or invalid, nothing to send
            batch.set(ref, { name: clean.name, theme: clean.theme, deleted: false, editedAt: it.editedAt || Date.now(), updatedAt: fs.serverTimestamp() });
            sent.push([id, 'set', jsonOf(t)]);
          }
        }
        if (!sent.length) continue;
        await withTimeout(batch.commit());
        for (const [id, kind, json] of sent) {
          const it = state.items[id];
          if (!it) continue;
          if (kind === 'del') { if (it.pending === 'del') delete state.items[id]; }
          else { it.sync = json; const t = list().find((x) => x && x.id === id); if (t && jsonOf(t) === json) it.pending = null; }
        }
        saveState();
      }
      retryMs = 5000;
    } catch (e) {
      failed = true;
      console.warn('[theme-sync] push failed', e);
      noteError(e);
      scheduleRetry();
    } finally { pushing = false; saveState(); }
    if (!failed && hasPending()) schedulePush();             // something changed while we were sending
  }

  function noteError(e) {
    if (warned) return;
    const code = e && e.code;
    if (code === 'permission-denied') { warned = true; try { toast("Theme sync blocked — check your Firestore rules"); } catch (x) {} }
  }

  function onUser(user) {
    if (!user) { uid = null; clearTimeout(pushTimer); clearTimeout(retryTimer); return; }   // signed out: keep everything local
    if (uid === user.uid) return;
    uid = user.uid;
    if (state.uid !== uid) {
      // first sign-in here, or a different account: nothing is known about this account's cloud yet,
      // so every local theme counts as "not uploaded" (additive, never deletes) and we pull everything once
      state = { uid, seen: null, items: {} };
      reconcile();
    }
    warned = false; pulled = false; retryMs = 5000;
    sync();
  }

  return {
    /* called from ThemeManager.loadCustom() */
    init() {
      if (inited) return;
      inited = true;
      loadState();
      prevIds = list().map((t) => t && t.id);
      reconcile();
    },
    /* called after every write to youtifiy_custom_themes */
    changed() {
      if (!inited) this.init();
      reconcile();
      if (uid && hasPending()) schedulePush();
    },
    /* called from chat boot() with the Firebase app that chat already created */
    async attach(app) {
      if (started) return;
      started = true;
      try {
        const [authMod, fsMod] = await Promise.all([import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]);
        fs = fsMod;
        db = fsMod.getFirestore(app);
        authMod.onAuthStateChanged(authMod.getAuth(app), onUser);
        window.addEventListener('online', () => { if (uid) sync(); });
      } catch (e) { console.error('[theme-sync] Firebase load failed', e); }
    },
    status() { return { signedIn: !!uid, pending: Object.keys(state.items).filter((id) => state.items[id].pending), tracked: Object.keys(state.items).length }; }
  };
})();

// ============================================================================
// PLAYER CONTROLLER — play, pause, seek, volume, shuffle, repeat, crossfade
// ============================================================================

class PlayerController {
  static toggle() {
    if (!queue.length) { toast('Add a song before starting playback'); return; }
    if (currentTrackIndex === -1 && queue.length > 0) playTrackAtIndex(0, audio, 0);
    else if (isPlaying1 || isPlaying2) PlayerController.pause();
    else PlayerController.resume();
  }

  static pause() {
    this.trackRequest = (this.trackRequest || 0) + 1;
    this.resumeRequest = (this.resumeRequest || 0) + 1;
    PlayerController.cancelCrossfade();
    audio.pause();
    audio2.pause();
    isPlaying1 = false;
isPlaying2 = false;
    PlayerController.updatePlayPauseBtn();
    const miniBtn = document.getElementById('miniPlayBtn');
    if (miniBtn) miniBtn.textContent = '▶';
  }

  static async resume() {
    const request = this.resumeRequest = (this.resumeRequest || 0) + 1;
    try {
      if (!audioContext) AudioEngine.init();
      if (audioContext?.state === 'suspended') await audioContext.resume();
      if (request !== this.resumeRequest) return;
      await audio.play();
      if (request !== this.resumeRequest) return;
      isPlaying1 = !audio.paused;
      isPlaying2 = !audio2.paused;
    } catch (error) {
      if (request !== this.resumeRequest) return;
      isPlaying1 = !audio.paused; isPlaying2 = !audio2.paused;
      if (error.name !== 'AbortError') toast('Could not start playback. Try playing the track again.');
    }
    PlayerController.updatePlayPauseBtn();
    const miniBtn = document.getElementById('miniPlayBtn');
    if (miniBtn) miniBtn.textContent = isPlaying1 || isPlaying2 ? '⏸' : '▶';
  }

  static next(where = 0, isCrossfade = false, fromEnded = false) {
    if (!queue.length) { PlayerController.pause(); return; }
    // Manual next must cancel any crossfade still in flight, or its setInterval keeps
    // running against stale audio elements and clobbers currentTrackIndex a few seconds
    // later. (Crossfade completion does not go through this function — it swaps
    // audio/audio2 directly inside its own setInterval tick — so this is always safe here.)
    PlayerController.cancelCrossfade();
    if (repeatMode === 'one' && fromEnded) { audio.currentTime = 0; void PlayerController.resume(); return; }
    const nextIndex = PlayerController.getNextIndex(true);
    if (nextIndex < 0) { PlayerController.pause(); return; }
    if (uqPeek() !== -1) { uqTake(nextIndex); uqInternal = true; }
    else uqReturnIndex = -1;
    if (isCrossfade) {
      updatePlayerUI(queue[nextIndex]);
    } else {
      updatePlayerUIWithoutAAB(queue[nextIndex]);
    }
    playTrackAtIndex(where, audio, nextIndex);
  }

  static previous() {
    if (!queue.length) return;
    PlayerController.cancelCrossfade();
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    if (isShuffle) {
      // Go back through what actually played, not to the song above it in the list.
      let idx = -1;
      while (shuffleBack.length && idx < 0) idx = shuffleIndexOf(shuffleBack.pop());
      if (idx < 0) { audio.currentTime = 0; return; } // nothing earlier: just restart this one
      const cur = queue[currentTrackIndex]?.uid;
      if (cur) { shuffleFwd.push(cur); if (shuffleFwd.length > 300) shuffleFwd.shift(); }
      shuffleSkip = true;
      try { playTrackAtIndex(0, audio, idx); } finally { shuffleSkip = false; }
      return;
    }
    const prevIndex = currentTrackIndex - 1;
    playTrackAtIndex(0, audio, prevIndex < 0 ? queue.length - 1 : prevIndex);
  }

  static seekSeconds(seconds) {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0 || !Number.isFinite(seconds)) return;
    audio.currentTime = Math.max(0, Math.min(seconds, audio.duration));
  }

  static seekTo(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    PlayerController.seekSeconds(((event.clientX - rect.left) / rect.width) * audio.duration);
  }

  static applyVolume(value) {
    if (!Number.isFinite(value)) return;
    currentVolume = Math.max(0, Math.min(1, value));
    isMuted = currentVolume === 0;
    if (currentVolume > 0) previousVolume = currentVolume;
    audio.volume = audio2.volume = currentVolume;
    try { localStorage.setItem('youtifiy_volume', String(currentVolume)); } catch {}
    PlayerController.updateVolumeUI();
  }

  static setVolume(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    PlayerController.applyVolume((event.clientX - rect.left) / rect.width);
  }

  static toggleMute() {
    PlayerController.applyVolume(isMuted ? previousVolume || 1 : 0);
  }

  static toggleShuffle() {
    isShuffle = !isShuffle;
    this.lyricShufflePick = null;
    lyricsManager?.updateLyricPreloads();
    const btn = document.getElementById('shuffleBtn');
    if (btn) btn.style.color = isShuffle ? 'var(--accent)' : 'var(--text-secondary)';
    syncFullLyricsModes();
    toast(isShuffle ? 'Shuffle on' : 'Shuffle off');
  }

  static toggleRepeat() {
    const modes = ['off', 'all', 'one'];
    repeatMode = modes[(modes.indexOf(repeatMode) + 1) % modes.length];
    syncFullLyricsModes();
    lyricsManager?.updateLyricPreloads();
    const btn = document.getElementById('repeatBtn');
    if (!btn) return;

    const svgBase = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path>`;
    const oneTag = `<text x="12" y="14" font-size="8" fill="currentColor" stroke="none" text-anchor="middle" font-weight="bold">1</text>`;

    btn.style.color = repeatMode === 'off' ? 'var(--text-secondary)' : 'var(--accent)';
    btn.innerHTML = repeatMode === 'one' ? svgBase + oneTag + '</svg>' : svgBase + '</svg>';
    toast(`Repeat: ${repeatMode}`);
  }

  static updatePlayPauseBtn() {
    const btn = document.getElementById('playPauseBtn');
    if (!btn) return;
    btn.innerHTML = (isPlaying1 || isPlaying2)
      ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
  }

  static updateVolumeUI() {
    const fill = document.getElementById('volumeFill');
    if (fill) fill.style.width = (isMuted ? 0 : currentVolume * 100) + '%';
    const btn = document.getElementById('volumebutton');
    if (btn) { btn.title = isMuted ? 'Unmute' : 'Mute'; btn.setAttribute('aria-label', btn.title); btn.setAttribute('aria-pressed', String(isMuted)); btn.classList.toggle('is-muted', isMuted); }
    const slider = document.querySelector('#player .player-right .volume-slider');
    if (slider) {
      slider.style.setProperty('--slider-progress', (isMuted ? 0 : currentVolume * 100) + '%');
      slider.setAttribute('aria-valuenow', String(Math.round(currentVolume * 100)));
      slider.setAttribute('aria-valuetext', `${Math.round(currentVolume * 100)} percent`);
    }
    document.querySelectorAll('[data-widget="volume"]').forEach(syncLayoutVolume);
    const fullscreenVolume = document.getElementById('fullLyricsVolume');
    if (fullscreenVolume) {
      fullscreenVolume.value = String(Math.round(currentVolume * 100));
      fullscreenVolume.style.setProperty('--full-lyrics-volume-progress', fullscreenVolume.value + '%');
    }
    const fullscreenMute = document.getElementById('fullLyricsMute');
    if (fullscreenMute) {
      fullscreenMute.title = isMuted ? 'Unmute' : 'Mute';
      fullscreenMute.setAttribute('aria-label', fullscreenMute.title);
      fullscreenMute.setAttribute('aria-pressed', String(isMuted));
    }
  }

  static updateProgressBar() {
    const fill = document.getElementById('progressFill');
    const current = document.getElementById('currentTime');
    const duration = document.getElementById('duration');
    const progressSlider = document.getElementById('progressBar');
    const durationSeconds = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    // During a drag, update the slider preview but leave audio.currentTime
    // untouched until the pointer is released.
    const pending = progressSlider?.dataset?.previewSeconds;
    const previewSeconds = pending === undefined ? NaN : Number(pending);
    const liveSeconds = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const currentSeconds = Math.max(0, Math.min(durationSeconds,
      Number.isFinite(previewSeconds) ? previewSeconds : liveSeconds));
    const percent = durationSeconds > 0 ? currentSeconds / durationSeconds * 100 : 0;
    if (fill) fill.style.width = percent + '%';
    if (progressSlider) {
      progressSlider.style.setProperty('--slider-progress', percent + '%');
      progressSlider.setAttribute('aria-valuemax', String(Math.round(durationSeconds)));
      progressSlider.setAttribute('aria-valuenow', String(Math.round(currentSeconds)));
      progressSlider.setAttribute('aria-valuetext', `${Utils.formatTime(currentSeconds)} of ${Utils.formatTime(durationSeconds)}`);
    }
    if (current) current.textContent = Utils.formatTime(currentSeconds);
    if (duration) duration.textContent = Utils.formatTime(audio.duration);
    if (lyricsManager?.isOpen && !lyricsManager.amEl?.hasAttribute('data-yl-mini-big')) lyricsManager.handleTimeUpdate(false);
  }

  static highlightCurrentTrack() {
    document.querySelectorAll('.queue-item').forEach((item, index) => {
      const queueIndex = Number(item.dataset.queueIndex ?? index);
      item.classList.toggle('playing', queueIndex === currentTrackIndex);
    });
  }

  static getNextIndex(manual = false) {
    if (!queue.length) return -1;
    if (repeatMode === 'one' && !manual) return currentTrackIndex;
    { const uqIdx = uqPeek(); if (uqIdx !== -1) return uqIdx; }
    let next;
    const shuffleFwdIdx = isShuffle ? shuffleForwardIndex() : -1;
    if (shuffleFwdIdx >= 0) {
      next = shuffleFwdIdx;
    } else if (isShuffle) {
      // Reserve one choice so preloading, Next and crossfade agree. Use uids
      // so reordering the queue does not change the reserved song.
      const from = queue[currentTrackIndex]?.uid;
      const pick = this.lyricShufflePick;
      next = pick?.from === from ? queue.findIndex(track => track.uid === pick.to) : -1;
      if (next < 0 || (next === currentTrackIndex && queue.length > 1)) {
        const choices = queue.map((_, index) => index).filter(index => index !== currentTrackIndex);
        next = choices.length ? choices[Math.floor(Math.random() * choices.length)] : currentTrackIndex;
        this.lyricShufflePick = { from, to: queue[next]?.uid };
      }
    } else {
      next = (uqReturnIndex >= 0 ? uqReturnIndex : currentTrackIndex) + 1;
    }
    if (next >= queue.length) return repeatMode === 'all' ? 0 : -1;
    return next;
  }

  static transitionCrossfadeVisuals(session, duration, update) {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !document.startViewTransition) { update(); return; }
    const ids = ['playerTitle', 'playerArtist', 'playerImg', 'miniTitle', 'miniArtist', 'miniImg',
      'heroTitle', 'heroArtist', 'heroArt', 'fullLyricsTitle', 'fullLyricsArtist', 'fullLyricsArt',
      'lyricsContent', 'fullLyricsContent', 'playerEmbedLyricsContent'];
    const names = [], restore = [];
    // Keep unnamed panes live while song details blend in their own snapshots.
    const root = document.documentElement;
    if (root?.style) {
      const previous = root.style.viewTransitionName;
      root.style.viewTransitionName = 'none';
      restore.push(() => { root.style.viewTransitionName = previous; });
    }
    for (const id of ids) {
      const node = document.getElementById(id);
      if (!node || node.hidden || !node.getClientRects().length) continue;
      const name = `youtify-crossfade-${id}`;
      const previous = node.style.viewTransitionName;
      node.style.viewTransitionName = name;
      names.push(name);
      restore.push(() => { node.style.viewTransitionName = previous; });
    }
    const style = document.createElement('style');
    // Only song content blends. The rest of the page stays live and unchanged.
    style.textContent = `
      ::view-transition { pointer-events: none; }
      ${names.map(name => `::view-transition-group(${name}) { animation-duration: ${duration}ms; animation-timing-function: linear; }
        ::view-transition-old(${name}), ::view-transition-new(${name}) { animation-duration: ${duration}ms; animation-timing-function: linear; }`).join('\n')}
    `;
    document.head.appendChild(style);
    const cleanup = () => { restore.splice(0).forEach(fn => fn()); style.remove(); };
    session.visualCleanup = cleanup;
    let applied = false;
    const apply = () => {
      if (applied || PlayerController.crossfadeSession !== session) return;
      applied = true; update();
    };
    session.completeVisualUpdate = apply;
    try {
      // Browser snapshots include am-lyrics' shadow DOM without cloning its
      // custom element or starting another lyric fetch. Old and new overlap.
      const transition = document.startViewTransition(apply);
      session.transition = transition;
      transition.finished.then(cleanup, () => { apply(); cleanup(); });
    } catch (error) { apply(); cleanup(); }
  }

  static async startCrossfade(a) {
    if (isCrossfading || Number(crossfadeDuration) <= 0) return;
    try { const j = window.YoutifyChat && window.YoutifyChat.jam; if (j && j.id && !j.host) return; } catch (e) {}

    const nextIndex = PlayerController.getNextIndex();
    if (nextIndex === -1) return;
    const nextTrack = queue[nextIndex];
    if (!nextTrack) return;

    const durationSeconds = Number(crossfadeDuration);
    if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) return;

    const sourceDuration = Number(a.duration);
    const trackDuration = Number.isFinite(sourceDuration) && sourceDuration > 0
      ? sourceDuration : Number(a.duration || nextTrack.duration);
    if (!Number.isFinite(trackDuration) || trackDuration <= 0) return;

    isCrossfading = true;
    const fadingOut = audio;
    const fadingIn = audio2;

    if (!audioContext) AudioEngine.init();
    if (!audioContext) { isCrossfading = false; return; }

    const outChain = AudioEngine.buildChainFor(fadingOut);
    const inChain = AudioEngine.buildChainFor(fadingIn);
    const session = { midpoint: null };
    PlayerController.crossfadeSession = session;
    const stale = () => PlayerController.crossfadeSession !== session || !isCrossfading;

    try {
      if (audioContext.state !== 'running') await audioContext.resume();
      if (stale()) return;

      fadingIn.volume = currentVolume;
      fadingOut.volume = currentVolume;
      inChain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
      outChain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
      inChain.fadeNode.gain.setValueAtTime(0, audioContext.currentTime);
      outChain.fadeNode.gain.setValueAtTime(1, audioContext.currentTime);

      fadingIn.pause();
      fadingIn.removeAttribute('src');
      fadingIn.load();
      await new Promise(r => setTimeout(r, 20));
      if (stale()) return;

      const audioSrc = await streamingManager.prepareTrackForPlayback(nextTrack);
      if (stale()) return;

      streamingManager.setPlaybackSource(fadingIn, nextTrack, audioSrc);
      fadingIn.currentTime = 0;
      fadingOut.playbackRate = playbackSpeed;
      fadingIn.playbackRate = playbackSpeed;
      await fadingIn.play();
      if (stale()) return;
    } catch (err) {
      if (stale()) return;
      console.error('Crossfade start failed:', err);
      try { fadingIn.pause(); } catch (e) {}
      inChain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
      inChain.fadeNode.gain.setValueAtTime(0, audioContext.currentTime);
      outChain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
      outChain.fadeNode.gain.setValueAtTime(1, audioContext.currentTime);
      fadingOut.volume = currentVolume;
      fadingIn.volume = currentVolume;
      isCrossfading = false;
      PlayerController.crossfadeSession = null;
      return;
    }

    // Do the actual fade on the Web Audio rendering thread instead of requestAnimationFrame.
    // rAF is heavily throttled when the tab is in the background, which was leaving audio2
    // playing at volume 0 until the tab became active again.
    const fadeDurationMs = Math.max(1, (durationSeconds / playbackSpeed) * 1000);
    const fadeDurationSeconds = fadeDurationMs / 1000;
    const now = audioContext.currentTime + 0.01;
    const samples = 128;
    const outCurve = new Float32Array(samples);
    const inCurve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const p = i / (samples - 1);
      outCurve[i] = Math.cos(p * Math.PI / 2);
      inCurve[i] = Math.sin(p * Math.PI / 2);
    }

    outChain.fadeNode.gain.cancelScheduledValues(now);
    inChain.fadeNode.gain.cancelScheduledValues(now);
    outChain.fadeNode.gain.setValueCurveAtTime(outCurve, now, fadeDurationSeconds);
    inChain.fadeNode.gain.setValueCurveAtTime(inCurve, now, fadeDurationSeconds);

    // Switch ownership at the visual midpoint, so lyrics use the incoming
    // audio clock while both physical players finish their scheduled fade.
    const half = fadeDurationMs / 2;
    session.midpoint = setTimeout(() => {
      session.midpoint = null;
      if (stale() || audio !== fadingOut || audio2 !== fadingIn) return;
      PlayerController.transitionCrossfadeVisuals(session, half, () => {
        audio = fadingIn;
        audio2 = fadingOut;
        audio.volume = currentVolume;
        audio2.volume = currentVolume;
        if (!uqTake(nextIndex)) uqReturnIndex = -1;
        shuffleRecord(nextIndex);
        currentTrackIndex = nextIndex;
        lyricsManager?.updateLyricPreloads();
        rebindAudioListeners();
        updatePlayerUIWithoutAAB(queue[currentTrackIndex]);
        FullLyricsPlayer.syncTrackInfo();
        if (lyricsManager) void lyricsManager.onTrackChange().catch(error => console.warn('Lyrics track change failed', error));
        PlayerController.highlightCurrentTrack();
        try { document.dispatchEvent(new CustomEvent('youtify:crossfade-swapped')); } catch (e) {}
      });
    }, half + 10);

    crossfadeTickHandle = setTimeout(() => {
      if (stale()) return;
      crossfadeTickHandle = null;
      const t = audioContext.currentTime;
      outChain.fadeNode.gain.setValueAtTime(0, t);
      inChain.fadeNode.gain.setValueAtTime(1, t);
      session.completeVisualUpdate?.();
      fadingOut.pause();
      session.transition?.skipTransition();
      session.visualCleanup?.();
      PlayerController.crossfadeSession = null;
      isCrossfading = false;
    }, fadeDurationMs + 100);
  }

  // Cancels an in-flight crossfade, if one is running. Must be called from any path that
  // changes the current track other than the crossfade's own completion (manual next/
  // previous, clicking a queue item, playing a track from search/album/etc.) — otherwise
  // the fade's setInterval keeps running against stale audio elements and can swap audio/
  // audio2 and overwrite currentTrackIndex out from under whatever the user just navigated
  // to, several seconds after they moved on.
  static cancelCrossfade() {
    const session = PlayerController.crossfadeSession;
    PlayerController.crossfadeSession = null;
    if (session) {
      clearTimeout(session.midpoint);
      session.transition?.skipTransition();
      session.visualCleanup?.();
    }
    if (crossfadeTickHandle !== null) {
      clearTimeout(crossfadeTickHandle);
      crossfadeTickHandle = null;
    }
    if (isCrossfading) {
      // audio2 was mid-fade-in as the "next" track — stop it so it doesn't keep playing
      // silently/audibly underneath whatever track is starting now.
      try {
        if (audioContext) {
          const outChain = AudioEngine.buildChainFor(audio);
          const inChain = AudioEngine.buildChainFor(audio2);
          outChain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
          inChain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
          outChain.fadeNode.gain.setValueAtTime(1, audioContext.currentTime);
          inChain.fadeNode.gain.setValueAtTime(0, audioContext.currentTime);
        }
      } catch (e) {}
      try { audio2.pause(); } catch (e) {}
      audio2.volume = currentVolume;
      audio.volume = currentVolume;
      isCrossfading = false;
    }
  }
}

// Legacy global wrappers
const togglePlay    = () => PlayerController.toggle();
const pauseTrack    = () => PlayerController.pause();
const resumeTrack   = () => PlayerController.resume();
const nextTrack     = (w, c) => PlayerController.next(w, c);
const previousTrack = () => PlayerController.previous();
const seekTo        = (e) => PlayerController.seekTo(e);
const setVolume     = (e) => PlayerController.setVolume(e);
const toggleMute    = () => PlayerController.toggleMute();
const toggleShuffle = () => PlayerController.toggleShuffle();
const toggleRepeat  = () => PlayerController.toggleRepeat();


/* Drag and keyboard behavior for the embedded player progress/volume tracks.
   The visible bars remain the same DOM nodes for Big Lyrics View Transitions. */
(function installPlayerTrackSliders() {
  const selector = '#player #progressBar, #fullLyricsPlayer #fullLyricsProgress, #player .player-right .volume-slider';
  let activePointer = null;
  const sliderFrom = target => target?.closest?.(selector) || null;
  const isSeek = node => node.id === 'progressBar' || node.id === 'fullLyricsProgress';

  function setFromClientX(node, x, commitSeek = false) {
    const rect = node.getBoundingClientRect();
    if (!(rect.width > 0)) return;
    const fraction = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
    if (isSeek(node)) {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const seconds = fraction * audio.duration;
      if (commitSeek) {
        delete node.dataset.previewSeconds;
        PlayerController.seekSeconds(seconds);
        FullLyricsPlayer?.syncPlayback?.();
      } else {
        node.dataset.previewSeconds = String(seconds);
      }
      PlayerController.updateProgressBar();
      FullLyricsPlayer?.syncPlayback?.();
    } else {
      PlayerController.applyVolume(fraction);
    }
  }

  document.addEventListener('pointerdown', event => {
    const slider = sliderFrom(event.target);
    if (!slider || event.isPrimary === false ||
        (event.pointerType === 'mouse' && event.button !== 0)) return;
    event.preventDefault();
    slider.focus?.({ preventScroll: true });
    activePointer = { id: event.pointerId, slider };
    slider.classList.add('is-dragging');
    try { slider.setPointerCapture?.(event.pointerId); } catch {}
    setFromClientX(slider, event.clientX);
  });
  document.addEventListener('pointermove', event => {
    if (!activePointer || activePointer.id !== event.pointerId) return;
    event.preventDefault();
    setFromClientX(activePointer.slider, event.clientX);
  });
  function release(event, commit) {
    if (!activePointer || activePointer.id !== event.pointerId) return;
    const slider = activePointer.slider;
    activePointer = null;
    if (commit) setFromClientX(slider, event.clientX, true);
    else if (isSeek(slider)) {
      delete slider.dataset.previewSeconds;
      PlayerController.updateProgressBar();
      FullLyricsPlayer?.syncPlayback?.();
    }
    slider.classList.remove('is-dragging');
    try { slider.releasePointerCapture?.(event.pointerId); } catch {}
  }
  document.addEventListener('pointerup', event => release(event, true));
  document.addEventListener('pointercancel', event => release(event, false));
  document.addEventListener('lostpointercapture', event => {
    if (activePointer?.slider === event.target) {
      const slider = activePointer.slider;
      slider.classList.remove('is-dragging');
      activePointer = null;
      if (isSeek(slider)) {
        delete slider.dataset.previewSeconds;
        PlayerController.updateProgressBar();
        FullLyricsPlayer?.syncPlayback?.();
      }
    }
  }, true);

  if (typeof PointerEvent === 'undefined') {
    document.addEventListener('click', event => {
      const slider = sliderFrom(event.target);
      if (slider) setFromClientX(slider, event.clientX, true);
    });
  }
  document.addEventListener('keydown', event => {
    const slider = sliderFrom(event.target);
    if (!slider) return;
    const key = event.key;
    const delta = (key === 'ArrowRight' || key === 'ArrowUp' || key === 'PageUp') ? 1 :
      (key === 'ArrowLeft' || key === 'ArrowDown' || key === 'PageDown') ? -1 : 0;
    if (!delta && key !== 'Home' && key !== 'End') return;
    event.preventDefault();
    event.stopPropagation();
    if (isSeek(slider)) {
      const duration = Number(audio.duration);
      if (!Number.isFinite(duration) || duration <= 0) return;
      const step = key.startsWith('Page') || event.shiftKey ? 10 : 5;
      const next = key === 'Home' ? 0 : key === 'End' ? duration :
        Number(audio.currentTime || 0) + delta * step;
      PlayerController.seekSeconds(next);
      PlayerController.updateProgressBar();
      FullLyricsPlayer?.syncPlayback?.();
    } else {
      const step = key.startsWith('Page') || event.shiftKey ? .1 : .05;
      const next = key === 'Home' ? 0 : key === 'End' ? 1 : currentVolume + delta * step;
      PlayerController.applyVolume(next);
    }
  }, true);
})();

function updatePlayPauseButton() { PlayerController.updatePlayPauseBtn(); }
function updateVolumeUI()        { PlayerController.updateVolumeUI(); }
function updateProgressBar()     { PlayerController.updateProgressBar(); }
function highlightCurrentTrack() { PlayerController.highlightCurrentTrack(); }
function getNextTrackIndex()     { return PlayerController.getNextIndex(); }
function startCrossfade(a)       { return PlayerController.startCrossfade(a); }

// crossfade polling interval (runs every 50ms)
try {
  let crossfadeTriggered = false;

  setInterval(async () => {
    const songTitle = document.getElementById('playerTitle')?.textContent || '';
    const mediaDuration = Number(audio.duration);
    const trackDuration = Number.isFinite(mediaDuration) && mediaDuration > 0
      ? mediaDuration
      : Number(queue[currentTrackIndex]?.duration || 0);
    const fadeSeconds = Number(crossfadeDuration) || 0;
    const remaining = trackDuration - audio.currentTime;

    if (!isCrossfading && !crossfadeTriggered && fadeSeconds > 0 &&
        trackDuration > 0 && remaining > 0 && remaining <= fadeSeconds) {
      crossfadeTriggered = true;
      try {
        await PlayerController.startCrossfade(audio);
      } finally {
        crossfadeTriggered = false;
      }
    }
    if (songTitle != "No track playing") {
      try {
      if (queue[currentTrackIndex]?.title && queue[currentTrackIndex].title.slice(0, 3) != songTitle.slice(0, 3)) {
        updatePlayerUIWithoutAAB(queue[currentTrackIndex]);
      }
      } catch (e) {}
    }
  }, 50);
} catch (e) {}

// ============================================================================
// PLAYBACK & TRACK PLAY
// ============================================================================

async function playTrackAtIndex(where, a, index) {
  if (!uqInternal) uqReturnIndex = -1;
  uqInternal = false;
  if (index < 0 || index >= queue.length) return;
  // Any direct jump to a track (queue click, search result, album track, etc.) must cancel
  // an in-flight crossfade the same way manual next/previous do — otherwise the crossfade's
  // background fade can still complete afterward and clobber currentTrackIndex/audio state.
  PlayerController.cancelCrossfade();
  shuffleRecord(index);
  currentTrackIndex = index;
  const track = queue[index];
  const request = PlayerController.trackRequest = (PlayerController.trackRequest || 0) + 1;
  const stale = () => request !== PlayerController.trackRequest || queue[currentTrackIndex]?.uid !== track.uid;
  lyricsManager?.beginTrackPlayback(track, where, request);
  if (lyricsManager) void lyricsManager.onTrackChange().catch(error => console.warn('Lyrics track change failed', error));
  console.log('playTrackAtIndex called, track:', track?.title);

  try {
    if (!a.paused) a.pause();
    a.src = ''; a.load();
    await new Promise(r => setTimeout(r, 50));
    if (stale()) return;

    if (track.type === 'youtube' && !track.src) { toast('Track still loading...'); return; }
    if (!audioContext) AudioEngine.init();
    try { if (audioContext && audioContext.state !== 'running') await audioContext.resume(); } catch (e) {}
    if (stale()) return;
    if (audioContext) {
      try {
        const chain = AudioEngine.buildChainFor(a);
        chain.fadeNode.gain.cancelScheduledValues(audioContext.currentTime);
        chain.fadeNode.gain.setValueAtTime(1, audioContext.currentTime);
      } catch (e) {}
    }
    a.playbackRate = playbackSpeed;
    audio.playbackRate = playbackSpeed;
    audio2.playbackRate = playbackSpeed;

    const audioSrc = await streamingManager.prepareTrackForPlayback(track);
    if (stale()) return;
    streamingManager.setPlaybackSource(a, track, audioSrc);
    a.currentTime = where;
    lyricsManager?.finishTrackPlayback(track, request);
    a.playbackRate = playbackSpeed;
    audio.playbackRate = playbackSpeed;
    audio2.playbackRate = playbackSpeed;
    await a.play();
    if (stale()) return;
    a.playbackRate = playbackSpeed;
    audio.playbackRate = playbackSpeed;
    audio2.playbackRate = playbackSpeed;
    isPlaying1 = true;
isPlaying2 = true;
    consecutivePlayFailures = 0;

    recordPlay(track);
    const imagethingy = document.getElementById('playerImg');
    imagethingy.style.display = "";
    updatePlayerUI(track);
    PlayerController.updatePlayPauseBtn();
    PlayerController.highlightCurrentTrack();
    if (!waveformData.has(track.uid)) AudioEngine.generateWaveform(track);
    if (lyricsManager?.isOpen) lyricsManager.onTrackChange();

    const theArtist = document.getElementById('playerArtist').innerText.split(',')[0];
    const img = document.getElementById('playerImg');
    const theTtitle = document.getElementById('playerTitle').innerText;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: theTtitle,
      artist: theArtist,
      artwork: [{ src: img.src || 'data:image/png;base64,', sizes: '512x512', type: 'image/jpeg' }]
    });
  } catch (error) {
    if (stale()) return;
    console.error('Error playing track:', error);
    if (error.name === 'AbortError') return;

    consecutivePlayFailures++;
    if (consecutivePlayFailures >= MAX_CONSECUTIVE_PLAY_FAILURES) {
      // Several tracks in a row failed to load — likely a systemic problem (e.g. IndexedDB
      // connection broken) rather than one bad track. Stop auto-skipping so we don't silently
      // cycle through the whole queue; surface a persistent error and pause instead.
      consecutivePlayFailures = 0;
      toast('Playback stopped: multiple tracks failed to load. Check your connection/storage.');
      isPlaying1 = false;
isPlaying2 = false;
      PlayerController.updatePlayPauseBtn();
      return;
    }

    toast('Error playing track');
    nextTrack(0, false);
    const imagethingy = document.getElementById('playerImg');
    imagethingy.style.display = "";
    updatePlayerUI(queue[currentTrackIndex]);
    const theArtist = document.getElementById('playerArtist').innerText.split(',')[0];
    const img = document.getElementById('playerImg');
    const theTtitle = document.getElementById('playerTitle').innerText;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: theTtitle,
      artist: theArtist,
      artwork: [{ src: img.src || 'data:image/png;base64,', sizes: '512x512', type: 'image/jpeg' }]
    });
  }
}

// ============================================================================
// PLAYBACK STATS & RECORD PLAY
// ============================================================================

function recordPlay(track) {
  Stats.recordPlay(track);

  playHistory.unshift({ track: track.uid, title: track.title, artist: track.artist, albumArt: track.albumArt, time: new Date().toISOString() });
  if (playHistory.length > 50) playHistory.pop();

  if (!playStats.trackStats[track.uid]) {
    playStats.trackStats[track.uid] = { title: track.title, artist: track.artist, albumArt: track.albumArt, plays: 0, totalTime: 0 };
  }
  playStats.trackStats[track.uid].plays++;
  playStats.totalPlays++;

  if (lyricsManager?.isOpen) lyricsManager.onTrackChange();
  
  const img = document.getElementById('playerImg');
  const theTtitle = document.getElementById('playerTitle').innerText;
  const theArtist = document.getElementById('playerArtist').innerText.split(',')[0];
   navigator.mediaSession.metadata = new MediaMetadata({
      title: theTtitle,
      artist: theArtist,
      artwork: [{ src: img.src || 'data:image/png;base64,', sizes: '512x512', type: 'image/jpeg' }]
    });
}

function updatePlayTime(seconds) {
  if (currentTrackIndex === -1) return;
  const track = queue[currentTrackIndex];
  if (!track) return;
  Stats.updatePlayTime(seconds);
  if (!playStats.trackStats[track.uid]) return;
  playStats.trackStats[track.uid].totalTime += seconds;
  playStats.totalTime += seconds;
}

setInterval(() => {
  if ((isPlaying1 || isPlaying2) && currentTrackIndex !== -1 && queue[currentTrackIndex]) {
    Stats.updatePlayTime(1);
  }
}, 1000);

// ============================================================================
// PLAYER UI
// ============================================================================

function updateGlassHomeHero(track) {
  const heroArt = document.getElementById('heroArt');
  const heroTitle = document.getElementById('heroTitle');
  const heroArtist = document.getElementById('heroArtist');
  const heroStatus = document.getElementById('heroStatus');
  const heroTrackCount = document.getElementById('heroTrackCount');
  const heroQueueCount = document.getElementById('heroQueueCount');
  const totalSongs = Array.isArray(tracks) ? tracks.length : 0;
  const queueSongs = Array.isArray(queue) ? queue.length : 0;
  const activeTrack = track || queue[currentTrackIndex];

  if (heroTrackCount) heroTrackCount.textContent = totalSongs.toLocaleString();
  if (heroQueueCount) heroQueueCount.textContent = queueSongs.toLocaleString();
  if (heroTitle) heroTitle.textContent = activeTrack?.title || 'No track playing';
  if (heroArtist) heroArtist.textContent = activeTrack?.artist || (totalSongs ? 'Choose something from your library' : 'Select a track to begin');
  if (heroStatus) {
    const queueText = queueSongs === 1 ? '1 song in queue' : `${queueSongs} songs in queue`;
    const libraryText = totalSongs === 1 ? '1 saved song' : `${totalSongs} saved songs`;
    heroStatus.textContent = totalSongs ? `${queueText} • ${libraryText}` : '0 songs ready';
  }
  if (heroArt) {
    if (activeTrack?.albumArt) {
      heroArt.style.backgroundImage = `linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0)), url("${activeTrack.albumArt}")`;
    } else {
      heroArt.style.backgroundImage = '';
    }
  }
  updateFavoriteNowButton();
}

function updatePlayerUIWithoutAAB(track) {
  const title = document.getElementById('playerTitle');
  const artist = document.getElementById('playerArtist');
  const img = document.getElementById('playerImg');

  if (title) title.textContent = track.title || 'Unknown Track';
  if (artist) artist.textContent = track.artist || 'Unknown Artist';
  if (img) img.src = track.albumArt || '';

  updateGlassHomeHero(track);
  updateMiniPlayer(track);
  navigator.mediaSession.metadata = new MediaMetadata({
      title: title.textContent,
      artist: artist.textContent.split(",")[0],
      artwork: [{ src: img.src || 'data:image/png;base64,', sizes: '512x512', type: 'image/jpeg' }]
  });
}

function updatePlayerUI(track) {
  const title = document.getElementById('playerTitle');
  const artist = document.getElementById('playerArtist');
  const img = document.getElementById('playerImg');

  if (title) title.textContent = track.title || 'Unknown Track';
  if (artist) artist.textContent = track.artist || 'Unknown Artist';
  if (img) img.src = track.albumArt || '';

  updateGlassHomeHero(track);
  updateMiniPlayer(track);
  ThemeManager.applyAlbumColors(track);
  FullLyricsPlayer.syncTrackInfo();
  navigator.mediaSession.metadata = new MediaMetadata({
      title: title.textContent,
      artist: artist.textContent.split(",")[0],
      artwork: [{ src: img.src || 'data:image/png;base64,', sizes: '512x512', type: 'image/jpeg' }]
  });
}

function noAlbumArtBackground() {
  albumArtBackground = !albumArtBackground;
  localStorage.setItem('youtifiy_aab', albumArtBackground ? 'on' : 'off');
  if (aab_button) aab_button.setAttribute('aria-checked', albumArtBackground ? 'true' : 'false');
  if (!albumArtBackground) ThemeManager.resetToDefault(false);
}

function togglePerformanceMode() {
  performanceModeEnabled = !performanceModeEnabled;
  localStorage.setItem('youtify_performance_mode', performanceModeEnabled ? 'on' : 'off');
  if (performanceModeButton) performanceModeButton.setAttribute('aria-checked', performanceModeEnabled ? 'true' : 'false');
  document.body.classList.toggle('performance-mode', performanceModeEnabled);
  if (document.body.classList.contains('performance-mode')) {
   document.body.style.background = 'var(--accent)';
  }
  LyricsBackdrop.sync();
}

function toggleSidebarPosition() {
  sidebarBottom = !sidebarBottom;
  localStorage.setItem('youtify_sidebar_bottom', sidebarBottom ? 'on' : 'off');
  if (sidebarPosButton) sidebarPosButton.setAttribute('aria-checked', sidebarBottom ? 'true' : 'false');
  document.body.classList.toggle('sidebar-bottom', sidebarBottom);
}

// ============================================================================
// MINI PLAYER
// ============================================================================

function updateMiniPlayer(track) {
  const mini = document.getElementById('miniPlayer');
  if (!mini || !track) { if (mini) mini.classList.remove('show'); return; }
  const img    = document.getElementById('miniImg');
  const title  = document.getElementById('miniTitle');
  const artist = document.getElementById('miniArtist');
  const btn    = document.getElementById('miniPlayBtn');
  if (img)    img.src         = track.albumArt || '';
  if (title)  title.textContent  = track.title || 'Unknown';
  if (artist) artist.textContent = track.artist || 'Unknown Artist';
  if (btn)    btn.textContent = (isPlaying1 || isPlaying2) ? '⏸' : '▶';
  mini.classList.add('show');
}

function initMiniPlayer() {
  const mainContent = document.getElementById('mainContent');
  const miniPlayer  = document.getElementById('miniPlayer');
  if (!mainContent || !miniPlayer) return;
  mainContent.addEventListener('scroll', function () {
    if (this.scrollTop > 100 && currentTrackIndex !== -1) miniPlayer.classList.add('show');
    else if (this.scrollTop < 50) miniPlayer.classList.remove('show');
  });
}

// ============================================================================
// QUEUE MANAGER
// ============================================================================

class QueueManager {
  static render(query = getQueueSearchQuery()) {
    //setStorageInfo();
    const queueList = document.getElementById('queueList');
    if (!queueList) return;
    if (typeof updateGlassHomeHero === 'function') updateGlassHomeHero(queue[currentTrackIndex]);
    const normalizedQuery = String(query || '').trim().toLowerCase();
    const isFiltered = normalizedQuery.length > 0;

    if (queue.length === 0) {
      QueueManager.updateSearchControls(0, 0, isFiltered, []);
      queueList.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg></div><div class="empty-title">Your queue is empty</div><div class="empty-subtitle">Import some music to get started</div></div>`;
      return;
    }

    const entries = queue
      .map((track, index) => ({ track, index }))
      .filter(({ track }) => {
        if (!isFiltered) return true;
        return Utils.matchesTrack(track, normalizedQuery);
      });
    QueueManager.updateSearchControls(entries.length, queue.length, isFiltered, entries.map(entry => entry.track));

    if (entries.length === 0) {
      queueList.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></div><div class="empty-title">No songs found</div><div class="empty-subtitle">Clear the search to see the full queue</div></div>`;
      return;
    }

    queueList.innerHTML = entries.map(({ track, index }) => {
      const dur = (track.duration && !isNaN(track.duration) && track.duration > 0) ? Utils.formatTime(track.duration) : '--:--';
      const dragAttrs = isFiltered ? '' : `draggable="true" ondragstart="queueDragStart(event,${index})" ondragover="queueDragOver(event)" ondragleave="queueDragLeave(event)" ondrop="queueDrop(event,${index})" ondragend="queueDragEnd(event)"`;
      return `<div class="queue-item ${index === currentTrackIndex ? 'playing' : ''}" data-queue-index="${index}" onclick="playTrackAtIndex(0,audio,${index})" oncontextmenu="openTrackContextMenu(event,${index})" id="${Utils.escapeHtml(track.title || 'track')}" ${dragAttrs}>
        <div class="queue-number">${index + 1}</div>
        <img src="${track.albumArt || ''}" alt="" class="queue-img" onclick="event.stopPropagation();openTrackInfo('${track.uid}')" style="cursor:pointer;" title="Click for track info">
        <div class="queue-info">
          <div class="queue-track-title">${Utils.escapeHtml(track.title || 'Unknown Track')}</div>
          <div class="queue-track-artist">${Utils.escapeHtml(track.artist || 'Unknown Artist')}</div>
        </div>
        <div class="queue-actions">
          <button class="queue-action-btn" onclick="event.stopPropagation();openTrackInfo('${track.uid}')" title="Track info"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></button>
          <button class="queue-action-btn" onclick="event.stopPropagation();openAddToPlaylist(${index})" title="Add to playlist"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="12" y2="6"></line><line x1="3" y1="12" x2="12" y2="12"></line><line x1="3" y1="18" x2="9" y2="18"></line><line x1="18" y1="10" x2="18" y2="20"></line><line x1="13" y1="15" x2="23" y2="15"></line></svg></button>
          <button class="queue-action-btn" onclick="event.stopPropagation();addToUserQueue(${index})" title="Add to queue" style="font-weight:700;font-size:18px">+</button>
          <button class="queue-action-btn" onclick="event.stopPropagation();removeFromQueue(${index})" title="Remove"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
        </div>
        <div class="queue-duration" id="duration-${track.uid}">${dur}</div>
      </div>`;
    }).join('');

    QueueManager.loadMissingDurations();

    // Avoid per-node observers here; long libraries stay smoother with CSS content-visibility.
  }

  static updateSearchControls(visibleCount, totalCount, isFiltered, visibleTracks = queue) {
    const statusEl = document.getElementById('QueueSearchStatus');
    const clearBtn = document.getElementById('clearQueueSearchBtn');
    if (statusEl) {
      const seconds = visibleTracks.reduce((sum, track) => {
        const duration = Number(track?.duration || 0);
        return Number.isFinite(duration) && duration > 0 ? sum + duration : sum;
      }, 0);
      const durationText = seconds > 0 ? ` • ${Utils.formatDuration(seconds)}` : '';
      statusEl.textContent = isFiltered
        ? `${visibleCount} of ${totalCount} shown${durationText}`
        : `${totalCount} ${totalCount === 1 ? 'song' : 'songs'}${durationText}`;
    }
    if (clearBtn) clearBtn.style.display = isFiltered ? 'inline-flex' : 'none';
  }

  static refreshSearchStatus() {
    const entries = getVisibleQueueEntries();
    const isFiltered = getQueueSearchQuery().length > 0;
    QueueManager.updateSearchControls(entries.length, queue.length, isFiltered, entries.map(entry => entry.track));
  }

  static durationPending = new Map();
  static durationReading = new Set();
  static durationWorkers = 0;

  static loadMissingDurations() {
    for (const track of queue) {
      if (Number.isFinite(Number(track.duration)) && Number(track.duration) > 0) continue;
      if (track.type === 'youtube' && !track.src) continue;
      if (track.durationRetryAfter > Date.now() || this.durationReading.has(track)) continue;
      this.durationPending.set(track, track);
    }
    while (this.durationWorkers < 3 && this.durationPending.size) {
      const track = this.durationPending.keys().next().value;
      this.durationPending.delete(track);
      if (!queue.includes(track)) continue;
      this.durationWorkers++; this.durationReading.add(track);
      this.getAudioDuration(track).then(duration => {
        if (!Number.isFinite(duration) || duration <= 0) throw new Error('Duration unavailable');
        track.duration = duration;
        const el = document.getElementById(`duration-${track.uid}`);
        if (el) el.textContent = Utils.formatTime(duration);
      }).catch(() => { track.durationRetryAfter = Date.now() + 60000; }).finally(() => {
        this.durationWorkers--; this.durationReading.delete(track);
        QueueManager.refreshSearchStatus();
        QueueManager.loadMissingDurations();
      });
    }
  }

  static getAudioDuration(track) {
    return new Promise((resolve, reject) => {
      let probe = null, src = '', temporary = false, finished = false;
      const finish = (error, duration) => {
        if (finished) return;
        finished = true; clearTimeout(timeout);
        if (probe) { probe.onloadedmetadata = probe.onerror = null; probe.removeAttribute('src'); probe.load(); }
        if (temporary && src) URL.revokeObjectURL(src);
        if (error) reject(error); else resolve(duration);
      };
      const timeout = setTimeout(() => finish(new Error('Timeout loading duration')), 10000);
      (async () => {
        if (track.type === 'import' && track.file) {
          src = URL.createObjectURL(track.file); temporary = true;
        } else if (track.type === 'folder' && track.fileHandle) {
          const file = await track.fileHandle.getFile();
          if (finished) return;
          src = URL.createObjectURL(file); temporary = true;
        } else if (track.type === 'local' && track.idbId) {
          src = await streamingManager.prepareTrackForPlayback(track);
        } else { src = track.src; }
        if (finished) return;
        if (!src) throw new Error('No source available');
        probe = new Audio();
        probe.preload = 'metadata';
        probe.onloadedmetadata = () => finish(null, probe.duration);
        probe.onerror = () => finish(new Error('Failed to load audio metadata'));
        probe.src = src;
      })().catch(error => finish(error));
    });
  }

  static rebuild() {
    const currentUid = queue[currentTrackIndex]?.uid;
    queue = [...tracks];
    if (currentUid) {
      const nextIndex = queue.findIndex(t => t.uid === currentUid);
      currentTrackIndex = nextIndex;
    }
    QueueManager.render();
    lyricsManager?.updateLyricPreloads();
    if (currentView === 'playlists' && typeof PlaylistManager !== 'undefined') PlaylistManager.refresh();
    /*setStorageInfo();*/
  }

  static rememberRemoval(entries) {
    this.lastRemoval = { entries, expires: Date.now() + 30000 };
    toast('Removed from queue', 30000);
    const host = document.getElementById('toastMessage');
    if (!host) return;
    const undo = document.createElement('button');
    undo.type = 'button'; undo.className = 'btn secondary queue-undo'; undo.textContent = 'Undo';
    undo.addEventListener('click', () => QueueManager.undoRemoval());
    host.appendChild(undo);
  }

  static undoRemoval() {
    const saved = this.lastRemoval;
    this.lastRemoval = null;
    if (!saved || saved.expires < Date.now()) { toast('Undo expired'); return; }
    const currentUid = queue[currentTrackIndex]?.uid;
    let restored = 0;
    saved.entries.forEach(({ track, index }) => {
      if (queue.some(item => item.uid === track.uid)) return;
      queue.splice(Math.min(index, queue.length), 0, track); restored++;
    });
    if (currentUid) currentTrackIndex = queue.findIndex(track => track.uid === currentUid);
    QueueManager.render();
    toast(`Restored ${restored} song${restored === 1 ? '' : 's'}`);
  }

  static remove(index) {
    if (!Number.isInteger(index) || index < 0 || index >= queue.length) return;
    const removed = queue[index];
    queue.splice(index, 1);
    if (currentTrackIndex === index) {
      if (queue.length > 0) playTrackAtIndex(0, audio, Math.min(index, queue.length - 1));
      else { currentTrackIndex = -1; PlayerController.pause(); if (lyricsManager) void lyricsManager.onTrackChange(); }
    } else if (currentTrackIndex > index) {
      currentTrackIndex--;
    }
    QueueManager.render();
    QueueManager.rememberRemoval([{ track: removed, index }]);
  }

  static shuffle() {
    const currentTrack = queue[currentTrackIndex];
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    if (currentTrack) currentTrackIndex = queue.indexOf(currentTrack);
    QueueManager.render();
    toast('Queue shuffled');
  }

  static clear() {
    if (!confirm('Clear all tracks from queue?')) return;
    const entries = queue.map((track, index) => ({ track, index }));
    queue = [];
    currentTrackIndex = -1;
    PlayerController.pause();
    if (lyricsManager) void lyricsManager.onTrackChange();
    QueueManager.render();
    if (entries.length) QueueManager.rememberRemoval(entries);
  }
}

let dragSrcIndex = null;
const renderQueue       = () => QueueManager.render();
const rebuildQueue      = () => QueueManager.rebuild();
const removeFromQueue   = (i) => QueueManager.remove(i);
const shuffleQueue      = () => QueueManager.shuffle();
const clearQueue        = () => QueueManager.clear();
const getAudioDuration  = (t) => QueueManager.getAudioDuration(t);

/* ============================ QUEUE SORTING ============================
   Sorts the real `queue` array, so play order changes too — not just what's on
   screen. The currently playing track is re-found afterwards by identity, so
   sorting mid-song doesn't make the player jump to something else. */
let queueSort = { field: null, dir: 1 };

const queueCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

function queueSortKey(track, field) {
  if (field === "duration") {
    const d = Number(track && track.duration);
    return isNaN(d) ? 0 : d;
  }
  return String((track && track[field]) || "").trim().toLowerCase();
}

function sortQueueBy(field) {
  closeQueueSort();
  // NB: `queue` is declared with `let`, so it never lands on the window object.
  // Guarding against the window property made this bail out every single time.
  if (!Array.isArray(queue) || queue.length < 2) return;

  // clicking the same field again flips the direction
  if (queueSort.field === field) queueSort.dir = -queueSort.dir;
  else { queueSort.field = field; queueSort.dir = 1; }

  const playing = queue[currentTrackIndex];

  queue.sort((a, b) => {
    const ka = queueSortKey(a, field), kb = queueSortKey(b, field);
    // blanks always sink to the bottom, whichever way you're sorting
    const ea = (field === "duration") ? !ka : !String(ka).length;
    const eb = (field === "duration") ? !kb : !String(kb).length;
    if (ea !== eb) return ea ? 1 : -1;

    let d = (field === "duration") ? (ka - kb) : queueCollator.compare(ka, kb);
    if (d === 0) d = queueCollator.compare(String(a.title || ""), String(b.title || ""));
    return d * queueSort.dir;
  });

  if (playing) {
    const at = queue.indexOf(playing);
    if (at !== -1) currentTrackIndex = at;
  }

  QueueManager.render(typeof getQueueSearchQuery === "function" ? getQueueSearchQuery() : "");
  paintQueueSortState();
  if (typeof toast === "function") {
    const names = { title: "title", artist: "artist", album: "album", duration: "length" };
    toast(`Queue sorted by ${names[field] || field} (${queueSort.dir === 1 ? "A\u2013Z" : "Z\u2013A"})`);
  }
}

/* keeps every copy of the menu in sync — the home view markup exists twice */
function paintQueueSortState() {
  document.querySelectorAll(".queue-sort-menu [data-sort]").forEach((b) => {
    const active = b.dataset.sort === queueSort.field;
    b.classList.toggle("active", active);
    b.textContent = b.textContent.replace(/\s*[\u2191\u2193]$/, "");
    if (active) b.textContent += queueSort.dir === 1 ? " \u2191" : " \u2193";
  });
  document.querySelectorAll(".queue-sort-label").forEach((el) => {
    el.textContent = queueSort.field
      ? queueSort.field.charAt(0).toUpperCase() + queueSort.field.slice(1)
      : "Sort";
  });
}

function toggleQueueSort(event) {
  event.stopPropagation();
  const btn = event.currentTarget;
  const menu = btn.parentElement.querySelector(".queue-sort-menu");
  if (!menu) return;
  const open = menu.classList.contains("open");
  closeQueueSort();
  if (!open) { menu.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
}
function closeQueueSort() {
  document.querySelectorAll(".queue-sort-menu.open").forEach((m) => m.classList.remove("open"));
  document.querySelectorAll(".queue-sort-toggle").forEach((b) => b.setAttribute("aria-expanded", "false"));
}
document.addEventListener("click", (e) => {
  if (!e.target.closest || !e.target.closest(".queue-overflow")) closeQueueSort();
});

/* ============================ JAM PLAYER BRIDGE ============================
   The chat module lives in a separate ES module, so give it one
   explicit surface to drive the player through instead of reaching for a dozen
   script-scoped globals. Also means the tests can exercise a real seam. */
window.YoutifyPlayer = {
  /* YouTube tracks share a video id across libraries. Local files don't have
     one, so fall back to a normalised title|artist — good enough for two people
     who both have the same song, and it keeps jams working for local libraries
     instead of silently refusing to start. */
  keyFor(t) {
    if (!t) return null;
    if (t.id) return "yt:" + t.id;
    const norm = (x) => String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const title = norm(t.title);
    if (!title) return null;
    return "local:" + title + "|" + norm(t.artist);
  },
  nowPlaying() {
    const t = queue[currentTrackIndex];
    if (!t) return null;
    return {
      key: window.YoutifyPlayer.keyFor(t),
      id: t.id || null,
      title: t.title || "Unknown",
      artist: t.artist || "",
      duration: Number(t.duration) || 0,
      position: (audio && audio.currentTime) || 0,
      playing: !!(isPlaying1 || isPlaying2),
      rate: Number(playbackSpeed) || 1
    };
  },
  /* ---- share cards in chat (songs + themes) ---- */
  shareableTrack() {
    const t = queue[currentTrackIndex];
    if (!t) return null;
    const id = (typeof t.id === 'string' && /^[\w-]{11}$/.test(t.id)) ? t.id : null;
    return { id, title: t.title || 'Unknown', artist: t.artist || '' };
  },
  /* 'have' | 'downloading' | 'missing' for a track somebody shared */
  trackStatus(info) {
    const P = window.YoutifyPlayer;
    const key = P.keyFor({ id: info.id, title: info.title, artist: info.artist });
    const t = queue.find((x) => x && P.keyFor(x) === key);
    if (t) {
      if (['Fetching...', 'Downloading...', 'Retrying...'].includes(t.status)) return 'downloading';
      if (t.status !== 'Error') return 'have';
    }
    if (info.id && downloads.some((d) => d && d.id === info.id && d.status !== 'Error')) return 'downloading';
    return 'missing';
  },
  playShared(info) {
    const P = window.YoutifyPlayer;
    const idx = P.findIndexByKey(P.keyFor({ id: info.id, title: info.title, artist: info.artist }));
    if (idx < 0) return false;
    P.playAt(idx, 0);
    return true;
  },
  listCustomThemes() {
    return (Array.isArray(customThemes) ? customThemes : []).map((t) => ({ name: t.name, theme: Array.isArray(t.theme) ? t.theme.slice() : [] }));
  },
  /* Shared themes come from other people and go straight into a <style> rule,
     so only plain colours are allowed through and the name is scrubbed. */
  sanitizeTheme(raw) {
    try {
      if (!raw || typeof raw !== 'object' || !Array.isArray(raw.theme)) return null;
      if (raw.theme.length !== ThemeManager.THEME_CSS_VARS.length) return null;
      const name = String(raw.name || '').replace(/[^\p{L}\p{N} _.'\-]/gu, '').trim().slice(0, 30);
      if (!name) return null;
      const OK = /^(#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.,%\s\/deg-]+\)|[0-9.,\s]+|[a-z]{3,20})$/i;
      const colors = raw.theme.map((v) => String(v == null ? '' : v).trim());
      if (colors.some((c) => c.length > 60 || !OK.test(c))) return null;
      return { name, theme: colors };
    } catch (e) { return null; }
  },
  installTheme(raw) {
    const theme = window.YoutifyPlayer.sanitizeTheme(raw);
    if (!theme) { toast('That theme looks broken'); return false; }
    // a shared theme must never replace one of the built-in looks
    if (['dark', 'default', 'darkgreen', 'coffee', 'og', 'violet', 'red', 'darkred'].includes(theme.name.toLowerCase())) theme.name += ' (shared)';
    const idx = customThemes.findIndex((t) => t.name === theme.name);
    if (idx !== -1) {
      const same = JSON.stringify(customThemes[idx].theme) === JSON.stringify(theme.theme);
      if (!same && !confirm(`You already have a theme called "${theme.name}". Overwrite it?`)) return false;
      customThemes[idx] = theme;
    } else customThemes.push(theme);
    localStorage.setItem('youtifiy_custom_themes', JSON.stringify(customThemes)); ThemeSync.changed();
    ThemeManager.applyCSS(theme);
    ThemeManager.addToGrid(theme);
    ThemeManager.clearAABInlineOverrides();
    ThemeManager.hideBlobs();
    document.documentElement.style.removeProperty('--glass-tint');
    document.documentElement.setAttribute('data-theme', theme.name);
    ThemeManager.applyAccentInk();
    localStorage.setItem('theme', theme.name);
    ThemeManager.selectSwatch(theme.name);
    toast('Theme added: ' + theme.name);
    return true;
  },
  findIndexByKey(key) {
    if (!key) return -1;
    return queue.findIndex((t) => t && window.YoutifyPlayer.keyFor(t) === key);
  },
  position() { return (audio && audio.currentTime) || 0; },
  // crossfade swaps which physical <audio> is active, so listeners need to ask
  isActiveElement(el) { return !!el && el === audio; },
  speed() { return Number(playbackSpeed) || 1; },
  /* Sets playback speed the same way the slider does, and moves the sliders so
     the UI doesn't lie about what's playing. */
  setSpeed(rate) {
    rate = Math.min(2, Math.max(0.1, Number(rate) || 1));
    try {
      const slider = document.getElementById('speedSlider');
      if (slider) { slider.value = rate; slider.dispatchEvent(new Event('input', { bubbles: true })); }
    } catch (e) {}
    try { AudioEngine.setPlaybackSpeed(rate); } catch (e) {}   // exact value (slider snaps to 0.05 steps)
  },
  isPlaying() { return !!(isPlaying1 || isPlaying2); },
  seek(pos) { try { if (audio) audio.currentTime = Math.max(0, pos); } catch (e) {} },
  pause() { try { PlayerController.pause(); } catch (e) {} },
  resume() { try { PlayerController.resume(); } catch (e) {} },
  async playAt(index, pos) {
    if (index < 0 || index >= queue.length) return false;
    await playTrackAtIndex(Math.max(0, pos || 0), audio, index);
    return true;
  },
  /* Kicks off the normal download pipeline for a video id the guest is missing. */
  fetchById(id, title, artist) {
    if (!id) return false;
    if (typeof apiKey !== "undefined" && !apiKey) return false;
    if (downloads.some((d) => d && d.id === id)) return true;   // already on the way
    const track = {
      uid: Utils.generateUID(), type: "youtube", id,
      title: title || ("YT: " + id), artist: artist || "YouTube",
      status: "Fetching...", src: null, albumArt: null, duration: 0, progress: 0
    };
    downloads.push(track);
    try { QueueManager.rebuild(); QueueManager.render(); renderDownloads(); } catch (e) {}
    try { youtubeAPI.download(track); } catch (e) { return false; }
    return true;
  }
};

function queueDragStart(e, index) { dragSrcIndex = index; e.currentTarget.style.opacity = '0.4'; e.dataTransfer.effectAllowed = 'move'; }
function queueDragOver(e) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; e.currentTarget.style.borderTop = '2px solid var(--accent)'; }
function queueDragLeave(e) { e.currentTarget.style.borderTop = ''; }
function queueDrop(e, toIndex) {
  e.preventDefault(); e.stopPropagation();
  e.currentTarget.style.borderTop = '';
  if (dragSrcIndex === null || dragSrcIndex === toIndex) return;
  const cur = queue[currentTrackIndex];
  const [moved] = queue.splice(dragSrcIndex, 1);
  queue.splice(toIndex, 0, moved);
  currentTrackIndex = queue.indexOf(cur);
  queueSort.field = null;          // hand-ordered now, so drop the sort label
  paintQueueSortState();
  QueueManager.render();
}
function queueDragEnd(e) {
  dragSrcIndex = null;
  document.querySelectorAll('.queue-item').forEach(el => el.style.borderTop = '');
}

// ============================================================================
// TRACK MANAGER — file import, metadata, info modal, duplicates
// ============================================================================

const writeMp3Tags = (() => {
  // Patch ID3 tags without decoding audio or reserializing unrelated frames.
  const textFrames = { title: 'TIT2', artist: 'TPE1', album: 'TALB' };
  const legacyOffsets = { title: 3, artist: 33, album: 63 };
  const encoder = new TextEncoder();

  function readSize(bytes, offset, width) {
    let value = 0;
    for (let i = offset; i < offset + 4; i++) {
      if (bytes[i] >= 2 ** width) throw new Error('The MP3 has an invalid tag size.');
      value = value * 2 ** width + bytes[i];
    }
    return value;
  }

  function writeSize(bytes, offset, value, width) {
    if (value >= 2 ** (width * 4)) throw new Error('The MP3 tags are too large to save.');
    for (let i = offset + 3; i >= offset; i--) {
      bytes[i] = value % 2 ** width;
      value = Math.floor(value / 2 ** width);
    }
  }

  function textPayload(value, version) {
    if (version === 4) return new Blob([Uint8Array.of(3), encoder.encode(value)]);

    const bytes = new Uint8Array(3 + value.length * 2);
    bytes.set([1, 0xff, 0xfe]); // ID3v2.3 UTF-16 with a little-endian BOM.
    const view = new DataView(bytes.buffer);
    for (let i = 0; i < value.length; i++) view.setUint16(3 + i * 2, value.charCodeAt(i), true);
    return new Blob([bytes]);
  }

  function makeFrame(id, payload, version) {
    const header = new Uint8Array(10);
    header.set(encoder.encode(id));
    writeSize(header, 4, payload.size, version === 4 ? 7 : 8);
    return new Blob([header, payload]);
  }

  function isFrontCover(frame) {
    if (frame[9] !== 0) throw new Error('The existing cover uses an unsupported MP3 tag format.');
    const mimeEnd = frame.indexOf(0, 11);
    if (mimeEnd === -1 || mimeEnd + 1 >= frame.length) throw new Error('The MP3 has an invalid picture tag.');
    return frame[mimeEnd + 1] === 3;
  }

  function patchTag(body, version, edits, cover) {
    const replacements = new Map();
    for (const [field, id] of Object.entries(textFrames)) {
      if (Object.hasOwn(edits, field)) {
        replacements.set(id, makeFrame(id, textPayload(edits[field], version), version));
      }
    }
    if (cover) {
      const picture = new Blob([Uint8Array.of(0), encoder.encode(cover.type), Uint8Array.of(0, 3, 0), cover]);
      replacements.set('APIC', makeFrame('APIC', picture, version));
    }

    // Put the new front cover before any other pictures for readers that display the first APIC.
    const frames = [...replacements.values()];
    let offset = 0;
    while (offset < body.length && body[offset] !== 0) {
      const id = String.fromCharCode(...body.subarray(offset, offset + 4));
      if (offset + 10 > body.length || !/^[A-Z0-9]{4}$/.test(id)) {
        throw new Error('The MP3 has an invalid tag frame.');
      }
      const end = offset + 10 + readSize(body, offset + 4, version === 4 ? 7 : 8);
      if (end > body.length) throw new Error('The MP3 has an incomplete tag frame.');
      const frame = body.subarray(offset, end);
      if (!replacements.has(id) || (id === 'APIC' && !isFrontCover(frame))) frames.push(frame);
      offset = end;
    }
    if (body.subarray(offset).some(byte => byte !== 0)) throw new Error('The MP3 has invalid tag padding.');

    // Reuse available padding so small edits can keep the audio at its original offset.
    const padding = Math.max(0, body.length - frames.reduce((size, frame) => size + (frame.size ?? frame.length), 0));
    const header = Uint8Array.of(0x49, 0x44, 0x33, version, 0, 0, 0, 0, 0, 0);
    const updated = new Blob([...frames, new Uint8Array(padding)]);
    writeSize(header, 6, updated.size, 7);
    return new Blob([header, updated]);
  }

  async function buildMp3(file, edits, cover) {
    if (!/\.mp3$/i.test(file.name)) throw new Error('Writing tags to the original file is supported for MP3s only.');
    if (cover && (!/^image\/[a-z0-9.+-]+$/i.test(cover.type) || !cover.size)) {
      throw new Error('Choose a valid image for the cover.');
    }

    const tags = [];
    let audioStart = 0;
    let header = new Uint8Array(await file.slice(0, 10).arrayBuffer());
    while (header[0] === 0x49 && header[1] === 0x44 && header[2] === 0x33) {
      const version = header[3];
      if (header.length < 10 || (version !== 3 && version !== 4) || header[4] !== 0 || header[5] !== 0) {
        throw new Error('This MP3 uses an unsupported ID3 tag layout.');
      }
      const end = audioStart + 10 + readSize(header, 6, 7);
      if (end > file.size) throw new Error('The MP3 has an incomplete ID3 tag.');
      const body = new Uint8Array(await file.slice(audioStart + 10, end).arrayBuffer());
      tags.push(patchTag(body, version, edits, cover));
      audioStart = end;
      header = new Uint8Array(await file.slice(audioStart, audioStart + 10).arrayBuffer());
    }

    if (header.length < 4 || header[0] !== 0xff || (header[1] & 0xe6) !== 0xe2 ||
        (header[1] & 0x18) === 0x08 || (header[2] & 0xf0) === 0xf0 || (header[2] & 0x0c) === 0x0c) {
      throw new Error('The file does not have a recognizable MP3 audio header.');
    }

    const legacy = new Uint8Array(await file.slice(-128).arrayBuffer());
    const hasLegacyTag = legacy.length === 128 && legacy[0] === 0x54 && legacy[1] === 0x41 && legacy[2] === 0x47;
    if (tags.length === 0) {
      const initial = {};
      if (hasLegacyTag) {
        for (const [field, start] of Object.entries(legacyOffsets)) {
          initial[field] = String.fromCharCode(...legacy.subarray(start, start + 30)).replace(/\0.*$/, '').trimEnd();
        }
      }
      tags.push(patchTag(new Uint8Array(), 3, { ...initial, ...edits }, cover));
    }
    if (!hasLegacyTag) return new Blob([...tags, file.slice(audioStart)], { type: file.type });

    // Keep existing ID3v1 text fields in sync for players that still read them.
    for (const [field, start] of Object.entries(legacyOffsets)) {
      if (!Object.hasOwn(edits, field)) continue;
      legacy.fill(0, start, start + 30);
      const chars = Array.from(edits[field]).slice(0, 30);
      legacy.set(chars.map(char => char.codePointAt(0) <= 255 ? char.codePointAt(0) : 0x3f), start);
    }
    return new Blob([...tags, file.slice(audioStart, file.size - 128), legacy], { type: file.type });
  }

  return async function writeMp3Tags(handle, edits, cover) {
    const original = await handle.getFile();
    const updated = await buildMp3(original, edits, cover);
    const writable = await handle.createWritable({ mode: 'exclusive' });
    try {
      const current = await handle.getFile();
      if (current.size !== original.size || current.lastModified !== original.lastModified) {
        throw new Error('The file changed while preparing the save. Try again.');
      }
      await writable.write(updated);
      await writable.close();
      return updated.size;
    } catch (error) {
      await writable.abort().catch(() => {});
      throw error;
    }
  };
})();

class TrackManager {
  static savingTracks = new Set();

  static async processAudioFile(file) {
    const metadata = await TrackManager.extractMetadata(file);
    return {
      uid: Utils.generateUID(),
      title: metadata.title || file.name.replace(/\.[^/.]+$/, ''),
      artist: metadata.artist || 'Unknown Artist',
      album: metadata.album || 'Unknown Album',
      albumArt: metadata.picture || '',
      duration: metadata.duration || 0,
      src: null,
      file: null,
      type: 'local',
      fileSize: file.size,
      mimeType: file.type
    };
  }

  static extractMetadata(file) {
    return new Promise((resolve) => {
      if (typeof jsmediatags === 'undefined') { resolve({}); return; }
      jsmediatags.read(file, {
        onSuccess: (tag) => {
          const tags = tag.tags;
          let picture = '';
          if (tags.picture) {
            const { data, format } = tags.picture;
            // Convert in chunks — String.fromCharCode.apply(null, data) blows the call
            // stack (RangeError) on large embedded album art because every byte becomes
            // a separate function argument.
            const bytes = new Uint8Array(data);
            const chunkSize = 0x8000; // 32768
            let binary = '';
            for (let i = 0; i < bytes.length; i += chunkSize) {
              binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
            }
            picture = `data:${format};base64,${btoa(binary)}`;
          }
          resolve({ title: tags.title, artist: tags.artist, album: tags.album, picture, duration: 0 });
        },
        onError: () => resolve({})
      });
    });
  }

  static openInfo(trackUid) {
    const track = tracks.find(t => t.uid === trackUid) || queue.find(t => t.uid === trackUid);
    if (!track) return;

    const stats = Stats.getStats();
    const trackStats = stats.trackStats[trackUid] || { plays: 0, totalTime: 0 };
    let pendingCover = null;
    let previewUrl = '';
    const modal = Utils.createModal('Track Info', true, () => URL.revokeObjectURL(previewUrl));
    const onDisk = track.type === 'folder' && Boolean(track.fileHandle);
    const mp3 = /\.mp3$/i.test(track.fileHandle?.name || track._fileName || '');

    modal.body.innerHTML = `
      <div class="track-info-modal dialog-stack">
        <div class="track-info-header dialog-card">
          <button type="button" data-change-cover aria-label="Change cover art" title="Change cover art" style="padding:0;border:0;background:none;cursor:pointer;flex-shrink:0;">
            <img class="track-info-cover" id="trackInfoCover" alt="">
          </button>
          <div class="track-info-details">
            <h3>${Utils.escapeHtml(track.title || 'Unknown')}</h3>
            <p>Artist: ${Utils.escapeHtml(track.artist || 'Unknown')}</p>
            <p>Album: ${Utils.escapeHtml(track.album || 'Unknown')}</p>
            <p>Duration: ${Utils.formatTime(track.duration)}</p>
            <p>Type: ${track.type || 'local'}</p>
          </div>
        </div>
        <div class="track-info-stats dialog-card">
          <div class="stat-item"><div class="stat-value">${trackStats.plays}</div><div class="stat-label">Plays</div></div>
          <div class="stat-item"><div class="stat-value">${Utils.formatTime(trackStats.totalTime)}</div><div class="stat-label">Listen Time</div></div>
          <div class="stat-item"><div class="stat-value" data-track-size>${track.fileSize ? Utils.formatFileSize(track.fileSize) : 'N/A'}</div><div class="stat-label">Size</div></div>
        </div>
        <form class="dialog-card" data-track-editor>
          <h3 class="dialog-card-title">Edit Metadata</h3>
          <div class="form-group"><label class="form-label" for="editTitle">Title</label><input type="text" class="form-input" id="editTitle"></div>
          <div class="form-group"><label class="form-label" for="editArtist">Artist</label><input type="text" class="form-input" id="editArtist"></div>
          <div class="form-group"><label class="form-label" for="editAlbum">Album</label><input type="text" class="form-input" id="editAlbum"></div>
          <input type="file" accept="image/*" data-cover-file hidden>
          <p class="dialog-card-description">${onDisk
            ? (mp3 ? 'Edits are saved to the original MP3.' : 'Writing to the original file is supported for MP3s only.')
            : 'Edits apply in Youtify only.'}</p>
          <div class="dialog-actions">
            <button class="btn primary" type="submit">Save Changes</button>
            <button class="btn secondary" type="button" onclick="findDuplicates('${track.uid}')">Find Duplicates</button>
          </div>
          <p class="dialog-card-description" data-save-status role="status"></p>
        </form>
      </div>`;

    const form = modal.body.querySelector('[data-track-editor]');
    const coverButton = modal.body.querySelector('[data-change-cover]');
    const coverImage = coverButton.querySelector('img');
    const coverInput = form.querySelector('[data-cover-file]');
    const saveButton = form.querySelector('[type="submit"]');
    const status = form.querySelector('[data-save-status]');
    const inputs = { title: form.querySelector('#editTitle'), artist: form.querySelector('#editArtist'), album: form.querySelector('#editAlbum') };
    const saved = {};
    for (const [field, input] of Object.entries(inputs)) {
      input.value = track[field] || '';
      saved[field] = input.value;
    }
    coverImage.src = track.albumArt || '';

    coverButton.addEventListener('click', () => coverInput.click());
    coverInput.addEventListener('change', () => {
      const file = coverInput.files[0];
      coverInput.value = '';
      if (!file || saveButton.disabled) return;
      if (!file.type.startsWith('image/') || !file.size) {
        status.textContent = 'Choose a valid image for the cover.';
        return;
      }
      URL.revokeObjectURL(previewUrl);
      pendingCover = file;
      previewUrl = URL.createObjectURL(file);
      coverImage.src = previewUrl;
      status.textContent = '';
    });

    form.addEventListener('submit', async event => {
      event.preventDefault();
      const edits = Object.fromEntries(Object.entries(inputs)
        .filter(([field, input]) => input.value !== saved[field])
        .map(([field, input]) => [field, input.value]));
      if (saveButton.disabled || TrackManager.savingTracks.has(track.uid)) return;
      if (!Object.keys(edits).length && !pendingCover) {
        status.textContent = 'No changes to save.';
        return;
      }

      const controls = [saveButton, coverButton, ...Object.values(inputs)];
      controls.forEach(control => { control.disabled = true; });
      TrackManager.savingTracks.add(track.uid);
      status.textContent = 'Saving…';
      try {
        await TrackManager.saveInfo(track, edits, pendingCover);
        Object.assign(saved, edits);
        pendingCover = null;
        coverImage.src = track.albumArt || '';
        URL.revokeObjectURL(previewUrl);
        previewUrl = '';
        modal.body.querySelector('.track-info-details h3').textContent = track.title || 'Unknown';
        const [artistLabel, albumLabel] = modal.body.querySelectorAll('.track-info-details p');
        artistLabel.textContent = `Artist: ${track.artist || 'Unknown'}`;
        albumLabel.textContent = `Album: ${track.album || 'Unknown'}`;
        if (track.fileSize) modal.body.querySelector('[data-track-size]').textContent = Utils.formatFileSize(track.fileSize);
        status.textContent = onDisk ? 'Saved to the original MP3.' : 'Saved in Youtify.';
        toast(status.textContent);
      } catch (error) {
        const message = {
          NotAllowedError: 'Allow write access to save changes to the original file.',
          SecurityError: 'Write access is unavailable. Reopen the folder and try again.',
          NotFoundError: 'The original file could not be found. Reopen the folder and try again.',
          NoModificationAllowedError: 'The file is busy. Try saving again.'
        }[error.name];
        status.textContent = message || (error instanceof DOMException ? 'Could not write the file. Try again.' : error.message);
        toast(status.textContent);
      } finally {
        TrackManager.savingTracks.delete(track.uid);
        controls.forEach(control => { control.disabled = false; });
      }
    });
  }

  static async saveInfo(track, edits, cover) {
    const handle = track.type === 'folder' ? track.fileHandle : null;
    if (handle) {
      if (!/\.mp3$/i.test(handle.name)) throw new Error('Writing tags to the original file is supported for MP3s only.');
      if (await handle.requestPermission({ mode: 'readwrite' }) !== 'granted') {
        throw new DOMException('Write access denied.', 'NotAllowedError');
      }
    }

    const changes = { ...edits };
    if (cover) {
      changes.albumArt = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Could not read the selected cover.'));
        reader.readAsDataURL(cover);
      });
    }
    if (handle) {
      changes.fileSize = await writeMp3Tags(handle, edits, cover);
    }

    Object.assign(track, changes);
    TrackManager.saveChanges(track);
    if (handle) {
      void streamingManager.refreshFolderPlayback(track).catch(error => console.warn('Could not refresh edited track playback:', error));
    }
    try {
      QueueManager.render();
      if (queue[currentTrackIndex]?.uid === track.uid) updatePlayerUI(track);
    } catch (error) {
      console.error('Could not refresh track display:', error);
    }
  }

  static saveChanges(track) {
    const ti = tracks.findIndex(t => t.uid === track.uid);
    if (ti !== -1) tracks[ti] = track;
    const qi = queue.findIndex(t => t.uid === track.uid);
    if (qi !== -1) queue[qi] = track;
  }

  static findDuplicates(trackUid) {
    const track = tracks.find(t => t.uid === trackUid);
    if (!track) return;
    const duplicates = tracks.filter(t => t.uid !== trackUid && (
      t.title.toLowerCase() === track.title.toLowerCase() ||
      (t.artist.toLowerCase() === track.artist.toLowerCase() && Utils.similarity(t.title, track.title) > 0.8)
    ));
    if (duplicates.length === 0) { toast('No duplicates found'); return; }

    const modal = Utils.createModal(duplicates.length === 1 ? 'Found 1 Duplicate' : `Found ${duplicates.length} Duplicates`, true);
    modal.body.innerHTML = `
      <section class="dialog-card">
        <h3 class="dialog-card-title">Similar tracks</h3>
        ${duplicates.map(d => `
          <div class="duplicate-track">
            <img src="${d.albumArt || ''}" class="queue-img" alt="">
            <div class="queue-info"><div class="queue-track-title">${Utils.escapeHtml(d.title)}</div><div class="queue-track-artist">${Utils.escapeHtml(d.artist)}</div></div>
            <button class="btn secondary" onclick="mergeTracks('${trackUid}','${d.uid}')">Merge</button>
            <button class="btn dialog-danger" onclick="deleteTrack('${d.uid}')">Delete</button>
          </div>`).join('')}
      </section>`;
  }

  static merge(keepUid, mergeUid) {
    Stats.mergeDuplicate(keepUid, mergeUid).catch(error => console.warn('Could not merge playback stats:', error));
    TrackManager.delete(mergeUid);
    toast('Tracks merged');
  }

  static delete(trackUid) {
    const i = tracks.findIndex(t => t.uid === trackUid);
    if (i !== -1) { tracks.splice(i, 1); QueueManager.rebuild(); }
  }
}

// Legacy wrappers
const openTrackInfo   = (...args) => TrackManager.openInfo(...args);
const findDuplicates  = (...args) => TrackManager.findDuplicates(...args);
const mergeTracks     = (...args) => TrackManager.merge(...args);
const deleteTrack     = (...args) => TrackManager.delete(...args);
const processAudioFile = (...args) => TrackManager.processAudioFile(...args);
function saveTrackChanges(track)  { TrackManager.saveChanges(track); }

// ============================================================================
// ALBUM MANAGER
// ============================================================================

class AlbumManager {
  static show() {
    const albums = {};
    const albumGroups = {};

    tracks.forEach(track => {
      const rawAlbum  = (track.album  || 'Unknown Album').trim();
      const rawArtist = (track.artist || 'Unknown Artist').trim();
      const key = rawAlbum.toLowerCase();
      if (!albumGroups[key]) albumGroups[key] = [];
      albumGroups[key].push({ rawAlbum, rawArtist, normalizedArtist: rawArtist.toLowerCase(), track });
    });

    Object.entries(albumGroups).forEach(([normAlbum, items]) => {
      const artistSets = [];
      items.forEach(item => {
        let merged = false;
        const itemArtists = item.rawArtist.split(/,|&|feat\.|ft\.|with/i).map(a => a.trim().toLowerCase());
        for (const set of artistSets) {
          if (set.allArtists.some(sa => itemArtists.some(ia => sa.includes(ia) || ia.includes(sa)))) {
            set.tracks.push(item.track);
            itemArtists.forEach(a => { if (!set.allArtists.includes(a)) set.allArtists.push(a); });
            if (!set.displayArtists.includes(item.rawArtist)) set.displayArtists.push(item.rawArtist);
            merged = true; break;
          }
        }
        if (!merged) {
          artistSets.push({ allArtists: itemArtists, displayArtists: [item.rawArtist], tracks: [item.track], albumTitle: items[0].rawAlbum });
        }
      });

      artistSets.forEach((set, idx) => {
        const key = `${normAlbum}|${set.allArtists.join(',')}|${idx}`;
        let cover = null, year = '';
        set.tracks.forEach(t => { if (!cover && t.albumArt) cover = t.albumArt; if (t.year && (!year || t.year < year)) year = t.year; });
        albums[key] = { title: set.albumTitle, artist: set.displayArtists[0], allArtists: set.displayArtists, cover, tracks: set.tracks, year };
      });
    });

    Object.values(albums).forEach(a => a.tracks.sort((x, y) => (x.trackNumber || 0) - (y.trackNumber || 0)));

    const main = document.getElementById('mainContent');
    if (!main) return;
    main.dataset.previousView = currentView;
    currentView = 'albums';

    const albumList = Object.values(albums).sort((a, b) => {
      const c = a.artist.localeCompare(b.artist);
      return c !== 0 ? c : a.title.localeCompare(b.title);
    });

    const colors = ['#ff6b6b','#4ecdc4','#45b7d1','#96ceb4','#ffeaa7','#dfe6e9','#fd79a8','#a29bfe'];

    main.innerHTML = `
      <div class="header">
        <div class="search-container">
          <input type="text" class="search-input" placeholder="Search albums..." oninput="filterAlbums(this.value)"><span class="search-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span></input>
        </div>
        <div class="user-profile"></div>
      </div>
      <h2 class="section-title" style="margin-bottom:24px;">Albums (${albumList.length})</h2>
      <div class="album-grid" id="albumGrid">
        ${albumList.map(album => {
          const primary = album.artist.split(/,|&|feat\.|ft\.|with/i)[0].trim();
          const display = album.allArtists.length > 2 ? 'Various Artists' : primary;
          // NOTE: previously, the fallback letter-avatar div was only rendered
          // in the "no cover" branch. The <img>'s onerror handler references
          // `this.nextElementSibling` expecting that avatar div to be right
          // after it - but when a cover URL existed and failed to load
          // (dead link/404), there was no sibling avatar to reveal, so it
          // fell through to whatever markup came next (the album title).
          // Now the avatar div is always rendered alongside the <img>,
          // just hidden until onerror fires. Also guarded charCodeAt(0)
          // against an empty title, which previously produced NaN.
          const letter = (album.title || 'A').charAt(0).toUpperCase();
          const color = colors[(album.title || 'A').charCodeAt(0) % colors.length];
          const fallbackAvatar = (visible) => `<div style="display:${visible ? 'flex' : 'none'};width:100%;aspect-ratio:1;border-radius:8px;margin-bottom:12px;background:${color};align-items:center;justify-content:center;font-size:48px;color:white;font-weight:bold;">${letter}</div>`;
          const coverHtml = (album.cover && album.cover.trim())
            ? `<img src="${album.cover}" alt="${Utils.escapeHtml(album.title)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">${fallbackAvatar(false)}`
            : fallbackAvatar(true);
          return `<div class="album-card" onclick='showAlbumDetail(${JSON.stringify(Utils.escapeHtml(album.title)).replace(/'/g,"&apos;")},${JSON.stringify(Utils.escapeHtml(album.artist)).replace(/'/g,"&apos;")})'>${coverHtml}<h4>${Utils.escapeHtml(album.title)}</h4><p>${Utils.escapeHtml(display)} • ${album.tracks.length} songs</p></div>`;
        }).join('')}
      </div>`;
    document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.view === 'albums'));
  }

  static showDetail(albumTitle, albumArtist) {
    const norm = albumTitle.toLowerCase().trim();
    const albumTracks = tracks.filter(t => {
      if ((t.album || 'Unknown Album').toLowerCase().trim() !== norm) return false;
      const tArtists = (t.artist || 'Unknown Artist').toLowerCase().split(/,|&|feat\.|ft\.|with/i).map(a => a.trim());
      const sArtists = albumArtist.toLowerCase().split(/,|&|feat\.|ft\.|with/i).map(a => a.trim());
      return tArtists.some(ta => sArtists.some(sa => ta.includes(sa) || sa.includes(ta)));
    }).sort((a, b) => (a.trackNumber || 0) - (b.trackNumber || 0));

    if (albumTracks.length === 0) { toast('No tracks found for this album'); return; }

    const album = albumTracks[0];
    const totalDuration = albumTracks.reduce((s, t) => s + (t.duration || 0), 0);
    const albumArt = album.albumArt || albumTracks.find(t => t.albumArt)?.albumArt || '';
    const primary = album.artist.split(/,|&|feat\.|ft\.|with/i)[0].trim();
    const allFeatured = new Set();
    albumTracks.forEach(t => {
      t.artist.split(/,|&|feat\.|ft\.|with/i).slice(1).forEach(p => {
        const c = p.trim();
        if (c && c.toLowerCase() !== primary.toLowerCase()) allFeatured.add(c);
      });
    });

    const main = document.getElementById('mainContent');
    const hasArt = albumArt && albumArt.trim() !== '';

    main.innerHTML = `
      <div class="header"><div class="search-container"><button class="btn secondary" onclick="showAlbumView()" style="margin-right:12px;">← Back to Albums</button></div><div class="user-profile"></div></div>
      <div class="album-hero" style="display:flex;gap:24px;margin-bottom:32px;padding:24px;background:linear-gradient(to bottom,var(--bg-tertiary),transparent);border-radius:12px;">
        ${hasArt ? `<img src="${albumArt}" style="width:232px;height:232px;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.5);object-fit:cover;">` : `<div style="width:232px;height:232px;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.5);background:var(--bg-secondary);display:flex;align-items:center;justify-content:center;color:var(--text-muted);"><svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3"></circle></svg></div>`}
        <div style="display:flex;flex-direction:column;justify-content:flex-end;">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--text-secondary);margin-bottom:8px;">Album</div>
          <h1 style="font-size:48px;font-weight:800;margin-bottom:16px;line-height:1.1;">${Utils.escapeHtml(albumTitle)}</h1>
          <div style="display:flex;align-items:center;gap:8px;color:var(--text-secondary);font-size:14px;">
            <span style="color:var(--text-primary);font-weight:600;">${Utils.escapeHtml(primary)}</span>
            <span>•</span><span>${album.year || albumTracks.find(t=>t.year)?.year || new Date().getFullYear()}</span>
            <span>•</span><span>${albumTracks.length} songs, ${Utils.formatDuration(totalDuration)}</span>
          </div>
          ${allFeatured.size > 0 ? `<div style="margin-top:8px;font-size:12px;color:var(--text-muted);">Featuring: ${Array.from(allFeatured).slice(0,3).join(', ')}${allFeatured.size>3?` +${allFeatured.size-3} more`:''}</div>` : ''}
        </div>
      </div>
      <div class="album-actions" style="display:flex;gap:16px;margin-bottom:32px;padding:0 24px;">
        <button class="btn primary" onclick="playAlbum('${albumTracks.map(t=>t.uid).join(',')}')" style="width:56px;height:56px;border-radius:50%;font-size:24px;display:flex;align-items:center;justify-content:center;" title="Play album"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="7 4 19 12 7 20 7 4"></polygon></svg></button>
        <button class="btn secondary" onclick="shuffleAlbum('${albumTracks.map(t=>t.uid).join(',')}')" style="border-radius:50%;width:56px;height:56px;font-size:20px;" title="Shuffle album"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg></button>
        <button class="btn secondary" onclick="addAlbumToQueue('${albumTracks.map(t=>t.uid).join(',')}')" style="border-radius:50%;width:56px;height:56px;font-size:20px;" title="Add album to Queue"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></button>
        <button class="btn secondary" onclick="addAlbumToUserQueue('${albumTracks.map(t=>t.uid).join(',')}', true)" style="border-radius:50%;width:56px;height:56px;font-size:20px;" title="Play album next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 4 6 20"></polyline><polygon points="10 7 19 12 10 17 10 7"></polygon></svg></button>
      </div>
      <div class="album-tracklist" style="padding:0 24px;">
        <div class="tracklist-header" style="display:grid;grid-template-columns:50px 1fr auto auto;gap:16px;padding:8px 16px;border-bottom:1px solid var(--border);color:var(--text-muted);font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">
          <span>#</span><span>Title</span><span style="text-align:right;">Plays</span><span style="text-align:right;">Duration</span>
        </div>
        ${albumTracks.map((track, idx) => {
          // Reads from Stats.getStats() (persisted play counts), not the
          // in-memory-only playStats object which resets on every page load.
          const tStats = Stats.getStats().trackStats[track.uid] || { plays: 0 };
          const isCur  = queue[currentTrackIndex]?.uid === track.uid;
          const tPrimary = track.artist.split(/,|&|feat\.|ft\.|with/i)[0].trim();
          return `<div class="tracklist-row ${isCur ? 'playing' : ''}" style="display:grid;grid-template-columns:50px 1fr auto auto;gap:16px;padding:12px 16px;border-radius:6px;cursor:pointer;transition:all 0.2s;align-items:center;"
            onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='${isCur?'var(--bg-tertiary)':'transparent'}'"
            onclick="playAlbumTrack('${track.uid}','${albumTracks.map(t=>t.uid).join(',')}')">
            <span style="color:var(--text-muted);font-size:16px;font-variant-numeric:tabular-nums;">${isCur && (isPlaying1 || isPlaying2) ? '▶' : idx+1}</span>
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:16px;color:${isCur?'var(--accent)':'var(--text-primary)'};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Utils.escapeHtml(track.title||'Unknown Track')}</div>
              <div style="font-size:14px;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Utils.escapeHtml(tPrimary)}</div>
            </div>
            <span style="color:var(--text-muted);font-size:14px;text-align:right;font-variant-numeric:tabular-nums;">${tStats.plays||''}</span>
            <span style="color:var(--text-muted);font-size:14px;text-align:right;font-variant-numeric:tabular-nums;">${Utils.formatTime(track.duration||0)}</span>
          </div>`;
        }).join('')}
      </div>`;
  }

  static filter(query) {
    const lower = query.toLowerCase();
    document.querySelectorAll('.album-card').forEach(card => {
      card.style.display = card.textContent.toLowerCase().includes(lower) ? 'block' : 'none';
    });
  }

  static play(trackUids) {
    const uids = trackUids.split(',');
    const albumTracks = uids.map(uid => tracks.find(t => t.uid === uid)).filter(t => t);
    if (!albumTracks.length) return;
    playTrackList(albumTracks);
    toast(`Playing album: ${albumTracks[0].album || 'Unknown Album'}`);
  }

  static shuffle(trackUids) {
    const uids = trackUids.split(',');
    const albumTracks = uids.map(uid => tracks.find(t => t.uid === uid)).filter(t => t);
    if (!albumTracks.length) return;
    for (let i = albumTracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [albumTracks[i], albumTracks[j]] = [albumTracks[j], albumTracks[i]];
    }
    playTrackList(albumTracks);
    toast(`Shuffling album: ${albumTracks[0].album || 'Unknown Album'}`);
  }

  static addToQueue(trackUids) {
    // Album queueing belongs to the real Up Next queue, not the library queue.
    // Keep this method name for compatibility with existing album buttons.
    addAlbumToUserQueue(trackUids, false);
  }

  static playTrack(trackUid, albumTrackUids) {
    // Clicked from an album's tracklist: play the rest of the album from
    // here, then fall back into whatever was still upcoming in the user's
    // actual queue - rather than replacing the queue outright and losing it.
    if (albumTrackUids) {
      const uids = albumTrackUids.split(',');
      const albumTracks = uids.map(uid => tracks.find(t => t.uid === uid)).filter(t => t);
      const idx = albumTracks.findIndex(t => t.uid === trackUid);
      if (albumTracks.length && idx !== -1) {
        playTrackList(albumTracks.slice(idx));
        return;
      }
    }
    // Fallback for callers that don't have album context.
    const track = tracks.find(t => t.uid === trackUid);
    if (!track) return;
    const i = queue.findIndex(t => t.uid === trackUid);
    if (i !== -1) playTrackAtIndex(0, audio, i);
    else { queue.unshift(track); QueueManager.render(); playTrackAtIndex(0, audio, 0); }
  }
}

// Legacy wrappers
const showAlbumView    = () => AlbumManager.show();
const showAlbumDetail  = (...args) => AlbumManager.showDetail(...args);
const filterAlbums     = (...args) => AlbumManager.filter(...args);
const showAlbumTracks  = (t, a) => {
  const albumTracks = tracks.filter(tr => (tr.album||'Unknown Album') === t && (tr.artist||'Unknown Artist') === a);
  if (!albumTracks.length) return;
  returnToHome();
  playTrackList(albumTracks);
};
const playAlbum        = (...args) => AlbumManager.play(...args);
const shuffleAlbum     = (...args) => AlbumManager.shuffle(...args);
const addAlbumToQueue  = (...args) => AlbumManager.addToQueue(...args);
const playAlbumTrack   = (...args) => AlbumManager.playTrack(...args);

// ============================================================================
// PLAYLIST MANAGER — custom playlists
// ============================================================================
// Track uids get regenerated every launch (the library is rebuilt from your
// folder each time), so a playlist can't store uids. Instead each song gets a
// stable key (youtube id, or filename + size) and the playlist is matched back
// to the library whenever it's shown or played. Songs that aren't loaded right
// now stay in the playlist, they just show greyed out until they're back.
// Saved in localStorage under `youtify_playlists`.

class PlaylistManager {
  static STORAGE_KEY = 'youtify_playlists';
  static playlists = [];
  static openId = null;
  static _drag = null;
  static _loaded = false;
  static COLORS = ['#ff6b6b','#4ecdc4','#45b7d1','#96ceb4','#fd79a8','#a29bfe','#fdcb6e','#6c5ce7'];

  // ---------- storage ----------
  static load() {
    try {
      const raw = JSON.parse(localStorage.getItem(PlaylistManager.STORAGE_KEY) || '[]');
      PlaylistManager.playlists = Array.isArray(raw)
        ? raw.filter(p => p && p.id && Array.isArray(p.items))
        : [];
    } catch (e) { PlaylistManager.playlists = []; }
    PlaylistManager._loaded = true;
  }

  static save() {
    try { localStorage.setItem(PlaylistManager.STORAGE_KEY, JSON.stringify(PlaylistManager.playlists)); }
    catch (e) { console.warn('Could not save playlists', e); toast('Could not save playlists'); }
  }

  static all() {
    if (!PlaylistManager._loaded) PlaylistManager.load();
    return PlaylistManager.playlists;
  }

  static get(id) { return PlaylistManager.all().find(p => p.id === id) || null; }

  // ---------- helpers ----------
  static esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  static norm(x) { return String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

  static keyFor(t) {
    if (!t) return null;
    if (t.id) return 'yt:' + t.id;
    const fileName = t._fileName || (t.file && t.file.name) || '';
    if (fileName) return 'f:' + fileName.toLowerCase() + '|' + (t.fileSize || 0);
    const title = PlaylistManager.norm(t.title);
    if (!title) return null;
    return 't:' + title + '|' + PlaylistManager.norm(t.artist) + '|' + (t.fileSize || 0);
  }

  static itemFor(t) {
    const item = {
      key: PlaylistManager.keyFor(t),
      title: t.title || 'Unknown Track',
      artist: t.artist || 'Unknown Artist'
    };
    // embedded art is a giant base64 string, only keep small plain urls
    if (t.albumArt && !String(t.albumArt).startsWith('data:') && String(t.albumArt).length < 300) item.art = t.albumArt;
    return item;
  }

  // playlist items -> [{ item, track|null }] matched against the current library
  static resolve(pl) {
    const byKey = new Map();
    tracks.forEach(t => {
      const k = PlaylistManager.keyFor(t);
      if (k && !byKey.has(k)) byKey.set(k, t);
    });
    return pl.items.map(item => ({ item, track: byKey.get(item.key) || null }));
  }

  static playableTracks(pl) {
    return PlaylistManager.resolve(pl).map(r => r.track).filter(Boolean);
  }

  static totalSeconds(list) {
    return list.reduce((s, t) => s + (Number(t && t.duration) > 0 ? Number(t.duration) : 0), 0);
  }

  // ---------- create / edit ----------
  static create(name, trackList = []) {
    const pl = {
      id: 'pl' + Utils.generateUID(),
      name: String(name || '').trim().slice(0, 60) || 'Untitled playlist',
      created: Date.now(),
      updated: Date.now(),
      items: []
    };
    PlaylistManager.all().push(pl);
    PlaylistManager.addTracks(pl.id, trackList, true);
    PlaylistManager.save();
    return pl;
  }

  static addTracks(id, trackList, silent = false) {
    const pl = PlaylistManager.get(id);
    if (!pl) return 0;
    const have = new Set(pl.items.map(i => i.key));
    let added = 0;
    (trackList || []).forEach(t => {
      const k = PlaylistManager.keyFor(t);
      if (!k || have.has(k)) return;
      have.add(k);
      pl.items.push(PlaylistManager.itemFor(t));
      added++;
    });
    if (added) { pl.updated = Date.now(); PlaylistManager.save(); }
    if (!silent) {
      if (added) toast(`Added ${added} song${added === 1 ? '' : 's'} to ${pl.name}`);
      else toast(`Already in ${pl.name}`);
    }
    return added;
  }

  static removeItem(id, index) {
    const pl = PlaylistManager.get(id);
    if (!pl || !pl.items[index]) return;
    pl.items.splice(index, 1);
    pl.updated = Date.now();
    PlaylistManager.save();
    PlaylistManager.showDetail(id);
  }

  static rename(id) {
    const pl = PlaylistManager.get(id);
    if (!pl) return;
    PlaylistManager.promptName({ title: 'Rename playlist', initial: pl.name, confirmText: 'Save' }, name => {
      pl.name = name;
      pl.updated = Date.now();
      PlaylistManager.save();
      PlaylistManager.refresh();
    });
  }

  static remove(id) {
    const pl = PlaylistManager.get(id);
    if (!pl) return;
    if (!confirm(`Delete playlist "${pl.name}"?`)) return;
    PlaylistManager.playlists = PlaylistManager.all().filter(p => p.id !== id);
    PlaylistManager.save();
    PlaylistManager.openId = null;
    toast(`Deleted ${pl.name}`);
    PlaylistManager.show();
  }

  static newPlaylist() {
    PlaylistManager.promptName({ title: 'New playlist', initial: '', confirmText: 'Create' }, name => {
      const pl = PlaylistManager.create(name);
      toast(`Created ${pl.name}`);
      PlaylistManager.showDetail(pl.id);
    });
  }

  static saveQueue() {
    if (!queue.length) { toast('Queue is empty'); return; }
    const snapshot = queue.slice();
    PlaylistManager.promptName({ title: 'Save queue as playlist', initial: '', confirmText: 'Save' }, name => {
      const pl = PlaylistManager.create(name, snapshot);
      toast(`Saved ${pl.items.length} song${pl.items.length === 1 ? '' : 's'} to ${pl.name}`);
      if (currentView === 'playlists') PlaylistManager.refresh();
    });
  }

  static addCurrent() {
    const t = queue[currentTrackIndex];
    if (!t) { toast('No track playing'); return; }
    PlaylistManager.openPicker([t]);
  }

  // ---------- dialogs ----------
  static promptName({ title, initial = '', confirmText = 'OK' }, onDone) {
    const modal = Utils.createModal(title);
    modal.body.innerHTML = `
      <div class="dialog-card">
        <label class="form-label" for="playlist-dialog-name">Playlist name</label>
        <input id="playlist-dialog-name" type="text" class="form-input" maxlength="60" value="${PlaylistManager.esc(initial)}">
        <div class="dialog-actions">
          <button class="btn secondary pl-cancel">Cancel</button>
          <button class="btn primary pl-ok">${PlaylistManager.esc(confirmText)}</button>
        </div>
      </div>`;
    const input = modal.body.querySelector('input');
    const submit = () => {
      const name = input.value.trim();
      if (!name) { input.focus(); return; }
      modal.close();
      onDone(name);
    };
    modal.body.querySelector('.pl-ok').addEventListener('click', submit);
    modal.body.querySelector('.pl-cancel').addEventListener('click', modal.close);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    setTimeout(() => { input.focus(); input.select(); }, 30);
  }

  // "Add to playlist" picker. Takes an array of library tracks.
  static openPicker(trackList) {
    const list = (trackList || []).filter(t => t && PlaylistManager.keyFor(t));
    if (!list.length) { toast('Nothing to add'); return; }
    const modal = Utils.createModal(list.length === 1 ? 'Add to playlist' : `Add ${list.length} songs to playlist`);
    const keys = list.map(t => PlaylistManager.keyFor(t));

    modal.body.innerHTML = `
      <section class="dialog-card">
        <label class="form-label" for="playlist-picker-name">New playlist name</label>
        <div class="dialog-fields">
          <input id="playlist-picker-name" type="text" class="form-input" maxlength="60">
          <button class="btn primary pl-create">Create</button>
        </div>
      </section>
      <section class="dialog-card">
        <h3 class="dialog-card-title">Your playlists</h3>
        <div class="pl-pick-list"></div>
      </section>`;

    const input = modal.body.querySelector('input');
    const listEl = modal.body.querySelector('.pl-pick-list');

    const create = () => {
      const name = input.value.trim();
      if (!name) { input.focus(); return; }
      const pl = PlaylistManager.create(name, list);
      modal.close();
      toast(`Created ${pl.name} with ${pl.items.length} song${pl.items.length === 1 ? '' : 's'}`);
      if (currentView === 'playlists') PlaylistManager.refresh();
    };
    modal.body.querySelector('.pl-create').addEventListener('click', create);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); create(); } });

    const pls = PlaylistManager.all().slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
    if (!pls.length) {
      listEl.innerHTML = `<div class="pl-pick-empty">No playlists yet. Name one above to make your first.</div>`;
    }
    pls.forEach(pl => {
      const have = new Set(pl.items.map(i => i.key));
      const already = keys.every(k => have.has(k));
      const row = document.createElement('button');
      row.className = 'pl-pick-row';
      row.innerHTML = `
        <span class="pl-pick-name">${PlaylistManager.esc(pl.name)}</span>
        <span class="pl-pick-count">${already ? '✓ added' : `${pl.items.length} song${pl.items.length === 1 ? '' : 's'}`}</span>`;
      row.addEventListener('click', () => {
        PlaylistManager.addTracks(pl.id, list);
        modal.close();
        if (currentView === 'playlists') PlaylistManager.refresh();
      });
      listEl.appendChild(row);
    });
    setTimeout(() => input.focus(), 30);
  }

  // Add-songs picker: search the library, tick a bunch, add them all at once.
  static openLibraryPicker(id) {
    const pl = PlaylistManager.get(id);
    if (!pl) return;
    if (!tracks.length) { toast('Your library is empty right now'); return; }
    const modal = Utils.createModal(`Add songs to ${pl.name}`, true);
    const have = new Set(pl.items.map(i => i.key));
    const byKey = new Map();
    tracks.forEach(t => { const k = PlaylistManager.keyFor(t); if (k && !byKey.has(k)) byKey.set(k, t); });
    const all = [...byKey.entries()].map(([key, t]) => ({ key, t }));
    const picked = new Set();
    const LIMIT = 300;
    let shown = [];

    modal.body.innerHTML = `
      <section class="dialog-card">
        <label class="form-label" for="playlist-library-search">Search your songs</label>
        <div class="form-group dialog-fields">
          <input id="playlist-library-search" type="text" class="form-input pl-lib-search">
          <button class="btn secondary pl-lib-all">Select shown</button>
        </div>
        <div class="pl-lib-list"></div>
        <div class="dialog-actions">
          <button class="btn secondary pl-lib-cancel">Cancel</button>
          <button class="btn primary pl-lib-add" disabled>Add</button>
        </div>
      </section>`;
    const search = modal.body.querySelector('.pl-lib-search');
    const listEl = modal.body.querySelector('.pl-lib-list');
    const addBtn = modal.body.querySelector('.pl-lib-add');

    const paintCount = () => {
      addBtn.disabled = picked.size === 0;
      addBtn.textContent = picked.size ? `Add ${picked.size} song${picked.size === 1 ? '' : 's'}` : 'Add';
    };

    const render = () => {
      const q = search.value.trim().toLowerCase();
      shown = all.filter(({ t }) => !q
        || (t.title || '').toLowerCase().includes(q)
        || (t.artist || '').toLowerCase().includes(q)
        || (t.album || '').toLowerCase().includes(q));
      const slice = shown.slice(0, LIMIT);
      listEl.innerHTML = '';
      if (!slice.length) { listEl.innerHTML = '<div class="pl-pick-empty">No songs found</div>'; return; }
      slice.forEach(({ key, t }) => {
        const inPl = have.has(key);
        const row = document.createElement('label');
        row.className = 'pl-lib-row' + (inPl ? ' in-pl' : '');
        row.innerHTML = `
          <input type="checkbox" ${inPl || picked.has(key) ? 'checked' : ''} ${inPl ? 'disabled' : ''}>
          <div class="pl-meta">
            <div class="pl-title">${PlaylistManager.esc(t.title || 'Unknown Track')}</div>
            <div class="pl-artist">${PlaylistManager.esc(t.artist || 'Unknown Artist')}${inPl ? ' • already in playlist' : ''}</div>
          </div>`;
        if (!inPl) {
          row.querySelector('input').addEventListener('change', e => {
            if (e.target.checked) picked.add(key); else picked.delete(key);
            paintCount();
          });
        }
        listEl.appendChild(row);
      });
      if (shown.length > LIMIT) {
        const more = document.createElement('div');
        more.className = 'pl-pick-empty';
        more.textContent = `Showing ${LIMIT} of ${shown.length}, search to narrow it down`;
        listEl.appendChild(more);
      }
    };

    search.addEventListener('input', render);
    modal.body.querySelector('.pl-lib-all').addEventListener('click', () => {
      shown.forEach(({ key }) => { if (!have.has(key)) picked.add(key); });
      render(); paintCount();
    });
    modal.body.querySelector('.pl-lib-cancel').addEventListener('click', modal.close);
    addBtn.addEventListener('click', () => {
      const list = [...picked].map(k => byKey.get(k)).filter(Boolean);
      modal.close();
      PlaylistManager.addTracks(id, list);
      PlaylistManager.refresh();
    });
    render();
    setTimeout(() => search.focus(), 30);
  }

  // ---------- playback ----------
  static _startQueue(list, start, message) {
    playTrackList(list.slice(start));
    if (message) toast(message);
  }

  static play(id, shuffle = false) {
    const pl = PlaylistManager.get(id);
    if (!pl) return;
    const list = PlaylistManager.playableTracks(pl);
    if (!list.length) {
      toast(pl.items.length ? 'None of these songs are loaded right now' : 'This playlist is empty');
      return;
    }
    if (shuffle) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    PlaylistManager._startQueue(list, 0, `${shuffle ? 'Shuffling' : 'Playing'} ${pl.name}`);
  }

  // click on a row: whole playlist becomes the queue, starting at that song
  static playFrom(id, itemIndex) {
    const pl = PlaylistManager.get(id);
    if (!pl || !pl.items[itemIndex]) return;
    const list = PlaylistManager.playableTracks(pl);
    const start = list.findIndex(t => PlaylistManager.keyFor(t) === pl.items[itemIndex].key);
    if (start === -1) { toast('That song is not loaded right now'); return; }
    PlaylistManager._startQueue(list, start, null);
  }

  static queueAll(id, playNext = false) {
    const pl = PlaylistManager.get(id);
    if (!pl) return;
    const list = PlaylistManager.playableTracks(pl);
    if (!list.length) { toast('Nothing loaded to queue'); return; }
    // first song of the playlist should be the first one up
    userQueue = playNext ? list.concat(userQueue) : userQueue.concat(list);
    uqRender();
    toast(playNext
      ? `Playing next: ${pl.name}`
      : `Added ${list.length} song${list.length === 1 ? '' : 's'} to Up Next`);
  }

  static queueItem(id, itemIndex) {
    const pl = PlaylistManager.get(id);
    if (!pl || !pl.items[itemIndex]) return;
    const t = PlaylistManager.resolve(pl)[itemIndex].track;
    if (!t) { toast('That song is not loaded right now'); return; }
    userQueue.push(t);
    uqRender();
    toast(`Added to queue: ${t.title || 'Unknown Track'}`);
  }

  // ---------- views ----------
  static refresh() {
    if (currentView !== 'playlists') return;
    if (PlaylistManager.openId && PlaylistManager.get(PlaylistManager.openId)) PlaylistManager.showDetail(PlaylistManager.openId);
    else PlaylistManager.show();
  }

  static coverHTML(pl, resolved, size) {
    const first = resolved.find(r => r.track && r.track.albumArt && r.track.albumArt.trim());
    const art = first ? first.track.albumArt : (pl.items.find(i => i.art) || {}).art || '';
    const letter = (pl.name || 'P').trim().charAt(0).toUpperCase() || 'P';
    const color = PlaylistManager.COLORS[(pl.name || 'P').charCodeAt(0) % PlaylistManager.COLORS.length];
    return `<div class="pl-cover ${size}">
      <div class="pl-cover-fallback" style="background:${color};">${PlaylistManager.esc(letter)}</div>
      ${art ? `<img src="${PlaylistManager.esc(art)}" alt="" onerror="this.style.display='none'">` : ''}
    </div>`;
  }

  static show() {
    const main = document.getElementById('mainContent');
    if (!main) return;
    PlaylistManager.openId = null;
    currentView = 'playlists';
    document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.view === 'playlists'));

    const pls = PlaylistManager.all().slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
    const cards = pls.map(pl => {
      const resolved = PlaylistManager.resolve(pl);
      const loaded = resolved.filter(r => r.track).length;
      const secs = PlaylistManager.totalSeconds(resolved.map(r => r.track).filter(Boolean));
      const sub = `${pl.items.length} song${pl.items.length === 1 ? '' : 's'}${secs > 0 ? ' • ' + Utils.formatDuration(secs) : ''}${loaded < pl.items.length ? ' • ' + (pl.items.length - loaded) + ' not loaded' : ''}`;
      return `<div class="album-card" onclick="PlaylistManager.showDetail('${pl.id}')">
        ${PlaylistManager.coverHTML(pl, resolved, 'sm')}
        <h4>${PlaylistManager.esc(pl.name)}</h4>
        <p>${PlaylistManager.esc(sub)}</p>
      </div>`;
    }).join('');

    main.innerHTML = `
      <div class="header"><div class="search-container"></div><div class="user-profile"></div></div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:24px;flex-wrap:wrap;">
        <h2 class="section-title" style="margin:0;">Playlists (${pls.length})</h2>
        <button class="btn primary" onclick="PlaylistManager.newPlaylist()">+ New Playlist</button>
      </div>
      ${pls.length === 0 ? `
        <div class="empty-state">
          <div class="empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="14" y2="6"></line><line x1="3" y1="12" x2="14" y2="12"></line><line x1="3" y1="18" x2="10" y2="18"></line><path d="M18 10v8"></path><path d="M14 14h8"></path></svg></div>
          <div class="empty-title">No playlists yet</div>
          <div class="empty-subtitle">Make one here, or right click a song and pick "Add to playlist"</div>
        </div>` : `<div class="album-grid" id="playlistGrid">${cards}</div>`}`;
  }

  static showDetail(id) {
    const pl = PlaylistManager.get(id);
    const main = document.getElementById('mainContent');
    if (!pl || !main) { PlaylistManager.show(); return; }
    PlaylistManager.openId = id;
    currentView = 'playlists';

    const resolved = PlaylistManager.resolve(pl);
    const loadedTracks = resolved.map(r => r.track).filter(Boolean);
    const secs = PlaylistManager.totalSeconds(loadedTracks);
    const missing = pl.items.length - loadedTracks.length;
    const curUid = queue[currentTrackIndex]?.uid;
    const playingNow = (typeof isPlaying1 !== 'undefined' && isPlaying1) || (typeof isPlaying2 !== 'undefined' && isPlaying2);
    const E = PlaylistManager.esc;

    const rows = resolved.map(({ item, track }, i) => {
      const isMissing = !track;
      const isCur = !!track && track.uid === curUid;
      const title = track ? (track.title || item.title) : item.title;
      const artist = track ? (track.artist || item.artist) : item.artist;
      const dur = track && track.duration > 0 ? Utils.formatTime(track.duration) : '';
      return `<div class="pl-row ${isCur ? 'playing' : ''} ${isMissing ? 'missing' : ''}" data-idx="${i}" draggable="true"
          ${isMissing ? 'title="Not in your library right now"' : `onclick="PlaylistManager.playFrom('${id}',${i})"`}>
        <span class="pl-num">${isCur && playingNow ? '▶' : i + 1}</span>
        <div class="pl-meta">
          <div class="pl-title">${E(title)}</div>
          <div class="pl-artist">${E(artist)}${isMissing ? ' • not in library' : ''}</div>
        </div>
        <span class="pl-dur">${dur}</span>
        <div class="pl-actions">
          ${isMissing ? '' : `<button class="pl-icon-btn" title="Add to queue" onclick="event.stopPropagation();PlaylistManager.queueItem('${id}',${i})" style="font-weight:700;font-size:18px;line-height:1;width:32px;justify-content:center;">+</button>`}
          <button class="pl-icon-btn" title="Remove from playlist" onclick="event.stopPropagation();PlaylistManager.removeItem('${id}',${i})"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
        </div>
      </div>`;
    }).join('');

    const circle = 'border-radius:50%;width:56px;height:56px;font-size:20px;display:flex;align-items:center;justify-content:center;';
    main.innerHTML = `
      <div class="header"><div class="search-container"><button class="btn secondary" onclick="PlaylistManager.show()" style="margin-right:12px;">← Back to Playlists</button></div><div class="user-profile"></div></div>
      <div class="layout-playlist-hero" style="display:flex;gap:24px;flex-wrap:wrap;margin-bottom:32px;padding:24px;background:linear-gradient(to bottom,var(--bg-tertiary),transparent);border-radius:12px;">
        ${PlaylistManager.coverHTML(pl, resolved, 'lg')}
        <div style="display:flex;flex-direction:column;justify-content:flex-end;min-width:0;">
          <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:var(--text-secondary);margin-bottom:8px;">Playlist</div>
          <h1 style="font-size:48px;font-weight:800;margin-bottom:16px;line-height:1.1;overflow-wrap:anywhere;">${E(pl.name)}</h1>
          <div style="color:var(--text-secondary);font-size:14px;">${pl.items.length} song${pl.items.length === 1 ? '' : 's'}${secs > 0 ? ', ' + Utils.formatDuration(secs) : ''}${missing > 0 ? ` • ${missing} not loaded right now` : ''}</div>
        </div>
      </div>
      <div class="layout-playlist-actions" style="display:flex;gap:16px;margin-bottom:32px;padding:0 24px;flex-wrap:wrap;">
        <button class="btn primary" onclick="PlaylistManager.play('${id}')" style="${circle}" title="Play"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="7 4 19 12 7 20 7 4"></polygon></svg></button>
        <button class="btn secondary" onclick="PlaylistManager.play('${id}',true)" style="${circle}" title="Shuffle"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg></button>
        <button class="btn secondary" onclick="PlaylistManager.queueAll('${id}')" style="${circle}" title="Add to Up Next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></button>
        <button class="btn secondary" onclick="PlaylistManager.queueAll('${id}',true)" style="${circle}" title="Play next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 4 6 20"></polyline><polygon points="10 7 19 12 10 17 10 7"></polygon></svg></button>
        <button class="btn secondary" onclick="PlaylistManager.rename('${id}')" style="${circle}" title="Rename"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg></button>
        <button class="btn secondary" onclick="PlaylistManager.remove('${id}')" style="${circle}" title="Delete playlist"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
        <button class="btn primary" onclick="PlaylistManager.openLibraryPicker('${id}')" style="height:56px;padding:0 22px;border-radius:28px;" title="Add songs from your library">+ Add songs</button>
      </div>
      <div class="layout-playlist-tracks" style="padding:0 24px;">
        ${pl.items.length === 0 ? `
          <div class="empty-state">
            <div class="empty-title">This playlist is empty</div>
            <div class="empty-subtitle">Right click a song (or hit the playlist button on a row) and pick "Add to playlist"</div>
          </div>` : rows}
      </div>`;

    PlaylistManager.bindDrag(id);
  }

  static bindDrag(id) {
    document.querySelectorAll('.pl-row[draggable="true"]').forEach(row => {
      row.addEventListener('dragstart', e => {
        PlaylistManager._drag = Number(row.dataset.idx);
        row.style.opacity = '0.4';
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', 'playlist-row'); } catch (_) {}
      });
      row.addEventListener('dragover', e => {
        if (PlaylistManager._drag === null) return;
        e.preventDefault();
        row.classList.add('drag-over');
      });
      row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
      row.addEventListener('drop', e => {
        e.preventDefault();
        row.classList.remove('drag-over');
        const from = PlaylistManager._drag;
        const to = Number(row.dataset.idx);
        PlaylistManager._drag = null;
        if (from === null || from === to) return;
        const pl = PlaylistManager.get(id);
        if (!pl) return;
        const [moved] = pl.items.splice(from, 1);
        pl.items.splice(to, 0, moved);
        pl.updated = Date.now();
        PlaylistManager.save();
        PlaylistManager.showDetail(id);
      });
      row.addEventListener('dragend', () => {
        PlaylistManager._drag = null;
        row.style.opacity = '';
        document.querySelectorAll('.pl-row.drag-over').forEach(r => r.classList.remove('drag-over'));
      });
    });
  }
}
window.PlaylistManager = PlaylistManager;


// Plays a list of library tracks WITHOUT touching `queue` (that's the home list, it has to
// keep showing your whole library). The first track starts now, the rest go in Up Next in
// order, and when they run out playback resumes in the library where it was before.
function playTrackList(list) {
  const valid = (list || []).filter(t => t && t.uid);
  if (!valid.length) return;
  const first = valid[0];
  const rest = valid.slice(1);

  let idx = queue.findIndex(t => t.uid === first.uid);
  if (idx < 0) { queue.push(first); idx = queue.length - 1; QueueManager.render(); }

  // keep anything already waiting in Up Next, minus duplicates of this list
  const inList = new Set(valid.map(t => t.uid));
  userQueue = rest.concat(userQueue.filter(t => !inList.has(t.uid)));

  // where the library should pick back up once the list is done
  if (uqReturnIndex < 0 && currentTrackIndex >= 0 && queue[currentTrackIndex]) uqReturnIndex = currentTrackIndex;
  uqInternal = true;
  uqRender();
  playTrackAtIndex(0, audio, idx);
}

// Legacy-style wrappers so inline onclick="" handlers stay short
const openAddToPlaylist = (queueIndex) => { const t = queue[queueIndex]; if (t) PlaylistManager.openPicker([t]); };
const addContextTrackToPlaylist = () => {
  const t = queue[contextTrackIndex];
  closeTrackContextMenu();
  if (t) PlaylistManager.openPicker([t]);
};
const saveQueueAsPlaylist = () => PlaylistManager.saveQueue();
const addShownToPlaylist = () => {
  const list = getVisibleQueueEntries().map(e => e.track);
  if (!list.length) { toast('No songs to add'); return; }
  PlaylistManager.openPicker(list);
};
const addCurrentTrackToPlaylist = () => PlaylistManager.addCurrent();

(function injectPlaylistCSS() {
  const css = `
    .pl-cover{position:relative;width:100%;aspect-ratio:1;border-radius:8px;overflow:hidden;margin-bottom:12px;background:var(--bg-secondary);}
    .pl-cover.lg{width:232px;height:232px;margin:0;flex-shrink:0;box-shadow:0 8px 24px rgba(0,0,0,.5);}
    .pl-cover-fallback{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:700;color:#fff;}
    .pl-cover.lg .pl-cover-fallback{font-size:84px;}
    .pl-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}
    .pl-row{display:grid;grid-template-columns:44px 1fr auto auto;gap:16px;padding:10px 16px;border-radius:6px;cursor:pointer;align-items:center;transition:background .15s;}
    .pl-row:hover{background:var(--bg-hover);}
    .pl-row.playing{background:var(--bg-tertiary);}
    .pl-row.playing .pl-title{color:var(--accent);}
    .pl-row.missing{opacity:.45;cursor:default;}
    .pl-row.drag-over{box-shadow:0 -2px 0 var(--accent);}
    .pl-num{color:var(--text-muted);font-size:16px;font-variant-numeric:tabular-nums;}
    .pl-meta{min-width:0;}
    .pl-title{font-weight:600;font-size:16px;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .pl-artist{font-size:14px;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .pl-dur{color:var(--text-muted);font-size:14px;text-align:right;font-variant-numeric:tabular-nums;}
    .pl-actions{display:flex;gap:4px;opacity:0;transition:opacity .15s;}
    .pl-row:hover .pl-actions,.pl-row:focus-within .pl-actions{opacity:1;}
    @media (hover:none){.pl-actions{opacity:1;}}
    .pl-icon-btn{background:none;border:none;color:var(--text-secondary);cursor:pointer;padding:6px;border-radius:6px;display:flex;align-items:center;}
    .pl-icon-btn:hover{color:var(--text-primary);background:var(--bg-tertiary);}
    .pl-pick-list{margin-top:12px;max-height:50vh;overflow-y:auto;display:flex;flex-direction:column;gap:4px;}
    .pl-pick-row{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;padding:12px 14px;border:none;border-radius:8px;background:var(--bg-secondary);color:var(--text-primary);cursor:pointer;text-align:left;font:inherit;}
    .pl-pick-row:hover{background:var(--bg-hover);}
    .pl-pick-name{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .pl-pick-count{color:var(--text-muted);font-size:12px;flex-shrink:0;}
    .pl-lib-list{margin-top:12px;max-height:50vh;overflow-y:auto;display:flex;flex-direction:column;gap:2px;}
    .pl-lib-row{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:6px;cursor:pointer;}
    .pl-lib-row:hover{background:var(--bg-hover);}
    .pl-lib-row.in-pl{opacity:.5;cursor:default;}
    .pl-lib-row input{flex-shrink:0;width:16px;height:16px;accent-color:var(--accent);}
    .pl-pick-empty{color:var(--text-muted);font-size:14px;padding:12px 4px;}
  `;
  const inject = () => Utils.addGlobalCSS(css);
  if (document.body) inject(); else document.addEventListener('DOMContentLoaded', inject);
})();



function rebindAudioListeners() {
  // audio/audio2 are two fixed, persistent <audio> elements that get swapped
  // by reference on every crossfade (see PlayerController crossfade code) -
  // they are never recreated. addEventListener never replaces a prior
  // listener, so re-adding the same three "core" listeners here on every
  // swap silently stacked duplicate listeners forever, causing things like
  // next-track firing multiple times per song end after repeated crossfades.
  // Guard with a one-time marker per physical element instead.
  if (!audio.dataset.coreListenersBound) {
    audio.addEventListener('timeupdate', () => PlayerController.updateProgressBar());
    audio.addEventListener('ended', (e) => {
      // During a crossfade the old physical element can still emit `ended` after
      // the references have been swapped. Only the currently-active element may
      // advance the queue, otherwise a completed fade can immediately skip again.
      if (e.currentTarget === audio && !isCrossfading) {
        PlayerController.next(0, false, true);
      }
    });
    audio.addEventListener('loadedmetadata', () => {
      const d = document.getElementById('duration');
      if (d) d.textContent = Utils.formatTime(audio.duration);
    });
    audio.dataset.coreListenersBound = '1';
  }

  // Rebind lyrics manager if it's active (also guarded per-element)
  if (lyricsManager && !audio.dataset.lyricsListenersBound) {
    audio.addEventListener('timeupdate', lyricsManager.handleTimeUpdate);
    audio.addEventListener('loadedmetadata', () => {
      lyricsManager.songDuration = audio.duration || 0;
    });
    audio.dataset.lyricsListenersBound = '1';
  }

  // Point the module-level EQ node variables (gainNode/bassNode/midNode/trebleNode) at
  // whichever physical element is now the active `audio`. Without this, EQ sliders keep
  // adjusting whatever chain was active before the swap — a chain attached to the element
  // that's now silent — so bass/mid/treble/gain would stop having any audible effect after
  // the first crossfade even though the sliders still move and update their labels.
  AudioEngine.syncActiveChain();
}

// ============================================================================
// STATS MANAGER
// ============================================================================

class StatsManager {
  constructor() {
    this.cache = StatsManager.empty();
    this.pending = StatsManager.empty();
    this.saveTimeout = null;
    this.writes = Promise.resolve();
  }

  static empty() {
    return { totalPlays: 0, totalTime: 0, trackStats: Object.create(null), playHistory: [] };
  }

  static request(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  static range(prefix) {
    return IDBKeyRange.bound([prefix], [prefix, []], false, true);
  }

  static trackStats(track) {
    return {
      title: String(track.title || '').slice(0, 1024),
      artist: String(track.artist || '').slice(0, 1024),
      plays: track.plays || 0,
      totalTime: track.totalTime || 0
    };
  }

  static combineTracks(stored, incoming, add) {
    return {
      title: incoming.title || stored.title || '',
      artist: incoming.artist || stored.artist || '',
      plays: add(stored.plays || 0, incoming.plays || 0),
      totalTime: add(stored.totalTime || 0, incoming.totalTime || 0)
    };
  }

  init() {
    this.ready = this.load().catch((error) => {
      console.error('Could not open playback stats:', error);
      if (typeof toast === 'function') toast("Couldn't open playback stats");
      return false;
    });
    return this.ready;
  }

  async load() {
    const req = indexedDB.open('YoutifiyStatsDB', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('stats', { keyPath: 'id' });
    this.db = await StatsManager.request(req);

    const read = (id) => StatsManager.request(this.db.transaction('stats').objectStore('stats').get(id));
    const summary = await read('stats-v2-summary');
    const sources = [
      ['main-stats', () => read('main-stats')],
      ['play-history', async () => ({ playHistory: (await read('play-history'))?.history })],
      ['local-storage', () => this.readLocalStorage()]
    ];
    // A failed read can abort its transaction. Read each legacy value separately
    // so one unreadable value cannot block the other or the new records.
    const unread = sources.filter(([id]) => !summary?.migrated?.includes(id));
    const legacy = await Promise.allSettled(unread.map(async ([id, readSource]) => [id, await readSource()]));
    for (const result of legacy) {
      if (result.status === 'rejected') console.warn('Older playback stats could not be read:', result.reason);
    }
    const readable = legacy.filter(result => result.status === 'fulfilled').map(result => result.value);
    if (readable.length) {
      try {
        await this.transaction(async (store) => {
          const summary = await StatsManager.request(store.get('stats-v2-summary'));
          const migrated = new Set(summary?.migrated);
          for (const [id, data] of readable) {
            if (migrated.has(id)) continue;
            migrated.add(id);
            await this.writeRecords(
              store, data || {}, id === 'main-stats' ? (a, b) => a + b : Math.max, [...migrated]
            );
          }
        });
      } catch (error) {
        console.warn('Older playback stats could not be imported:', error);
      }
    }

    const store = this.db.transaction('stats').objectStore('stats');
    const [totals, tracks, history] = await Promise.all([
      StatsManager.request(store.get('stats-v2-summary')),
      StatsManager.request(store.getAll(StatsManager.range('stats-v2-track'))),
      StatsManager.request(store.getAll(StatsManager.range('stats-v2-history')))
    ]);
    this.applySaved({
      totalPlays: totals?.totalPlays || 0,
      totalTime: totals?.totalTime || 0,
      trackStats: Object.fromEntries(tracks.map(({ id, ...track }) => [id[1], track]))
    });
    this.cache.playHistory = this.cache.playHistory.concat(history.reverse().map(({ id, ...play }) => play)).slice(0, 1000);
    return true;
  }

  readLocalStorage() {
    if (localStorage.getItem('stats_migrated')) return null;
    return {
      ...JSON.parse(localStorage.getItem('youtifiy_stats')),
      playHistory: JSON.parse(localStorage.getItem('youtifiy_history'))
    };
  }

  async transaction(update) {
    const tx = this.db.transaction('stats', 'readwrite');
    const done = new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error || new Error('Playback stats write aborted'));
    });
    const operation = async () => {
      try {
        return await update(tx.objectStore('stats'));
      } catch (error) {
        try { tx.abort(); } catch {}
        throw error;
      }
    };
    const [saved] = await Promise.all([operation(), done]);
    return saved;
  }

  async writeRecords(store, data, combine, migrated) {
    const request = StatsManager.request;
    const summary = await request(store.get('stats-v2-summary')) || {};
    const saved = StatsManager.empty();
    saved.totalPlays = combine(summary.totalPlays || 0, data.totalPlays || 0);
    saved.totalTime = combine(summary.totalTime || 0, data.totalTime || 0);
    store.put({
      id: 'stats-v2-summary',
      totalPlays: saved.totalPlays,
      totalTime: saved.totalTime,
      migrated: migrated || summary.migrated || []
    });

    await Promise.all(Object.entries(data.trackStats || {}).map(async ([uid, track]) => {
      const id = ['stats-v2-track', uid];
      const previous = await request(store.get(id)) || {};
      const next = StatsManager.combineTracks(previous, StatsManager.trackStats(track || {}), combine);
      store.put({ id, ...next });
      saved.trackStats[uid] = next;
    }));

    if (data.playHistory?.length) {
      for (const play of data.playHistory.slice(0, 1000).reverse()) {
        if (!play) continue;
        const track = String(play.track || '');
        const time = String(play.time || '');
        const { title, artist } = StatsManager.trackStats(play);
        const id = ['stats-v2-history', time, track || title];
        store.put({ id, track, time, title, artist });
      }
      const keys = await request(store.getAllKeys(StatsManager.range('stats-v2-history')));
      for (const key of keys.slice(0, -1000)) store.delete(key);
    }
    return saved;
  }

  enqueue(operation) {
    const next = this.writes.then(async () => {
      if (await this.ready) return operation();
    });
    this.writes = next.catch(() => {});
    return next;
  }

  applySaved(saved) {
    this.cache.totalPlays = saved.totalPlays + this.pending.totalPlays;
    this.cache.totalTime = saved.totalTime + this.pending.totalTime;
    for (const [uid, track] of Object.entries(saved.trackStats)) {
      this.cache.trackStats[uid] = StatsManager.combineTracks(
        track, this.pending.trackStats[uid] || {}, (a, b) => a + b
      );
    }
  }

  async flush() {
    const pending = this.pending;
    if (!pending.totalPlays && !pending.totalTime && !pending.playHistory.length) return;

    this.pending = StatsManager.empty();
    try {
      const saved = await this.transaction(store => this.writeRecords(store, pending, (a, b) => a + b));
      this.applySaved(saved);
    } catch (error) {
      this.pending.totalPlays += pending.totalPlays;
      this.pending.totalTime += pending.totalTime;
      this.pending.playHistory = this.pending.playHistory.concat(pending.playHistory).slice(0, 1000);
      for (const [uid, track] of Object.entries(pending.trackStats)) {
        this.pending.trackStats[uid] = StatsManager.combineTracks(track, this.pending.trackStats[uid] || {}, (a, b) => a + b);
      }
      throw error;
    }
  }

  save() {
    clearTimeout(this.saveTimeout);
    this.saveTimeout = null;
    return this.enqueue(() => this.flush()).catch(error => console.warn('Could not save playback stats:', error));
  }

  recordPlay(track) {
    const { title, artist } = StatsManager.trackStats(track);
    const play = { track: track.uid, title, artist, time: new Date().toISOString() };
    for (const stats of [this.cache, this.pending]) {
      stats.playHistory.unshift(play);
      if (stats.playHistory.length > 1000) stats.playHistory.pop();
      stats.totalPlays++;
      stats.trackStats[track.uid] ||= { title, artist, plays: 0, totalTime: 0 };
      stats.trackStats[track.uid].plays++;
    }
    this.debouncedSave(2000);
  }

  updatePlayTime(seconds) {
    const track = queue[currentTrackIndex];
    if (!track || !this.cache.trackStats[track.uid]) return;
    this.cache.totalTime += seconds;
    this.cache.trackStats[track.uid].totalTime += seconds;
    this.pending.totalTime += seconds;
    this.pending.trackStats[track.uid] ||= { ...StatsManager.trackStats(track), plays: 0, totalTime: 0 };
    this.pending.trackStats[track.uid].totalTime += seconds;
    this.debouncedSave();
  }

  // A steady stream of playback ticks must not keep pushing the save back.
  debouncedSave(delay = 5000) {
    if (this.saveTimeout === null) this.saveTimeout = setTimeout(() => this.save(), delay);
  }

  getStats() { return { ...this.cache }; }
  getHistory() { return [...this.cache.playHistory]; }

  mergeFromServer(rec) {
    if (!rec) return;
    return this.enqueue(async () => {
      await this.flush();
      const saved = await this.transaction(store => this.writeRecords(store, {
        ...rec, trackStats: rec.tracks
      }, Math.max));
      this.applySaved(saved);
      if (typeof renderStatsView === 'function' && document.getElementById('statTotalPlays')) renderStatsView();
    });
  }

  mergeDuplicate(keepUid, mergeUid) {
    if (keepUid === mergeUid) return Promise.resolve();
    return this.enqueue(async () => {
      await this.flush();
      const saved = await this.transaction(async (store) => {
        const id = ['stats-v2-track', mergeUid];
        const duplicate = await StatsManager.request(store.get(id));
        if (!duplicate) return null;
        const keep = await StatsManager.request(store.get(['stats-v2-track', keepUid]));
        const transfer = keep ? { ...duplicate, title: keep.title, artist: keep.artist } : duplicate;
        const saved = await this.writeRecords(store, { trackStats: { [keepUid]: transfer } }, (a, b) => a + b);
        store.delete(id);
        return saved;
      });
      if (saved) {
        delete this.cache.trackStats[mergeUid];
        this.applySaved(saved);
      }
    });
  }

  reset() {
    return this.enqueue(async () => {
      await this.transaction((store) => {
        store.clear();
        store.put({ id: 'stats-v2-summary', migrated: ['main-stats', 'play-history', 'local-storage'] });
      });
      this.cache = StatsManager.empty();
      this.pending = StatsManager.empty();
      try {
        localStorage.removeItem('youtifiy_stats');
        localStorage.removeItem('youtifiy_history');
      } catch {}
      return true;
    });
  }
}

// Singleton
const Stats = new StatsManager();
Stats.init();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) Stats.save();
});

// ============================================================================
// STATS VIEW
// ============================================================================

function renderStatsView() {
  const stats = Stats.getStats();
  const libraryArt = new Map([...queue, ...tracks].filter(track => track.albumArt).map(track => [track.uid, track.albumArt]));
  const cover = (uid) => Utils.escapeHtml(libraryArt.get(uid) || '');
  document.getElementById('searchContainer').style.display = "none";
  document.getElementById('statTotalPlays').textContent = stats.totalPlays.toLocaleString();
  document.getElementById('statTotalTime').textContent  = Math.floor(stats.totalTime / 3600) + 'h';

  const topTracks = Object.entries(stats.trackStats).sort((a, b) => (b[1]?.plays || 0) - (a[1]?.plays || 0));
  if (topTracks.length > 0) {
    document.getElementById('statTopTrack').textContent = topTracks[0][1].title || 'Unknown';
    const artistPlays = {};
    Object.values(stats.trackStats).forEach(t => {
      const a = t.artist?.split(',')[0]?.trim() || 'Unknown';
      artistPlays[a] = (artistPlays[a] || 0) + (t.plays || 0);
    });
    const topArtist = Object.entries(artistPlays).sort((a, b) => b[1] - a[1])[0];
    document.getElementById('statTopArtist').textContent = topArtist ? topArtist[0] : '-';
    document.getElementById('topartist').addEventListener('click', () => { if (topArtist) toast(`Artist played ${topArtist[1]} times`); });
  } else {
    document.getElementById('statTopTrack').textContent  = '-';
    document.getElementById('statTopArtist').textContent = '-';
  }

  const topTracksList = document.getElementById('topTracksList');
  topTracksList.innerHTML = topTracks.length === 0
    ? '<p style="color:var(--text-muted);">No play data yet. Play some songs!</p>'
    : topTracks.slice(0, 10).map(([uid, track]) => `
      <div class="top-track-item" onclick="playTrackByUid('${uid}')" style="cursor:pointer;">
        <img src="${cover(uid)}" alt="" style="width:52px;height:52px;border-radius:var(--radius-sm);object-fit:cover;border:1px solid var(--border);">
        <div class="top-track-info" style="flex:1;"><h5 style="font-size:14px;margin-bottom:4px;">${Utils.escapeHtml(track.title || 'Unknown')}</h5><p style="font-size:12px;color:var(--text-muted);">${Utils.escapeHtml(track.artist || 'Unknown Artist')}</p></div>
        <div class="top-track-plays" style="font-size:14px;color:var(--accent);font-weight:700;padding:6px 12px;background:rgba(var(--shadow-glow),0.5);border-radius:var(--radius-sm);">${track.plays} plays</div>
      </div>`).join('');

  const history = Stats.getHistory();
  document.getElementById('recentTracksList').innerHTML = history.length === 0
    ? '<p style="color:var(--text-muted);">No history yet</p>'
    : history.slice(0, 10).map(h => `
      <div class="top-track-item" onclick="playTrackByUid('${h.track}')" style="cursor:pointer;">
        <img src="${cover(h.track)}" alt="" style="width:52px;height:52px;border-radius:var(--radius-sm);object-fit:cover;border:1px solid var(--border);">
        <div class="top-track-info" style="flex:1;"><h5 style="font-size:14px;margin-bottom:4px;">${Utils.escapeHtml(h.title || 'Unknown')}</h5><p style="font-size:12px;color:var(--text-muted);">${Utils.escapeHtml(h.artist || 'Unknown')} • ${Utils.timeAgo(h.time)}</p></div>
      </div>`).join('');
}

function playTrackByUid(uid) {
  const track = tracks.find(t => t.uid === uid);
  if (!track) return;
  const i = queue.findIndex(t => t.uid === uid);
  if (i !== -1) playTrackAtIndex(0, audio, i);
  else { queue.unshift(track); QueueManager.render(); playTrackAtIndex(0, audio, 0); }
}

async function resetStats() {
  if (!confirm('Reset all playback statistics? This cannot be undone.')) return;
  try {
    if (!await Stats.reset()) {
      toast("Couldn't reset playback statistics");
      return;
    }
  } catch (error) {
    console.warn('Could not reset playback stats:', error);
    toast("Couldn't reset playback statistics");
    return;
  }
  playStats = { totalPlays: 0, totalTime: 0, trackStats: {} };
  playHistory = [];
  toast('Statistics reset');
}

// ============================================================================
// SETTINGS MANAGER
// ============================================================================

class SettingsManager {
  static opener = null;

  static open() {
    const modal = document.getElementById('settingsModal');
    if (!modal.classList.contains('active')) SettingsManager.opener = document.activeElement;
    modal.classList.add('active');
    window.ChristmasTheme?.ensureToggle();
    window.DevSettingsPreferences?.sync();
    window.refreshSavedFolderSetting?.();
    addLyricsSettings();
    [['apiKeyInput', apiKey], ['FileURLinput', svgfile], ['appTitleInput', document.title]].forEach(([id, value]) => {
      const input = document.getElementById(id);
      if (input) input.value = value;
    });
    const lyricsKeyInput = document.getElementById('lyricsApiKey');
    if (lyricsKeyInput && lyricsManager) lyricsKeyInput.value = lyricsManager.getApiKey();
    if (window.indexedDBManager?.refresh) setTimeout(() => window.indexedDBManager.refresh(), 100);
    modal.querySelector('.settings-tab[aria-selected="true"]')?.focus({ preventScroll: true });
  }

  static close() {
    document.getElementById('settingsModal').classList.remove('active');
    SettingsManager.opener?.focus({ preventScroll: true });
    SettingsManager.opener = null;
  }

  static selectSection(tab, modal) {
    if (tab.getAttribute('aria-selected') === 'true') return;
    modal.querySelectorAll('.settings-tab').forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    });
    modal.querySelector('.settings-content').scrollTop = 0;
  }

  static handleKeydown(event, modal) {
    if (event.key === 'Escape' || event.key === 'Tab') {
      Utils.handleDialogKeys(event, modal, SettingsManager.close);
      return;
    }

    const current = event.target.closest('.settings-tab');
    if (current) {
      const tabs = [...modal.querySelectorAll('.settings-tab')];
      const index = tabs.indexOf(current);
      let next;
      switch (event.key) {
        case 'ArrowRight':
        case 'ArrowDown': next = (index + 1) % tabs.length; break;
        case 'ArrowLeft':
        case 'ArrowUp': next = (index + tabs.length - 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: break;
      }
      if (next !== undefined) {
        event.preventDefault();
        event.stopPropagation();
        SettingsManager.selectSection(tabs[next], modal);
        tabs[next].focus();
      }
    }
  }

  static saveApiKey() {
    apiKey = document.getElementById('apiKeyInput').value.trim();
    localStorage.setItem('youtifiy_api_key', apiKey);
    youtubeAPI.key = apiKey;
    lyricsManager.setApiKey(apiKey);
    toast('API key saved');
    notifyKeysChanged();
  }

  static resetApiKey() {
    apiKey = '';
    localStorage.removeItem('youtifiy_api_key');
    localStorage.removeItem('youtifiy_lyrics_key');
    youtubeAPI.key = '';
    lyricsManager.apiKey = '';
    const lyricsKeyInput = document.getElementById('lyricsApiKey');
    if (lyricsKeyInput) lyricsKeyInput.value = '';
    document.getElementById('apiKeyInput').value = '';
    toast('API key reset');
    notifyKeysChanged();
  }

  static changeAppTitle() {
    const title = document.getElementById('appTitleInput').value.trim();
    if (title) { document.title = title; localStorage.setItem('youtifiy_title', title); toast('Title changed'); }
  }
}

// Legacy wrappers
const openSettings       = () => SettingsManager.open();
const closeSettings      = () => SettingsManager.close();
const saveApiKey         = () => SettingsManager.saveApiKey();
const resetApiKey        = () => SettingsManager.resetApiKey();

/* API keys follow the chat account (see YoutifyChat.keysChanged). */
function notifyKeysChanged() {
  try { if (window.YoutifyChat && window.YoutifyChat.keysChanged) window.YoutifyChat.keysChanged(); } catch (e) {}
}

/* Called by the chat when it pulls keys down from the account. */
window.applySyncedKeys = function (api, lyrics) {
  api = api || '';
  lyrics = lyrics || '';
  apiKey = api;
  if (api) localStorage.setItem('youtifiy_api_key', api); else localStorage.removeItem('youtifiy_api_key');
  if (lyrics) localStorage.setItem('youtifiy_lyrics_key', lyrics); else localStorage.removeItem('youtifiy_lyrics_key');
  try { youtubeAPI.key = api; } catch (e) {}
  try { if (lyricsManager) lyricsManager.apiKey = lyrics; } catch (e) {}
  const a = document.getElementById('apiKeyInput');
  if (a) a.value = api;
  const l = document.getElementById('lyricsApiKey');
  if (l) l.value = lyrics;
};
const changeAppTitle     = () => SettingsManager.changeAppTitle();

function saveFileURL() {
    var datSvg = document.getElementById('FileURLinput').value;
    localStorage.setItem('youtifiy_file_url', datSvg);
    var svgfile = datSvg;
    toast('FileURL saved for Updates');
}

// ============================================================================
// YOUTUBE SEARCH & DOWNLOADS
// ============================================================================

let lastYouTubeSearchQuery = '';
let lastYouTubeSearchHTML  = '';
let lastSearchVideos       = [];

let youtubeSearchToken = 0;
let youtubeSearchAbort = null;
async function searchYouTube() {
  const query = document.getElementById('ytSearchInput')?.value.trim();
  if (!query) return;
  if (!apiKey) { toast('Please set your API key in settings first'); return; }
  youtubeSearchAbort?.abort();
  const controller = youtubeSearchAbort = new AbortController();
  const token = ++youtubeSearchToken;
  lastYouTubeSearchQuery = query;
  const results = document.getElementById('searchResults');
  if (!results) return;
  results.setAttribute('aria-busy', 'true');
  results.innerHTML = '<div class="search-feedback" role="status">Searching YouTube…</div>';
  try {
    const data = await youtubeAPI.search(query, controller.signal);
    if (token !== youtubeSearchToken) return;
    const videos = Array.isArray(data.videos) ? data.videos.filter(v => v && v.video_length !== 'SHORTS') : [];
    lastSearchVideos = videos;
    results.textContent = '';
    if (!videos.length) results.innerHTML = '<div class="search-feedback" role="status">No results found. Try a different title or artist.</div>';
    videos.forEach((v, i) => {
      const item = document.createElement('div'); item.className = 'result-item';
      const thumb = document.createElement('img'); thumb.className = 'result-thumb'; thumb.alt = ''; thumb.loading = 'lazy';
      try { const url = new URL(v.thumbnails?.[0]?.url); if (['https:', 'http:'].includes(url.protocol)) thumb.src = url.href; } catch {}
      const meta = document.createElement('div'); meta.className = 'result-meta';
      const title = document.createElement('div'); title.className = 'result-title'; title.textContent = v.title || 'Unknown';
      const author = document.createElement('div'); author.className = 'result-author'; author.textContent = `${v.author || 'Unknown'}${v.video_length ? ' • ' + v.video_length : ''}`;
      meta.append(title, author);
      const add = document.createElement('button'); add.className = 'btn primary'; add.textContent = 'Add';
      add.setAttribute('onclick', `addYouTubeTrack(${i})`);
      item.append(thumb, meta, add); results.appendChild(item);
    });
  } catch (error) {
    if (token !== youtubeSearchToken || controller.signal.aborted) return;
    lastSearchVideos = [];
    results.innerHTML = '<div class="search-feedback" role="status">Search failed. Check your connection or API key, then try again.</div><button class="btn secondary" onclick="searchYouTube()">Try again</button>';
  } finally {
    if (token === youtubeSearchToken) {
      results.setAttribute('aria-busy', 'false');
      lastYouTubeSearchHTML = results.innerHTML;
      const visibleResults = document.getElementById('searchResults');
      if (visibleResults && visibleResults !== results) { visibleResults.innerHTML = lastYouTubeSearchHTML; visibleResults.setAttribute('aria-busy', 'false'); }
    }
  }
}

function isYouTubeDownloadPending(id) {
  return downloads.some(track => track.id === id && track.status !== 'Error');
}

function addYouTubeTrack(index) {
  if (!apiKey) { toast('Please set your API key in settings first'); return; }
  const v = lastSearchVideos[index];
  if (!v) { toast('That search result is no longer available — try searching again'); return; }
  if (isYouTubeDownloadPending(v.video_id)) { toast('That song is already in downloads'); return; }
  const thumbUrl = v.thumbnails?.[0]?.url || '';
  const track = { uid: Utils.generateUID(), type: 'youtube', id: v.video_id, title: v.title || 'Unknown', artist: v.author || 'Unknown', status: 'Fetching...', src: null, albumArt: thumbUrl, duration: 0, progress: 0 };
  downloads.push(track);
  QueueManager.rebuild();
  QueueManager.render();
  renderDownloads();
  youtubeAPI.download(track);
  toast('Added to downloads: ' + track.title);
}

async function addDownload() {
  const input = document.getElementById('ytUrlInput').value.trim();
  if (!input) return;
  if (!apiKey) { toast('Please set your API key in settings first'); return; }
  const id = youtubeAPI.parseID(input);
  if (!id) { toast('Enter a valid YouTube video link or 11-character ID'); return; }
  if (isYouTubeDownloadPending(id)) { toast('That song is already in downloads'); return; }
  const track = { uid: Utils.generateUID(), type: 'youtube', id, title: 'YT: ' + id, artist: 'YouTube', status: 'Fetching...', src: null, albumArt: null, duration: 0, progress: 0 };
  downloads.push(track);
  QueueManager.rebuild(); QueueManager.render(); renderDownloads();
  youtubeAPI.download(track);
  document.getElementById('ytUrlInput').value = '';
  toast('Download added');
}

async function PD(uid) {
  const t = downloads.find(d => d.uid === uid);
  if (!t || !t.url) { toast('Download not available'); return; }
  const targetUrl = t.url, name = t.title || 'download';
  try {
    const response = await fetch('https://cors-anywhere.herokuapp.com/' + targetUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    if (blob.type !== 'text/plain') {
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click();
    } else {
      toast('Click The temp access button and retry...');
      const w = 600, h = 700;
      const popout = window.open('about:blank', 'TextPreview', `width=${w},height=${h},left=${(screen.width-w)/2},top=${(screen.height-h)/2},menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes`);
      if (popout) popout.document.write(`<html><embed src="https://cors-anywhere.herokuapp.com/?='playspent.org'" width="100%" height="100%"></html>`);
    }
    window.URL.revokeObjectURL(url);
  } catch (err) { console.error('Download failed:', err); }
}

async function wPD(uid) {
  const t = downloads.find(d => d.uid === uid);
  if (!t || !t.url) { toast('Download not available'); return; }
  const targetUrl = t.url, name = t.title || 'download';
  try {
    const response = await fetch(targetUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    if (blob.type !== 'text/plain') {
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click();
    } else {
      console.log('something happened');
    }
    window.URL.revokeObjectURL(url);
  } catch (err) { console.error('Download failed:', err); }
}

async function PDU(Purl) {
  const targetUrl = Purl, name = 'download';
  try {
    const response = await fetch('https://cors-anywhere.herokuapp.com/' + targetUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    if (blob.type !== 'text/plain') {
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click();
    } else {
      toast('Click The temp access button and retry...');
      const w = 600, h = 700;
      const popout = window.open('about:blank', 'TextPreview', `width=${w},height=${h},left=${(screen.width-w)/2},top=${(screen.height-h)/2},menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes`);
      if (popout) popout.document.write(`<html><embed src="https://cors-anywhere.herokuapp.com/?='playspent.org'" width="100%" height="100%"></html>`);
    }
    window.URL.revokeObjectURL(url);
  } catch (err) { console.error('Download failed:', err); }
}

function renderDownloads() {
  const list = document.getElementById('downloadList');
  if (!list) return;
  if (downloads.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg></div><div class="empty-title">No downloads yet</div></div>`;
    return;
  }
  // add : ${t.progress/10}% if it has progress
  list.innerHTML = downloads.map(t => `
    <div class="result-item">
      <div class="result-thumb" style="background-image:url('${t.albumArt||''}')">${t.albumArt?'':'<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>'}</div>
      <div class="result-meta">
        <div class="result-title">${Utils.escapeHtml(t.title)}</div>
        ${t.url ? `<div class="result-author">${t.status}</div>` : `<div class="result-author">${t.status != "Fetching..." || t.status != "Error" ? t.status+": "+(t.progress/10)+"%" : t.status}</div>`}
      </div>
      ${t.url ? `<button onclick="wPD('${t.uid}')" class="btn secondary" download>Download MP3</button>` : ''}
    </div>`).join('');
}

// This is a independent download function
async function DwURL(t) {
  if (!t) { toast('Download not available'); return; }
  const targetUrl = t;
  try {
    const response = await fetch(targetUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    if (blob.type !== 'text/plain') {
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click();
    } else {
      toast('Click The temp access button and retry...');
      const w = 600, h = 700;
      const popout = window.open('about:blank', 'TextPreview', `width=${w},height=${h},left=${(screen.width-w)/2},top=${(screen.height-h)/2},menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes`);
      if (popout) popout.document.write(`<html><embed src="https://cors-anywhere.herokuapp.com/?='playspent.org'" width="100%" height="100%"></html>`);
    }
    window.URL.revokeObjectURL(url);
  } catch (err) { console.error('Download failed:', err); }
}

async function DURL(t) {
  if (!t) { toast('Download not available'); return; }
  const targetUrl = t;
  try {
    const response = await fetch('https://cors-anywhere.herokuapp.com/' + targetUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    if (blob.type !== 'text/plain') {
      const a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click();
    } else {
      toast('Click The temp access button and retry...');
      const w = 600, h = 700;
      const popout = window.open('about:blank', 'TextPreview', `width=${w},height=${h},left=${(screen.width-w)/2},top=${(screen.height-h)/2},menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes`);
      if (popout) popout.document.write(`<html><embed src="https://cors-anywhere.herokuapp.com/?='playspent.org'" width="100%" height="100%"></html>`);
    }
    window.URL.revokeObjectURL(url);
  } catch (err) { console.error('Download failed:', err); }
}

// ============================================================================
// VIEW MANAGER
// ============================================================================

class ViewManager {
  static HOME_HTML = `
    <div class="header" id="searchContainer">
      <div class="search-container">
        <input type="text" class="search-input" placeholder="Search for songs, artists..." id="searchInput"><span class="search-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span></input>
      </div>
      <div class="user-profile"></div>
    </div>
    <div id="homeView">
      <section class="ios-home-hero">
        <div class="hero-now">
          <div class="hero-art" id="heroArt"></div>
          <div class="hero-now-meta">
            <div class="hero-now-label">Now Playing</div>
            <div class="hero-now-title" id="heroTitle">No track playing</div>
            <div class="hero-now-artist" id="heroArtist">Select a track to begin</div>
            <div class="hero-status" id="heroStatus">0 songs ready</div>
          </div>
        </div>
      </section>
      <div class="section-header"></div>
      <div class="queue-container">
        <div class="queue-header">
          <div class="queue-title">Songs</div>
          <div class="queue-controls">
            <div class="player-title queue-status" id="QueueSearchStatus"></div>
            <button class="queue-utility-btn" onclick="jumpToCurrentTrack()" title="Jump to now playing"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="2"></circle><path d="M12 3v3"></path><path d="M12 18v3"></path><path d="M3 12h3"></path><path d="M18 12h3"></path></svg>Now Playing</button>
            <button class="queue-utility-btn" onclick="shuffleQueue()" title="Shuffle queue"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>Shuffle</button>
            <div class="queue-overflow">
              <button class="queue-utility-btn queue-sort-toggle" onclick="toggleQueueSort(event)" title="Sort queue" aria-haspopup="true" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h12"></path><path d="M3 12h8"></path><path d="M3 18h5"></path><path d="M17 9l3-3 3 3"></path><path d="M20 6v12"></path></svg><span class="queue-sort-label">Sort</span></button>
              <div class="queue-overflow-menu queue-sort-menu" role="menu">
                <button data-sort="title" onclick="sortQueueBy('title')" role="menuitem">Title</button>
                <button data-sort="artist" onclick="sortQueueBy('artist')" role="menuitem">Artist</button>
                <button data-sort="album" onclick="sortQueueBy('album')" role="menuitem">Album</button>
                <button data-sort="duration" onclick="sortQueueBy('duration')" role="menuitem">Duration</button>
              </div>
            </div>
            <div class="queue-overflow">
              <button class="queue-utility-btn queue-overflow-toggle" id="queueOverflowToggle" onclick="toggleQueueOverflow(event)" title="More queue actions" aria-label="More queue actions" aria-expanded="false"><span aria-hidden="true">•••</span></button>
              <div class="queue-overflow-menu" id="queueOverflowMenu" role="menu">
                <button id="clearQueueSearchBtn" onclick="clearQueueSearch();closeQueueOverflow()" role="menuitem">Clear search</button>
                <button onclick="playRandomTrack();closeQueueOverflow()" role="menuitem">Random track</button>
                <button id="favoriteNowBtn" onclick="toggleFavoriteCurrentTrack();closeQueueOverflow()" role="menuitem">Favorite current track</button>
                <button onclick="copyNowPlaying();closeQueueOverflow()" role="menuitem">Copy now playing</button>
                <button onclick="saveQueueAsPlaylist();closeQueueOverflow()" role="menuitem">Save queue as playlist</button>
                <button onclick="addCurrentTrackToPlaylist();closeQueueOverflow()" role="menuitem">Add current track to playlist</button>
                <button onclick="addShownToPlaylist();closeQueueOverflow()" role="menuitem">Add shown songs to playlist</button>
                <div class="queue-overflow-divider"></div>
                <div class="queue-storage-info" id="StorageInfo"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="queue-list" id="queueList">
          <div class="empty-state"><div class="empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg></div><div class="empty-title">Your queue is empty</div><div class="empty-subtitle">Import some music to get started</div></div>
        </div>
      </div>
    </div>
    <div id="searchView" style="display:none">
      <div class="search-panel">
        <h2 style="margin-bottom:24px;font-size:32px;font-weight:800">Search YouTube</h2>
        <form class="search-panel-header" onsubmit="event.preventDefault(); searchYouTube()">
          <input class="search-panel-input" id="ytSearchInput" aria-label="Search YouTube" placeholder="Search for songs, artists, albums...">
          <button class="btn primary" type="submit">Search</button>
        </form>
        <div class="search-results" id="searchResults"></div>
      </div>
    </div>
    <div id="downloadsView" style="display:none">
      <div class="search-panel">
        <h2 style="margin-bottom:24px;font-size:32px;font-weight:800">Downloads</h2>
        <form class="search-panel-header" onsubmit="event.preventDefault(); addDownload()">
          <input class="search-panel-input" id="ytUrlInput" aria-label="YouTube URL or ID" placeholder="Enter YouTube URL or ID...">
          <button class="btn primary" type="submit">Add Download</button>
        </form>
        <div class="search-results" id="downloadList"><div class="empty-state"><div class="empty-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg></div><div class="empty-title">No downloads yet</div></div></div>
      </div>
    </div>
    <div id="statsView" style="display:none">
      <div class="search-panel">
        <h2 style="margin-bottom:24px;font-size:32px;font-weight:800">Playback Statistics</h2>
        <div class="stats-grid" id="statsGrid">
          <div class="stats-card"><h4 id="statTotalPlays">0</h4><p>Total Plays</p></div>
          <div class="stats-card"><h4 id="statTotalTime">0h</h4><p>Listening Time</p></div>
          <div class="stats-card"><h4 id="statTopTrack">-</h4><p>Top Track</p></div>
          <div class="stats-card" id="topartist"><h4 id="statTopArtist">-</h4><p>Top Artist</p></div>
        </div>
        <div class="settings-section" style="margin-top:32px;"><div class="settings-section-title">Top Tracks</div><div class="top-tracks-list" id="topTracksList"><p style="color:var(--text-muted);">No play data yet. Play some songs!</p></div></div>
        <div class="settings-section" style="margin-top:24px;"><div class="settings-section-title">Recently Played</div><div class="top-tracks-list" id="recentTracksList"><p style="color:var(--text-muted);">No history yet</p></div></div>
        <button class="btn secondary" onclick="resetStats()" style="margin-top:24px;width:100%;background:linear-gradient(135deg,#ff4444 0%,#ff6b6b 100%);border:none;color:white;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
          Reset All Statistics
        </button>
      </div>
    </div>`;

  static restoreDownloadsAndSearch() {
    // main.innerHTML gets rebuilt from the static HOME_HTML template on every
    // navigation (needed because AlbumManager.show() replaces #mainContent
    // wholesale), which otherwise silently resets the downloads list back to
    // its "No downloads yet" placeholder and drops any YouTube search
    // results. Re-hydrate both from state that actually persists.
    renderDownloads();
    if (lastYouTubeSearchQuery) {
      const ytSearchInputEl = document.getElementById('ytSearchInput');
      if (ytSearchInputEl) ytSearchInputEl.value = lastYouTubeSearchQuery;
    }
    if (lastYouTubeSearchHTML) {
      const searchResultsEl = document.getElementById('searchResults');
      if (searchResultsEl) searchResultsEl.innerHTML = lastYouTubeSearchHTML;
    }
  }

  static returnToHome() {
    ViewManager.returnTo('home');
  }

  static returnTo(place) {
    const classes = document.body.classList;
    if (classes.contains('yc-chat-open') && !classes.contains('yc-classic-chat')) window.YoutifyChat?.close();
    currentView = place;
    const main = document.getElementById('mainContent');
    main.innerHTML = ViewManager.HOME_HTML;
    ViewManager.restoreDownloadsAndSearch();

    if (place === 'home') {
      document.getElementById('searchContainer').style.display = "";

      document.getElementById('searchInput').addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        QueueManager.render(q);
      });

      document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.view === 'home'));
      QueueManager.render();
      return;
    }

    const views = { homeView: 'home', searchView: 'search', downloadsView: 'downloads', statsView: 'stats', albumView: 'album'};
    Object.entries(views).forEach(([id, v]) => {
      const el = document.getElementById(id);
      if (el) el.style.display = place === v ? 'block' : 'none';
    });
    document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.view === place));
    document.getElementById('searchContainer').style.display = "none";
    if (place === 'stats') renderStatsView();
    if (place === 'album') AlbumManager.show();
    if (place === 'playlists') PlaylistManager.show();
  }
}

const returnTo     = (...args) => ViewManager.returnTo(...args);
const returnToHome = () => ViewManager.returnToHome();

// ============================================================================
// KEYBOARD SHORTCUTS
// ============================================================================

const shortcuts = {
  'Space':'Play/Pause', 'ArrowRight':'Skip +5s', 'ArrowLeft':'Back -5s',
  'ArrowUp':'Volume up', 'ArrowDown':'Volume down', 'KeyN':'Next track',
  'KeyP':'Previous track', 'KeyL':'Toggle lyrics', 'KeyS':'Shuffle',
  'KeyR':'Repeat mode', 'KeyM':'Mute', 'KeyF':'Search', 'KeyA':'Album view',
  'KeyE':'Audio effects', 'KeyI':'Track info', 'KeyJ':'Jump to playing',
  'KeyD':'Random track', 'Slash':'Shortcuts help'
};

function openShortcutsModal() {
  const modal = Utils.createModal('Keyboard Shortcuts');
  modal.body.innerHTML = `
    <div class="dialog-card">
      <p class="dialog-card-description">Use these keys whenever you’re outside a text field.</p>
      ${Object.entries(shortcuts).map(([key, action]) => `
        <div class="shortcut-item"><span>${action}</span><kbd class="shortcut-key">${key.replace('Key','').replace('Arrow','')}</kbd></div>`).join('')}
    </div>`;
}

// ============================================================================
// MEMORY PROFILER
// ============================================================================

class MemoryProfiler {
  async analyze() {
    console.clear();
    console.log('%c🔍 Memory Profiler Starting...', 'color:#ff6b9d;font-size:16px;font-weight:bold;');
    if (window.gc) { window.gc(); console.log('%c✅ Garbage collection forced', 'color:#4ade80'); }
    this.showBasicInfo();
    this.analyzeDOM();
    this.analyzeEventListeners();
    this.analyzeGlobalScope();
    await this.findDetachedNodes();
    this.findLargeObjects();
    this.analyzeStorage();
    console.log('%c📊 Analysis Complete!', 'color:#ff6b9d;font-size:14px;font-weight:bold;');
    return this.getSummary();
  }

  showBasicInfo() {
    if (!performance.memory) { console.log('%c⚠️ performance.memory not available (try Chrome)', 'color:#ffaa00'); return; }
    const mem = performance.memory;
    const used = (mem.usedJSHeapSize/1048576).toFixed(2);
    const total = (mem.totalJSHeapSize/1048576).toFixed(2);
    const limit = (mem.jsHeapSizeLimit/1048576).toFixed(2);
    const pct = ((mem.usedJSHeapSize/mem.jsHeapSizeLimit)*100).toFixed(1);
    console.group('%c💾 Heap Memory Usage', 'color:#a78bfa;font-weight:bold;');
    console.log(`Used: ${used} MB`); console.log(`Total: ${total} MB`); console.log(`Limit: ${limit} MB`);
    console.log(`Usage: %c${pct}%`, pct > 80 ? 'color:#ff4444;font-weight:bold;' : 'color:#4ade80;');
    if (pct > 80) console.warn('%c⚠️ High memory usage detected!', 'color:#ff4444;font-size:12px;');
    console.groupEnd();
  }

  analyzeDOM() {
    console.group('%c🌳 DOM Analysis', 'color:#60a5fa;font-weight:bold;');
    const stats = {
      totalElements: document.getElementsByTagName('*').length,
      divs: document.getElementsByTagName('div').length,
      scripts: document.scripts.length,
      stylesheets: document.styleSheets.length,
      images: document.images.length,
      iframes: document.getElementsByTagName('iframe').length
    };
    const countNodes = (node) => { let c = 1; for (let ch of node.children) c += countNodes(ch); return c; };
    stats.totalNodes = countNodes(document.body);
    Object.entries(stats).forEach(([k,v]) => console.log(k + ':', typeof v === 'number' ? v.toLocaleString() : v));
    if (stats.totalElements > 5000) console.warn('%c⚠️ Very large DOM! Consider virtual scrolling', 'color:#ff4444');
    else if (stats.totalElements > 2000) console.warn('%c⚠️ Large DOM detected', 'color:#ffaa00');
    console.groupEnd(); return stats;
  }

  analyzeEventListeners() {
    console.group('%c📡 Event Listeners', 'color:#fbbf24;font-weight:bold;');
    let total = 0; const types = {};
    document.querySelectorAll('*').forEach(el => {
      for (const attr of el.attributes) {
        if (attr.name.startsWith('on')) { total++; types[attr.name] = (types[attr.name] || 0) + 1; }
      }
    });
    console.log('Inline handlers found:', total); console.log('Types:', types);
    console.groupEnd();
  }

  analyzeGlobalScope() {
    console.group('%c🌍 Global Scope', 'color:#4ade80;font-weight:bold;');
    console.log('Global variables:', Object.keys(window).length);
    console.groupEnd();
  }

  async findDetachedNodes() {
    console.group('%c🔍 Detached Nodes', 'color:#f472b6;font-weight:bold;');
    console.log('Use Chrome DevTools heap snapshot to find detached nodes');
    console.groupEnd();
  }

  findLargeObjects() {
    console.group('%c📦 Large Objects', 'color:#fb923c;font-weight:bold;');
    try {
      const tracksSize = JSON.stringify(tracks).length;
      console.log(`tracks array: ~${(tracksSize/1024).toFixed(1)} KB (${tracks.length} tracks)`);
      if (waveformData.size > 0) console.log(`waveformData: ${waveformData.size} entries`);
    } catch (e) {}
    console.groupEnd();
  }

  analyzeStorage() {
    console.group('%c💾 Storage Analysis', 'color:#818cf8;font-weight:bold;');
    try {
      let lsSize = 0;
      for (const key of Object.keys(localStorage)) { lsSize += localStorage.getItem(key)?.length || 0; }
      console.log(`localStorage: ~${(lsSize/1024).toFixed(1)} KB`);
    } catch (e) {}
    if (navigator.storage?.estimate) {
      navigator.storage.estimate().then(({ usage, quota }) => {
        console.log(`IndexedDB/Cache: ${Utils.formatBytes(usage)} / ${Utils.formatBytes(quota)}`);
      });
    }
    console.groupEnd();
  }

  getSummary() {
    const summary = { timestamp: new Date().toISOString(), url: window.location.href, userAgent: navigator.userAgent };
    if (performance.memory) {
      summary.heapUsedMB  = (performance.memory.usedJSHeapSize/1048576).toFixed(2);
      summary.heapTotalMB = (performance.memory.totalJSHeapSize/1048576).toFixed(2);
      summary.heapLimitMB = (performance.memory.jsHeapSizeLimit/1048576).toFixed(2);
    }
    summary.domElements    = document.getElementsByTagName('*').length;
    summary.globalVariables = Object.keys(window).length;
    return summary;
  }

  startMonitoring(interval = 5000) {
    console.log(`%c📊 Starting memory monitoring (every ${interval}ms)`, 'color:#4ade80;font-weight:bold;');
    const history = [];
    const monitor = () => {
      if (!performance.memory) { console.log('Memory API not available'); return; }
      const mem = performance.memory;
      const data = { time: Date.now(), used: (mem.usedJSHeapSize/1048576).toFixed(2), total: (mem.totalJSHeapSize/1048576).toFixed(2) };
      history.push(data);
      if (history.length > 20) history.shift();
      if (history.length >= 5) {
        const recent = history.slice(-5);
        const growing = recent.every((v, i, a) => i === 0 || parseFloat(v.used) >= parseFloat(a[i-1].used));
        if (growing) {
          const growth = parseFloat(recent[recent.length-1].used) - parseFloat(recent[0].used);
          if (growth > 10) console.warn(`%c⚠️ Possible memory leak! Growth: ${growth.toFixed(2)} MB`, 'color:#ff4444');
        }
      }
      console.log(`Heap: ${data.used} MB / ${data.total} MB`);
    };
    const intervalId = setInterval(monitor, interval);
    return { stop: () => { clearInterval(intervalId); console.log('Monitoring stopped'); }, getHistory: () => history, intervalId };
  }
}

const MemoryP = new MemoryProfiler();
function checkMemory()           { return MemoryP.analyze(); }
function monitorMemory(secs=30)  { const m = MemoryP.startMonitoring(2000); setTimeout(() => m.stop(), secs*1000); return m; }

console.log('%c🔧 Memory Profiler Loaded', 'color:#ff6b9d;font-size:14px;font-weight:bold;');
console.log('Usage:\n  checkMemory()      - Run full analysis\n  monitorMemory(30)  - Monitor for 30 seconds');

// ============================================================================
// CHANGELOG MANAGER
// ============================================================================

class ChangelogManager {
  static opener = null;

  static formatText(text) {
    return text.replace(/\(<(.*?)>\)/g, '<small class="changelog-note">$1</small>');
  }

  static show(force = true) {
    const lastSeen = localStorage.getItem('lastChangelogVersion');
    const modal    = document.getElementById('changelogModal');
    const list     = document.getElementById('changelogList');
    if (!modal || !list || modal.classList.contains('active')) return;
    if (!force && lastSeen === version) return;

    ChangelogManager.opener = document.activeElement;
    const versions = Object.keys(CHANGELOG_DATA).sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' }));
    list.innerHTML = versions.map(ver => `
      <section class="dialog-card changelog-release">
        <h3 class="dialog-card-title changelog-version">${ver}${ver === version || ver === 'Release ' + version
          ? ' <span class="changelog-current">Current</span>' : ''}</h3>
        <ul>${CHANGELOG_DATA[ver].map(item => `<li>${ChangelogManager.formatText(item)}</li>`).join('')}</ul>
      </section>`).join('');

    modal.classList.add('active');
    list.scrollTop = 0;
    modal.querySelector('.app-dialog-close').focus({ preventScroll: true });
    localStorage.setItem('lastChangelogVersion', version);
  }

  static close() {
    document.getElementById('changelogModal').classList.remove('active');
    ChangelogManager.opener?.focus({ preventScroll: true });
    ChangelogManager.opener = null;
  }
}

const formatChangelogText = (...args) => ChangelogManager.formatText(...args);
const showChangelogModal  = (...args) => ChangelogManager.show(...args);
const closeChangelog      = () => ChangelogManager.close();
const changelogOverlay = document.getElementById('changelogModal');
changelogOverlay.addEventListener('click', event => {
  if (event.target === changelogOverlay) closeChangelog();
});
changelogOverlay.addEventListener('keydown', event => Utils.handleDialogKeys(event, changelogOverlay, closeChangelog));

// ============================================================================
// LYRICS MANAGER
// ============================================================================

// ---- am-lyrics: loader + IndexedDB fetch cache ----------------------------
const AM_LYRICS_URL = 'https://cdn.jsdelivr.net/npm/@uimaxbai/am-lyrics@1.8.7/dist/src/am-lyrics.min.js';

// Caches GET responses from the lyric providers am-lyrics talks to (7 days).
// Only those hosts are touched, so the rest of the app's fetches are unaffected.
(function installLyricsFetchCache() {
  if (window.__lyricsFetchCacheInstalled) return;
  window.__lyricsFetchCacheInstalled = true;
  const DB = 'youtifiy-lyrics-fetch-cache', STORE = 'responses', MAX_AGE = 7 * 24 * 60 * 60 * 1000;
  const HOSTS = ['lrc.red', 'lrclib.net', 'binimum.org', 'lyricsplus.prjktla.workers.dev',
    'lyricsplus-seven.vercel.app', 'lyrics-plus-backend.vercel.app', 'unison.boidu.dev',
    'fetch-genius.samidy.workers.dev'];
  const cacheable = url => { try { const h = new URL(url).hostname; return HOSTS.some(x => h === x || h.endsWith('.' + x)); } catch { return false; } };
  const openDb = () => new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const dbGet = async key => { const db = await openDb(); return new Promise((res, rej) => { const q = db.transaction(STORE).objectStore(STORE).get(key); q.onsuccess = () => { db.close(); res(q.result); }; q.onerror = () => { db.close(); rej(q.error); }; }); };
  const dbPut = async (key, val) => { const db = await openDb(); return new Promise((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(val, key); tx.oncomplete = () => { db.close(); res(); }; tx.onerror = () => { db.close(); rej(tx.error); }; }); };
  window.clearLyricsFetchCache = async () => {
    try { const db = await openDb(); await new Promise(res => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).clear(); tx.oncomplete = res; tx.onerror = res; }); db.close(); console.log('[lyrics cache] cleared'); } catch (e) {}
  };

  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    let url = '', method = 'GET';
    try {
      url = typeof input === 'string' ? input : (input instanceof URL ? input.href : input.url);
      method = String(init?.method || (typeof input === 'object' && input.method) || 'GET').toUpperCase();
    } catch (e) { return realFetch(input, init); }
    if (method !== 'GET' || !cacheable(url)) return realFetch(input, init);
    try {
      const signal = init?.signal || input?.signal;
      signal?.throwIfAborted();
      const hit = window.__freshLyricsRequests > 0 ? null : await dbGet(url);
      signal?.throwIfAborted();
      if (hit && Date.now() - hit.ts < MAX_AGE) {
        return new Response(hit.body, { status: hit.status, headers: { 'content-type': hit.type } });
      }
    } catch (e) { if (e.name === 'AbortError') throw e; }
    const res = await realFetch(input, init);
    if (res.ok) {
      const type = res.headers.get('content-type') || '';
      if (/json|text|xml/i.test(type)) {
        res.clone().text().then(body => {
          const t = body.trim();
          if (!t || t === '[]' || t === '{}' || t === 'null') return; // never cache "nothing found"
          return dbPut(url, { body, status: res.status, type, ts: Date.now() });
        }).catch(() => {});
      }
    }
    return res;
  };
})();

let _amLyricsLoad = null;
function loadAmLyrics() {
  if (!_amLyricsLoad) {
    let timer;
    _amLyricsLoad = Promise.race([
      import(AM_LYRICS_URL).then(() => customElements.whenDefined('am-lyrics')),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Lyrics renderer took too long to load')), 10000); })
    ]).finally(() => clearTimeout(timer)).catch(e => { _amLyricsLoad = null; throw e; });
  }
  return _amLyricsLoad;
}

function initLyrics() {
  lyricsManager = new UnifiedLyricsManager();
  console.log('✅ Lyrics manager initialized');
}

// Follow the renderer's media clock. Rebuild the timing index only when the lyric markup changes.
class YoutifyKaraoke {
    constructor(el) {
        this.el = el;
        this.root = el.shadowRoot;
        this.el.setAttribute('data-yk-mode', '');
        this.rises = new Set();
        this.reducedMotion = el.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)');
        const timed = '.lyrics-container, .lyrics-line, .lyrics-syllable';
        const containsLyrics = node => node.nodeType === 1 && (node.matches(timed) || node.querySelector(timed));
        this.observer = new MutationObserver(records => {
            if (records.some(r => r.type === 'attributes' ? r.target.matches(timed) :
                Array.from(r.addedNodes).some(containsLyrics) || Array.from(r.removedNodes).some(containsLyrics))) {
                this.rebuild();
            }
        });
        this.observer.observe(this.root, { childList: true, subtree: true, attributes: true,
            attributeFilter: ['data-start-time', 'data-end-time'] });
        this.rebuild();
    }

    clear() {
        this.stopRises();
        for (const el of this.root.querySelectorAll('[data-yk-line]')) delete el.dataset.ykLine;
        for (const el of this.root.querySelectorAll('[data-yk-word]')) delete el.dataset.ykWord;
        for (const el of this.root.querySelectorAll('[data-yk-part]')) delete el.dataset.ykPart;
        this.entries = [];
        this.events = [];
        this.cursor = 0;
        this.lastTime = NaN;
    }

    rebuild() {
        this.clear();
        const validTime = el => {
            const { startTime, endTime } = el.dataset;
            return startTime?.trim() && endTime?.trim() && Number.isFinite(+startTime) &&
                Number.isFinite(+endTime) && +endTime > +startTime;
        };
        for (const line of this.root.querySelectorAll('.lyrics-container:not(.is-unsynced) .lyrics-line:not(.lyrics-gap)')) {
            if (!validTime(line)) continue;
            let start = Number(line.dataset.startTime), end = Number(line.dataset.endTime);
            const count = this.entries.length;
            for (const part of line.querySelectorAll('.lyrics-word .lyrics-syllable:not(.line-synced, .transliteration)')) {
                if (!validTime(part)) continue;
                const from = Number(part.dataset.startTime), to = Number(part.dataset.endTime);
                this.entries.push({ el: part, start: from, end: to, key: 'ykPart' });
                part.closest('.lyrics-word').dataset.ykWord = '';
                start = Math.min(start, from);
                end = Math.max(end, to);
            }
            if (this.entries.length > count) this.entries.push({ el: line, start, end, key: 'ykLine' });
        }
        for (const entry of this.entries) {
            this.events.push({ at: entry.start, entry }, { at: entry.end, entry });
        }
        this.events.sort((a, b) => a.at - b.at);
        this.update(Number(this.el.currentTime), false);
    }

    stopRises() {
        for (const rise of this.rises) rise.cancel();
        this.rises.clear();
    }

    pop(part) {
        if (this.reducedMotion.matches || this.el.isUserScrolling) return;
        const rise = part.animate([
            { translate: '0 0', scale: '1' },
            { offset: .32, translate: '0 -.075em', scale: '1.045' },
            { offset: .65, translate: '0 -.015em', scale: '1.008' },
            { translate: '0 0', scale: '1' }
        ], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
        this.rises.add(rise);
        rise.onfinish = rise.oncancel = () => this.rises.delete(rise);
    }

    setState(entry, time) {
        const state = time < entry.start ? 'future' : time < entry.end ? 'active' : 'past';
        entry.el.dataset[entry.key] = state;
    }

    update(time, play) {
        if (!Number.isFinite(time) || time === this.lastTime) return;
        if (!Number.isFinite(this.lastTime) || time < this.lastTime || time - this.lastTime >= 500 || !play) {
            this.cursor = 0;
            this.stopRises();
            for (const entry of this.entries) this.setState(entry, time);
            while (this.cursor < this.events.length && this.events[this.cursor].at <= time) this.cursor++;
        } else {
            while (this.cursor < this.events.length && this.events[this.cursor].at <= time) {
                const { at, entry } = this.events[this.cursor++];
                this.setState(entry, time);
                if (entry.key === 'ykPart' && at === entry.start && time < entry.end) this.pop(entry.el);
            }
        }
        this.lastTime = time;
    }

    dispose() {
        this.observer.disconnect();
        this.clear();
        this.el.removeAttribute('data-yk-mode');
    }
}

class UnifiedLyricsManager {
    constructor() {
        this.apiKey = localStorage.getItem('youtifiy_lyrics_key') || '';
        this.geniusErr = null;
        this.musixErr = null;
        this.spotifyErr = null;
        this.currentLyrics = null;
        this.parsedLines = [];
        this.isOpen = false;
        this.currentLineIndex = -1;
        this.songDuration = 0;
        this.isLoading = false;
        this.cache = new Map();
        this.lastTrackTitle = null;
        this.currentSource = null;
        this.db = null;
        this.isFetching = false;
        this.handleTimeUpdate = this.handleTimeUpdate.bind(this);
        // am-lyrics state
        this.amEl = null;            // the single shared <am-lyrics> element
        this.amActive = false;       // true while am-lyrics is the thing on screen
        this.amToken = 0;            // bumped to cancel in-flight am-lyrics waits
        this.amErr = null;
        this.amTrackKey = null;
        this.amOffsetMs = 0;         // user sync nudge for the current track (+ = lyrics later)
        this.amBar = null;           // floating toolbar (font size, offset, loop, focus, copy)
        this.amJump = null;          // "jump to current line" pill
        this.amLoop = null;          // {start,end,index} in lyric-time ms while line-looping
        this.amBarTimer = null;
        this.amFontScale = Math.max(0.7, Math.min(1.8, Number(localStorage.getItem('youtifiy_lyrics_fontscale')) || 1));
        this.karaokeEnabled = localStorage.getItem('youtify.dev.karaoke') === '1';
        this.amFocus = localStorage.getItem('youtifiy_lyrics_focus') === '1';
        this.amAmbient = true;       // cover glow is part of the normal lyrics view now
        this.amMenu = null; this.amSearch = null; this.amGlow = null;
        this._searchHits = []; this._searchSel = 0;
        this.amFade = true;          // so is the edge fade
        this.amSpacing = [0.6, 1, 1.6].includes(Number(localStorage.getItem('youtifiy_lyrics_spacing'))) ? Number(localStorage.getItem('youtifiy_lyrics_spacing')) : 1;

        this._lastAmT = null;        // last time value pushed into <am-lyrics>, skips redundant updates
        this.fetchingKey = null;
        this.pendingTrackChange = false;
        this.dbReady = this.initDB().catch(error => console.warn('Lyrics storage unavailable', error));
        this.dbReady.finally(() => this.init());
    }
    async initDB() {
        return new Promise((resolve) => {
            const timeout = setTimeout(() => resolve(null), 2500);
            const req = indexedDB.open('YoutifiyLyricsDB', 1);
            req.onblocked = () => resolve(null);
            req.onerror = () => { console.error('❌ Lyrics DB failed to open'); resolve(null); };
            req.onsuccess = () => { clearTimeout(timeout); this.db = req.result; this.db.onversionchange = () => { this.db.close(); this.db = null; }; console.log('✅ Lyrics DB opened'); resolve(this.db); };
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('lyrics')) {
                    const store = db.createObjectStore('lyrics', { keyPath: 'id' });
                    store.createIndex('trackId', 'trackId', { unique: false });
                    store.createIndex('dateAdded', 'dateAdded', { unique: false });
                    console.log('✅ Created lyrics store');
                }
            };
        });
    }

    
    getLyricsTrackId(track) {
        // Preserve Unicode and punctuation: stripping them merges unrelated songs.
        return JSON.stringify([String(track.title || '').normalize('NFKC').trim().toLowerCase(),
            String(track.artist || '').normalize('NFKC').trim().toLowerCase()]);
    }
    isCurrentLyricsTrack(track) {
        const current = queue[currentTrackIndex];
        return !!current && this.getLyricsTrackId(current) === this.getLyricsTrackId(track);
    }

    beginTrackPlayback(track, seconds, request) {
        this.lyricsPlaybackAnchor = { key: this.getLyricsTrackId(track), seconds: Math.max(0, Number(seconds) || 0), request, pending: true };
    }
    finishTrackPlayback(track, request) {
        const anchor = this.lyricsPlaybackAnchor;
        if (!anchor || anchor.request !== request || anchor.key !== this.getLyricsTrackId(track)) return;
        anchor.pending = false;
        if (this.isCurrentLyricsTrack(track)) this.handleTimeUpdate();
    }
    getLyricsPlaybackSeconds() {
        const track = queue[currentTrackIndex], anchor = this.lyricsPlaybackAnchor;
        // A newly selected song can load from cache before its audio source is
        // ready. Do not feed it the previous song's currentTime in that gap.
        if (anchor?.pending && track && anchor.key === this.getLyricsTrackId(track)) return anchor.seconds;
        return Math.max(0, Number(audio.currentTime) || 0);
    }

    getLyricNeighbors() {
        if (!queue[currentTrackIndex] || typeof PlayerController === 'undefined' || typeof repeatMode === 'undefined') return [];
        const next = queue[PlayerController.getNextIndex(true)];
        let previous;
        if (typeof isShuffle !== 'undefined' && isShuffle) {
            for (let i = shuffleBack.length - 1; i >= 0; i--) {
                previous = queue.find(track => track.uid === shuffleBack[i]);
                if (previous) break;
            }
        } else previous = queue[(currentTrackIndex - 1 + queue.length) % queue.length];
        const currentKey = this.getLyricsTrackId(queue[currentTrackIndex]);
        const seen = new Set([currentKey]);
        return [next, previous].filter(track => {
            if (!track) return false;
            const key = this.getLyricsTrackId(track);
            if (seen.has(key)) return false;
            seen.add(key); return true;
        });
    }
    updateLyricPreloads() {
        const jobs = this.lyricPreloads ||= new Map();
        const current = queue[currentTrackIndex];
        const neighbors = this.getLyricNeighbors();
        this.lyricPreloadWindow = new Set([current, ...neighbors].filter(Boolean).map(track => this.getLyricsTrackId(track)));
        for (const [key, job] of jobs) {
            if (this.lyricPreloadWindow.has(key)) continue;
            job.controller.abort(); clearTimeout(job.timer); job.resolve(null); jobs.delete(key);
        }
        // Keep only current/previous/next in RAM. Older saves remain in IndexedDB.
        for (const key of this.cache.keys()) if (!this.lyricPreloadWindow.has(key)) this.cache.delete(key);
        for (const track of neighbors) {
            const key = this.getLyricsTrackId(track);
            if (jobs.has(key) || this.cache.has(key)) continue;
            const job = { key, track: { ...track }, controller: new AbortController(), started: false };
            job.promise = new Promise(resolve => { job.resolve = resolve; });
            jobs.set(key, job);
            // Debounce rapid skips; stale jobs are cancelled before hitting providers.
            job.timer = setTimeout(() => this.startLyricPreload(job), 250);
            job.timer.unref?.();
        }
    }
    waitForLyricPreload(promise, signal) {
        return new Promise((resolve, reject) => {
            const abort = () => reject(Object.assign(new Error('Lyric preload cancelled'), { name: 'AbortError' }));
            if (signal.aborted) { abort(); return; }
            signal.addEventListener('abort', abort, { once: true });
            Promise.resolve(promise).then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
        });
    }
    startLyricPreload(job) {
        if (job.started || job.controller.signal.aborted) return job.promise;
        job.started = true; clearTimeout(job.timer);
        const signal = job.controller.signal;
        const allowed = () => !signal.aborted && this.lyricPreloadWindow?.has(job.key);
        const timeout = setTimeout(() => job.controller.abort(), 45000);
        void (async () => {
            try {
                let data = this.cache.get(job.key);
                job.origin = data ? 'memory cache' : 'IndexedDB';
                if (!data) data = await this.waitForLyricPreload(this.getLyricsFromDB(job.track).catch(() => null), signal);
                if (!allowed()) return;
                if (!data) {
                    job.origin = 'am-lyrics';
                    console.log(`[Lyrics] No saved lyrics available; preloading with am-lyrics: ${job.track.title} — ${job.track.artist || 'Unknown artist'}`);
                    data = await this.waitForLyricPreload(this.lookupPreloadedLyrics(job.track, signal), signal);
                }
                if (!allowed() || !data) return;
                await this.rememberLyrics(job.track, data);
                if (allowed()) {
                    console.log(`[Lyrics] Preloaded from ${job.origin}: ${job.track.title} — ${job.track.artist || 'Unknown artist'}`);
                    job.data = data;
                }
            } catch (error) {
                if (error.name !== 'AbortError') console.warn('[Lyrics] Preload failed:', job.track.title, error);
            } finally {
                clearTimeout(timeout); job.resolve(allowed() ? job.data || null : null);
            }
        })();
        return job.promise;
    }
    async lookupPreloadedLyrics(track, signal) {
        await this.waitForLyricPreload(loadAmLyrics(), signal);
        signal.throwIfAborted();
        // Never attach this element to the page: fetch data only, without
        // touching the current renderer, lyric state, or audio position.
        const el = document.createElement('am-lyrics');
        el.noAutoAlternates = true;
        const stop = () => el.fetchAbortController?.abort();
        signal.addEventListener('abort', stop);
        try {
            for (const candidate of this.amCandidates(track)) {
                signal.throwIfAborted();
                el.songTitle = candidate.title; el.songArtist = candidate.artist;
                el.songAlbum = track.album || '';
                el.songDurationMs = Number(track.duration) > 0 ? Math.round(Number(track.duration) * 1000) : undefined;
                el.query = candidate.artist ? `${candidate.title} - ${candidate.artist}` : candidate.title;
                await this.waitForLyricPreload(el.fetchLyrics(), signal);
                signal.throwIfAborted();
                if (!el.lyrics?.length) continue;
                const lines = this.amLinesToParsed(el.lyrics);
                if (!lines.length) continue;
                const unsynced = el.lyrics.every(line => line.timestamp === 0 && line.endtime === 0);
                return { lyrics: lines, parsedLines: lines, source: unsynced ? 'saved-amlyrics-text' : 'saved-amlyrics',
                    amData: { version: 1, lines: JSON.parse(JSON.stringify(el.lyrics)), ...Utils.amLyricsCredits(el) } };
            }
            if (!this.apiKey) return null;
            // API fallbacks use an isolated worker; their parsing/error state
            // must not overwrite the currently playing song.
            const worker = Object.assign(Object.create(Object.getPrototypeOf(this)), { apiKey: this.apiKey, lyricsAbort: { signal }, parsedLines: [], songDuration: Number(track.duration) || 0 });
            for (const [method, source] of [['tryMusix', 'musix'], ['trySpotify', 'spotify'], ['tryGenius', 'genius']]) {
                signal.throwIfAborted();
                const lyrics = await this.waitForLyricPreload(worker[method](track, signal), signal);
                signal.throwIfAborted();
                if (!lyrics) continue;
                if (source === 'genius') worker.parseGeniusLyrics(lyrics);
                const parsedLines = source === 'genius' ? worker.parsedLines : lyrics.slice().sort((a, b) => a.startMs - b.startMs);
                const data = { lyrics, parsedLines, source };
                data.amData = worker.toAmDisplayData(data);
                return data;
            }
            return null;
        } finally {
            signal.removeEventListener('abort', stop); stop(); el.remove();
        }
    }

    cancelLyricsFetch() {
        this.trackLoadGeneration = (this.trackLoadGeneration || 0) + 1;
        this.fetchGeneration = (this.fetchGeneration || 0) + 1;
        this.lyricsAbort?.abort();
        this.exitAm();
        this.isFetching = false; this.isLoading = false; this.pendingTrackChange = false;
    }
    hasSyncedLyrics() {
        if (this.currentSource === 'imported-ttml') return !!this.parsedLines?.some(line => !line.unsynced);
        if (this.currentSource === 'amlyrics' && this.amEl?.cachedIsUnsynced) return false;
        return ['amlyrics', 'saved-amlyrics', 'spotify', 'musix', 'imported-lrc'].includes(this.currentSource);
    }
    rememberLyrics(track, data) {
        this.cache.set(this.getLyricsTrackId(track), data);
        if (this.cache.size > 100) this.cache.delete(this.cache.keys().next().value);
        return this.saveLyricsToDB(track, data.lyrics, data.source, data.parsedLines, data.amData)
            .catch(error => console.warn('Lyrics could not be saved offline', error));
    }
    loadCachedLyrics(data, origin) {
        this.currentLyrics = data.lyrics; this.currentSource = data.source;
        this.parsedLines = data.parsedLines || [];
        this.currentLineIndex = -1;
        const track = queue[currentTrackIndex];
        if (track) this.loadAmOffset(track);
        if (origin) console.log(`[Lyrics] Using ${origin} lyrics: ${track?.title || 'Unknown song'} — ${track?.artist || 'Unknown artist'}`);
    }

    toAmDisplayData(data) {
        const number = value => value !== null && value !== '' && value !== undefined && Number.isFinite(Number(value)) ? Number(value) : null;
        const untimed = ['genius', 'imported-text', 'saved-amlyrics-text'].includes(data.source);
        const snapshot = data.amData;
        const candidate = snapshot?.version === 1 && Array.isArray(snapshot.lines) ? snapshot.lines :
            Array.isArray(data.lyrics) ? data.lyrics : null;
        const raw = candidate?.some(line => Array.isArray(line?.text)) ? candidate : null;
        const wordsOf = line => Array.isArray(line?.text) ? line.text.filter(word => typeof word?.text === 'string') :
            typeof line?.text === 'string' ? [{ text: line.text }] : [];
        const nextTimes = values => {
            const times = [...new Set(values.filter(Number.isFinite))].sort((a, b) => a - b);
            return new Map(times.map((time, index) => [time, times[index + 1]]));
        };
        let lines, unsynced;
        if (raw?.length) {
            const copy = JSON.parse(JSON.stringify(raw)).filter(line => line && typeof line === 'object');
            unsynced = untimed || snapshot?.unsynced === true || copy.every(line =>
                !Number(line.timestamp) && !Number(line.endtime) && wordsOf(line).every(word => !Number(word.timestamp) && !Number(word.endtime)));
            const starts = copy.map(line => number(line.timestamp) ?? Math.min(...wordsOf(line).map(word => number(word.timestamp) ?? Infinity)));
            const next = nextTimes(starts);
            lines = copy.map((line, index) => {
                const timestamp = unsynced ? 0 : Math.max(0, Number.isFinite(starts[index]) ? starts[index] : 0);
                const words = wordsOf(line);
                const wordEnd = Math.max(timestamp, ...words.map(word => number(word.endtime) ?? timestamp));
                const endtime = unsynced ? 0 : Math.max(timestamp + 1,
                    Number(line.endtime) > timestamp ? Number(line.endtime) : wordEnd > timestamp ? wordEnd : next.get(timestamp) ?? timestamp + 3000);
                const hasWordTiming = words.every(word => number(word.timestamp) !== null && number(word.endtime) !== null);
                return { ...line, timestamp, endtime, text: words.map(word => ({ ...word,
                    timestamp: unsynced ? 0 : number(word.timestamp) ?? timestamp,
                    endtime: unsynced ? 0 : number(word.endtime) ?? endtime,
                    ...(!hasWordTiming ? { lineSynced: true } : {})
                })) };
            }).sort((a, b) => a.timestamp - b.timestamp);
        } else {
            const saved = data.parsedLines?.length ? data.parsedLines : candidate ||
                (typeof data.lyrics === 'string' ? data.lyrics.split(/\r?\n/).map(text => ({ text })) : []);
            const rows = saved.filter(line => typeof line?.text === 'string' && line.text.trim());
            unsynced = untimed || snapshot?.unsynced === true || !rows.length ||
                rows.every(line => number(line.timestamp) === 0 && number(line.endtime) === 0) ||
                rows.some(line => line.unsynced || number(line.startMs ?? line.timestamp) === null);
            const ordered = unsynced ? rows : rows.slice().sort((a, b) => Number(a.startMs ?? a.timestamp) - Number(b.startMs ?? b.timestamp));
            const next = nextTimes(ordered.map(line => Number(line.startMs ?? line.timestamp)));
            lines = ordered.map(line => {
                const timestamp = unsynced ? 0 : Math.max(0, Number(line.startMs ?? line.timestamp));
                const duration = number(line.durMs);
                const songEnd = Number(data.duration || this.songDuration) * 1000;
                const endtime = unsynced ? 0 : Math.max(timestamp + 1, duration > 0 ? timestamp + duration :
                    number(line.endMs ?? line.endtime) ?? (next.get(timestamp) ?? (songEnd > timestamp ? songEnd : timestamp + 3000)));
                return { timestamp, endtime, isWordSynced: false,
                    text: [{ text: line.text, timestamp, endtime, lineSynced: true }] };
            });
        }
        return { version: 1, lines, unsynced, source: snapshot?.source || ({ spotify: 'Spotify', musix: 'Musix', genius: 'Genius', 'imported-lrc': 'Local LRC', 'imported-text': 'Local text' })[data.source] || 'Saved',
            songwriters: snapshot?.songwriters || '',
            ...(Array.isArray(snapshot?.contributors) ? { contributors: snapshot.contributors } : {}),
            ...(snapshot?.hybrid?.version === 2 && Array.isArray(snapshot.hybrid.lines) ? { hybrid: snapshot.hybrid } : {}) };
    }

    async renderCachedLyrics(data, track, generation = this.trackLoadGeneration) {
        const stale = () => generation !== this.trackLoadGeneration || !this.isCurrentLyricsTrack(track);
        if (stale()) return;
        try {
            const snapshot = this.toAmDisplayData(data);
            if (!snapshot.lines.length) { this.renderLyrics(); return; }
            // Upgrade old line/text saves locally; no provider search is needed.
            const upgraded = { ...data, amData: snapshot, parsedLines: this.amLinesToParsed(snapshot.lines) };
            if (JSON.stringify(data.amData) !== JSON.stringify(snapshot)) await this.rememberLyrics(track, upgraded);
            if (stale()) return;
            this.loadCachedLyrics(upgraded);
            const el = await this.ensureAm();
            if (stale()) return;
            el.__amSaved = true;
            el.fetchAbortController?.abort();
            el.noAutoAlternates = true;
            el.isLoading = false;
            el.currentTime = Math.max(0, Math.round(this.getLyricsPlaybackSeconds() * 1000 - (snapshot.unsynced ? 0 : this.amOffsetMs || 0)));
            el.lyrics = JSON.parse(JSON.stringify(snapshot.lines));
            el.lyricsSource = snapshot.source || 'Saved';
            el.songwriters = snapshot.songwriters || '';
            el.availableSources = [{ lines: el.lyrics, source: el.lyricsSource, songwriters: el.songwriters, contributors: snapshot.contributors }];
            el.currentSourceIndex = 0;
            // Saved lyrics display immediately. Look up alternatives only if needed.
            el.hasFetchedAllProviders = ['imported-lrc', 'imported-text', 'imported-ttml'].includes(data.source);
            el.cachedIsUnsynced = snapshot.unsynced;
            this.currentSource = 'amlyrics';
            this.amActive = true;
            this.amTrackKey = this.getLyricsTrackId(track);
            this.updateMiniAmCredit(el);
            this._lastAmT = null;
            this.amWordTimingStates = new WeakMap();
            this.placeAm();
            await el.onLyricsLoaded();
            await el.updateComplete;
            if (stale()) return;
            this.hideAmChrome();
            this.applyAmbient(track);
            this.handleTimeUpdate();
            this.updateFetchButtonVisibility();
            // Display saved lyrics first; apply ranking and optional hybrid afterwards.
            if (!el.hasFetchedAllProviders && (this.preferredAmSource(track) || this.hybridLyricsEnabled())) {
                try {
                    const changed = this.preferredAmSource(track) ? await this.restorePreferredAmSource(el, track) : false;
                    if (stale() || this.amEl !== el) return;
                    const hybrid = await this.maybeApplyHybridLyrics(el, track, changed ? null : snapshot.hybrid);
                    if (!stale() && (changed || hybrid) && this.amEl === el) {
                        const amData = this.captureAmData(el);
                        const parsedLines = this.amLinesToParsed(amData.lines);
                        await this.rememberLyrics(track, { lyrics: parsedLines, parsedLines,
                            source: el.cachedIsUnsynced ? 'saved-amlyrics-text' : 'saved-amlyrics', amData });
                    }
                } catch (error) { console.warn('Could not apply lyric source preferences', error); }
            }
        } catch (error) {
            if (stale()) return;
            console.warn('Saved lyric renderer unavailable; using saved lines', error);
            this.exitAm(); this.loadCachedLyrics(this.cache.get(this.getLyricsTrackId(track)) || data); this.renderLyrics();
        }
    }

    async saveLyricsToDB(track, lyrics, source, parsedLines, amData) {
        if (!this.db && this.dbReady) await this.dbReady;
        if (!this.db) return;
        const id = this.getLyricsTrackId(track);
        const data = { id, trackId: track.uid || id, title: track.title, artist: track.artist, lyrics, source, parsedLines, amData, duration: Number(track.duration) || (this.isCurrentLyricsTrack(track) && Number.isFinite(audio.duration) ? audio.duration : 0), dateAdded: new Date().toISOString() };
        await new Promise((resolve, reject) => {
            const tx = this.db.transaction(['lyrics'], 'readwrite');
            const req = tx.objectStore('lyrics').put(data);
            tx.oncomplete = () => resolve();
            tx.onabort = tx.onerror = () => reject(tx.error || new Error('Lyrics cache write failed'));
        });
        this.pruneLyricsDB();
    }
    // Keeps the cached-lyrics store from growing without bound by dropping the
    // oldest entries once the count passes MAX_CACHED_LYRICS.
    async pruneLyricsDB(MAX_CACHED_LYRICS = 300) {
        if (!this.db) return;
        try {
            const store = this.db.transaction(['lyrics'], 'readonly').objectStore('lyrics');
            const count = await new Promise((resolve, reject) => {
                const req = store.count();
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
            if (count <= MAX_CACHED_LYRICS) return;
            const excess = count - MAX_CACHED_LYRICS;
            const idsToDelete = await new Promise((resolve, reject) => {
                const ids = [];
                const cursorReq = this.db.transaction(['lyrics'], 'readonly')
                    .objectStore('lyrics').index('dateAdded').openCursor();
                cursorReq.onsuccess = (e) => {
                    const cursor = e.target.result;
                    if (cursor && ids.length < excess) { ids.push(cursor.primaryKey); cursor.continue(); }
                    else resolve(ids);
                };
                cursorReq.onerror = () => reject(cursorReq.error);
            });
            const delTx = this.db.transaction(['lyrics'], 'readwrite');
            idsToDelete.forEach(id => delTx.objectStore('lyrics').delete(id));
            console.log(`🧹 Pruned ${idsToDelete.length} old cached lyrics entries`);
        } catch (e) { console.error('Lyrics DB prune failed:', e); }
    }

    async getLyricsFromDB(track) {
      if (!this.db) return null;
      const oldId = `${track.title}-${track.artist}`.replace(/[^\w\s&-]/g, '').trim();
      const cleanTitle = String(track.title || '')
          .replace(/\s*\((?:feat\.?|ft\.?)\s+[^)]*\)/gi, '')
          .trim();
      const newId = `${cleanTitle}-${track.artist}`.replace(/[^\w\s&-]/g, '').trim();
      const keys = [...new Set([this.getLyricsTrackId(track), oldId, newId])];
      for (const key of keys) {
          const data = await new Promise((resolve, reject) => {
              const req = this.db.transaction(['lyrics'], 'readonly').objectStore('lyrics').get(key);
              req.onsuccess = () => resolve(req.result || null);
              req.onerror = () => reject(req.error);
          });
          if (data) return data;
      }
      return null;
    }

    async clearLyricsDB() {
        if (!this.db) return;
        return new Promise((resolve, reject) => {
            const req = this.db.transaction(['lyrics'], 'readwrite').objectStore('lyrics').clear();
            req.onsuccess = () => { console.log('🗑️ Lyrics DB cleared'); window.clearLyricsFetchCache?.(); toast('Saved lyrics cleared'); resolve(); };
            req.onerror = () => reject(req.error);
        });
    }
    // wipes every lyrics cache (memory, saved lyrics db, am-lyrics fetch cache) and re-looks-up the
    // current track from scratch, so am-lyrics gets a fresh shot at songs that were saved by the old sources
    async refreshAllLyrics() {
        try {
            this.cancelLyricsFetch();
            this.cache.clear();
            if (this.db) {
                await new Promise(resolve => {
                    const req = this.db.transaction(['lyrics'], 'readwrite').objectStore('lyrics').clear();
                    req.onsuccess = () => resolve();
                    req.onerror = () => resolve();
                });
            }
            try { await window.clearLyricsFetchCache?.(); } catch (e) {}
            toast('All lyrics cleared, rechecking with am-lyrics...');
            const track = queue?.[currentTrackIndex];
            if (this.isOpen && track) {
                this.cancelLyricsFetch();
                this.currentLyrics = null; this.parsedLines = []; this.currentLineIndex = -1; this.currentSource = null;
                this.updateFetchButtonVisibility();
                await this.fetchLyrics(track);
            }
        } catch (e) {
            console.error('Lyrics refresh failed:', e);
            toast('Lyrics refresh failed');
        }
    }
    init() {
        let observedTrack = null;
        const observer = new MutationObserver(() => {
            const track = queue[currentTrackIndex];
            const key = track ? this.getLyricsTrackId(track) : null;
            if (key === observedTrack) return;
            observedTrack = key;
            this.onTrackChange().catch(error => console.warn('Lyrics track change failed', error));
        });
        ['playerTitle', 'playerArtist'].forEach(id => {
            const node = document.getElementById(id);
            if (node) observer.observe(node, { childList: true, characterData: true, subtree: true });
        });
        document.addEventListener('wheel', event => {
            const host = event.target.closest?.('#lyricsContent, #fullLyricsContent, #playerEmbedLyricsContent');
            if (host && !host.hasAttribute('data-dev-big-lyrics')) host.dataset.followAfter = String(Date.now() + 6500);
        }, { passive: true });
        document.addEventListener('touchmove', event => {
            const host = event.target.closest?.('#lyricsContent, #fullLyricsContent, #playerEmbedLyricsContent');
            if (host && !host.hasAttribute('data-dev-big-lyrics')) host.dataset.followAfter = String(Date.now() + 6500);
        }, { passive: true });
        this.startLyricsSync();
        // keep the single <am-lyrics> in whichever lyrics view is actually visible
        setInterval(() => {
            if (document.hidden) return;
            if (this.isOpen) this.updateLyricPreloads();
            if (this.amActive && this.isOpen) {
                this.placeAm();
                this.updateAmJump();
                if (this.amEl?.parentElement?.id === 'fullLyricsContent') FullLyricsPlayer.syncEndingInfo();
            }
            if (!FullLyricsPlayer.isOpen()) FullLyricsPlayer.updatePastLyrics();
        }, 400);
        // the sync loop idles while paused, so seeks (and the first frame after one) need their own nudge
        [audio, audio2].forEach(player => {
            player.addEventListener('seeked', () => { if (player === audio) this.handleTimeUpdate(); });
            player.addEventListener('play', () => { if (player === audio) this.handleTimeUpdate(); });
            player.addEventListener('pause', () => { if (player === audio) this.handleTimeUpdate(); });
            player.addEventListener('ratechange', () => { if (player === audio) this.handleTimeUpdate(); });
            player.addEventListener('loadedmetadata', () => {
                if (player === audio) this.songDuration = Number.isFinite(audio.duration) ? audio.duration : 0;
            });
            player.dataset.lyricsListenersBound = '1';
        });
    }
    async toggle() {
        const panel = document.getElementById('lyricsPanel');
        const btn = document.getElementById('lyricsToggleBtn');
        const app = document.getElementById('app');
        if (!panel || !btn) { console.error('Lyrics panel or button not found'); return; }
        this.isOpen = !this.isOpen;
        if (this.isOpen) {
            panel.classList.add('open'); btn.classList.add('active');
            document.body.classList.add('lyrics-open'); if (app) app.classList.add('lyrics-open');
            const track = queue[currentTrackIndex];
            if (track) {
                const cacheKey = this.getLyricsTrackId(track);
                if (this.amActive && this.amEl && this.amTrackKey === cacheKey) { this.placeAm(); return; }
                if (this.cache.has(cacheKey)) {
                    this.exitAm();
                    const loadGeneration = this.trackLoadGeneration = (this.trackLoadGeneration || 0) + 1;
                    const cached = this.cache.get(cacheKey);
                    this.loadCachedLyrics(cached, 'memory cache');
                    await this.renderCachedLyrics(cached, track, loadGeneration);
                    this.updateFetchButtonVisibility(); toast('Lyrics loaded from cache');
                } else {
                    const loadGeneration = this.trackLoadGeneration = (this.trackLoadGeneration || 0) + 1;
                    const dbData = await this.getLyricsFromDB(track).catch(() => null);
                    if (loadGeneration !== this.trackLoadGeneration || !this.isCurrentLyricsTrack(track)) return;
                    if (dbData) {
                        this.loadCachedLyrics(dbData, 'IndexedDB');
                        this.cache.set(cacheKey, dbData);
                        await this.renderCachedLyrics(dbData, track, loadGeneration);
                        this.updateFetchButtonVisibility(); toast('Lyrics loaded from storage');
                    } else { await this.fetchLyrics(track); }
                }
            } else { this.showEmpty(); }
        } else {
            panel.classList.remove('open'); btn.classList.remove('active');
            document.body.classList.remove('lyrics-open'); if (app) app.classList.remove('lyrics-open');
        }
    }
    async onTrackChange() {
        this.updateLyricPreloads();
        if (this.isFetching) {
            const t = queue[currentTrackIndex];
            if (t && this.getLyricsTrackId(t) === this.fetchingKey) return;
            this.cancelLyricsFetch();
        }
        const loadGeneration = this.trackLoadGeneration = (this.trackLoadGeneration || 0) + 1;
        const track = queue[currentTrackIndex];
        if (!track) { this.exitAm(); this.currentLyrics = null; this.parsedLines = []; this.currentSource = null; this.currentLineIndex = -1; this.showEmpty(); return; }
        if (this.amActive && this.amEl && this.amTrackKey === this.getLyricsTrackId(track)) { this.placeAm(); return; }
        this.exitAm();
        this.songDuration = Number(track.duration) || (Number.isFinite(audio.duration) ? audio.duration : 0);
        this.loadAmOffset(track);
        this.currentLyrics = null; this.parsedLines = []; this.currentLineIndex = -1; this.currentSource = null;
        this.updateFetchButtonVisibility();
        const cacheKey = this.getLyricsTrackId(track);
        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            this.loadCachedLyrics(cached, 'memory cache');
            this.updateFetchButtonVisibility();
            if (this.isOpen) {
                await this.renderCachedLyrics(cached, track, loadGeneration);
            }
            return;
        }
        const dbData = await this.getLyricsFromDB(track).catch(() => null);
        if (loadGeneration !== this.trackLoadGeneration || !this.isCurrentLyricsTrack(track)) return;
        if (dbData) {
            this.loadCachedLyrics(dbData, 'IndexedDB');
            this.cache.set(cacheKey, dbData); this.updateFetchButtonVisibility();
            if (this.isOpen) {
                await this.renderCachedLyrics(dbData, track, loadGeneration);
            }
            return;
        }
        if (this.isOpen) {
            this.fetchLyrics(track);
        }
    }
    async fetchLyrics(track, force = false) {
        if (this.isFetching) return;
        // A refresh supersedes pending reads of the saved lyrics for this song.
        this.trackLoadGeneration = (this.trackLoadGeneration || 0) + 1;
        const generation = this.fetchGeneration = (this.fetchGeneration || 0) + 1;
        const isFresh = () => generation === this.fetchGeneration && this.isCurrentLyricsTrack(track);
        if (force) window.__freshLyricsRequests = (window.__freshLyricsRequests || 0) + 1;
        this.isFetching = true;
        this.fetchingKey = this.getLyricsTrackId(track);
        this.lyricsAbort = new AbortController();
        try {
            const preload = this.lyricPreloads?.get(this.fetchingKey);
            if (force && preload) {
                preload.controller.abort(); clearTimeout(preload.timer); preload.resolve(null);
                this.lyricPreloads.delete(this.fetchingKey);
            }
            if (!force && preload) {
                this.showLoading('Loading preloaded lyrics...');
                const data = await this.startLyricPreload(preload);
                if (!isFresh()) return;
                if (data) {
                    this.exitAm(); this.loadCachedLyrics(data, preload.origin === 'IndexedDB' ? 'preloaded IndexedDB' : 'preloaded');
                    await this.renderCachedLyrics(data, track);
                    return;
                }
            }
            if (!force) {
                let saved = this.cache.get(this.fetchingKey);
                const origin = saved ? 'memory cache' : 'IndexedDB';
                if (!saved) saved = await this.getLyricsFromDB(track).catch(() => null);
                if (!isFresh()) return;
                if (saved) {
                    this.cache.set(this.fetchingKey, saved);
                    this.exitAm();
                    this.loadCachedLyrics(saved, origin);
                    await this.renderCachedLyrics(saved, track);
                    return;
                }
            }
            this.isLoading = true;
            this.exitAm();
            this.currentLyrics = null; this.parsedLines = []; this.currentLineIndex = -1; this.currentSource = null;
            // 1) am-lyrics first (no API key needed)
            console.log(`[Lyrics] ${force ? 'Manual refresh requested' : 'No saved lyrics available'}; fetching with am-lyrics: ${track.title || 'Unknown song'} — ${track.artist || 'Unknown artist'}`);
            this.showLoading('Loading lyrics...');
            let amLines = await this.tryAm(track, generation);
            if (!isFresh()) return;
            if (amLines === null) { this.isLoading = false; return; } // superseded by a newer track
            if (amLines) {
                console.log('✅ Using am-lyrics');
                this.currentSource = 'amlyrics';
                this.amTrackKey = this.fetchingKey;
                const el = this.amEl;
                this.updateMiniAmCredit(el);
                if (el && this.preferredAmSource(track)) {
                    try { await this.restorePreferredAmSource(el, track); }
                    catch (error) { console.warn('Could not restore preferred lyric source', error); }
                    if (!isFresh()) return;
                    amLines = el.lyrics;
                }
                if (el && this.hybridLyricsEnabled()) {
                    try { await this.maybeApplyHybridLyrics(el, track); }
                    catch (error) { console.warn('Could not merge backing vocals', error); }
                    if (!isFresh()) return;
                    amLines = el.lyrics;
                }
                this.parsedLines = this.amLinesToParsed(amLines);
                this.currentLyrics = this.parsedLines;
                const amData = this.captureAmData(el);
                const originalParsed = this.amLinesToParsed(amData.lines);
                const saved = { lyrics: originalParsed, parsedLines: originalParsed, source: el?.cachedIsUnsynced ? 'saved-amlyrics-text' : 'saved-amlyrics', amData };
                await this.rememberLyrics(track, saved);
                if (!isFresh()) return;
                this.isLoading = false;
                this.updateFetchButtonVisibility();
                return;
            }
            const saved = this.cache.get(this.getLyricsTrackId(track));
            if (!force && ['saved-amlyrics', 'saved-amlyrics-text'].includes(saved?.source)) {
                this.exitAm(); this.loadCachedLyrics(saved); await this.renderCachedLyrics(saved, track);
                return;
            }
            // 2) fallback: RapidAPI chain
            console.log('⚠️ am-lyrics found nothing, falling back to API', this.amErr || '');
            this.exitAm();
            if (!this.apiKey) { this.isLoading = false; this.showError('No lyrics found', 'am-lyrics had nothing for this one. Add a RapidAPI key in settings to enable the Spotify / Musix / Genius fallback'); return; }
            this.showLoading('am-lyrics found nothing, searching Musix...');
            try {
                const musixResult = await this.tryMusix(track);
                if (!isFresh()) return;
                if (musixResult) { console.log('✅ Using Musix lyrics'); this.currentSource = 'musix'; this.currentLyrics = musixResult; this.parsedLines = musixResult; await this.cacheAndRender(musixResult, 'musix', track); return; }
                this.showLoading('Musix not found, trying Spotify...');
                const spotifyResult = await this.trySpotify(track);
                if (!isFresh()) return;
                if (spotifyResult) { console.log('✅ Using Spotify synced lyrics'); this.currentSource = 'spotify'; await this.cacheAndRender(spotifyResult, 'spotify', track); return; }
                this.showLoading('Musix not found, trying Genius...');
                const geniusResult = await this.tryGenius(track);
                if (!isFresh()) return;
                if (geniusResult) { console.log('✅ Using Genius lyrics'); this.currentSource = 'genius'; this.currentLyrics = geniusResult; this.parseGeniusLyrics(geniusResult); await this.cacheAndRender(geniusResult, 'genius', track); return; }
                this.showNotFound('No lyrics found on Spotify, Genius, or Musix');
            } catch (error) {
                if (!isFresh()) return;
                console.error('❌ Lyrics error:', error);
                if (error.message.includes('401') || error.message.includes('403')) this.showError('Invalid API Key', 'Please check your RapidAPI key');
                else if (error.message.includes('429')) this.showError('Rate Limited', 'Too many requests. Please wait');
                else this.showError('Failed to load lyrics', error.message);
            } finally { if (generation === this.fetchGeneration) this.isLoading = false; }
        } catch (error) {
            if (isFresh() && error.name !== 'AbortError') this.showError('Could not load lyrics', error.message);
        } finally {
            if (force) window.__freshLyricsRequests = Math.max(0, (window.__freshLyricsRequests || 1) - 1);
            if (generation !== this.fetchGeneration) return;
            this.isLoading = false;
            this.isFetching = false;
            this.updateFetchButtonVisibility();
            if (this.pendingTrackChange) { this.pendingTrackChange = false; setTimeout(() => this.onTrackChange(), 0); }
        }
    }
    async trySpotify(track, signal = this.lyricsAbort?.signal) {
        try {
            this.spotifyErr = null;
            const q = `${track.title.replace(/\(.*?\)/g, '')} ${track.artist.split(', ')[0]}`;
            const searchData = await this.makeApiRequest(`https://spotify-scraper.p.rapidapi.com/v1/search?term=${encodeURIComponent(q)}&type=track`, 'spotify-scraper.p.rapidapi.com', signal);
            if (!searchData?.tracks?.items?.length) return null;
            const bestMatch = this.findBestSpotifyMatch(searchData.tracks.items, track);
            if (!bestMatch) return null;
            const lyricsData = await this.makeApiRequest(`https://spotify-scraper.p.rapidapi.com/v1/track/lyrics?trackId=${bestMatch.id}&format=json`, 'spotify-scraper.p.rapidapi.com', signal);
            if (!Array.isArray(lyricsData) || !lyricsData.length) return null;
            const valid = lyricsData.filter(l => l && typeof l.text === 'string' && typeof l.startMs === 'number');
            return valid.length > 0 ? valid : null;
        } catch (error) { console.log('❌ Spotify error:', error.message); this.spotifyErr = error.message; return null; }
    }
    async tryMusix(track, signal = this.lyricsAbort?.signal) {
        try {
            this.musixErr = null;
            const t = track.title.replace(/\(.*?\)/g, '').trim();
            const a = track.artist.split(', ')[0].trim();
            const lyrics = await this.makeApiRequest(
                `https://spotify-web-api3.p.rapidapi.com/v1/social/spotify/musixmatchsearchlyrics?terms=${encodeURIComponent(t)}&artist=${encodeURIComponent(a)}`,
                'spotify-web-api3.p.rapidapi.com', signal
            );
            const lyricsData = lyrics?.data;
            if (!Array.isArray(lyricsData) || !lyricsData.length) return null;
            const valid = lyricsData
                .map(line => {
                    if (typeof line !== 'string') return null;
                    const match = line.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/);
                    if (!match) return null;
                    const minutes = Number(match[1]);
                    const seconds = Number(match[2]);
                    return {
                        text: match[3].trim(),
                        startMs: Math.round((minutes * 60 + seconds) * 1000)
                    };
                })
                .filter(l => l && l.text);
            return valid.length > 0 ? valid : null;
        } catch (error) {
            console.log('❌ Musix error:', error.message);
            this.musixErr = error.message;
            return null;
        }
    }
    async tryGenius(track, signal = this.lyricsAbort?.signal) {
        try {
            this.geniusErr = null;
            const title = track.title
                .replace(/\(.*?\)/g, '')
                .replace(/\[.*?\]/g, '')
                .trim();
            const artist = track.artist
                .split(',')[0]
                .trim();
            const q = `${title} ${artist}`;
            console.log(`Searching Genius for: ${q}`);
            const searchData = await this.makeApiRequest(
                `https://genius-song-lyrics1.p.rapidapi.com/search/?q=${encodeURIComponent(q)}&per_page=10&page=1`,
                'genius-song-lyrics1.p.rapidapi.com', signal
            );
            if (!searchData || !Array.isArray(searchData.hits)) {
                console.log('Genius search returned no hits:', searchData);
                return null;
            }
            const bestMatch = this.findBestGeniusMatch(searchData.hits, track);
            if (!bestMatch?.result) {
                console.log('No suitable Genius match');
                return null;
            }
            const result = bestMatch.result;
            console.log('Genius match:', {
                id: result.id,
                title: result.title,
                artist: result.primary_artist?.name,
                url: result.url,
                path: result.path
            });
            let lyrics = null;
            try {
                const lyricsUrl =
                    `https://genius-song-lyrics1.p.rapidapi.com/song/lyrics/?id=${result.id}&text_format=plain`;
                const lyricsData = await this.makeApiRequest(
                    lyricsUrl,
                    'genius-song-lyrics1.p.rapidapi.com', signal
                );
                console.log('Genius lyrics response:', lyricsData);
                lyrics = this.extractGeniusLyrics(lyricsData);
            } catch (e) {
                console.log(
                    'Genius lyrics endpoint failed:',
                    e.message
                );
            }
            if (!lyrics) {
                const geniusUrl =
                    result.url ||
                    (result.path
                        ? `https://genius.com${result.path}`
                        : null);
                if (geniusUrl) {
                    console.log('Trying Genius page:', geniusUrl);
                    lyrics = await this.scrapeGeniusLyrics(geniusUrl);
                }
            }
            if (
                !lyrics ||
                typeof lyrics !== 'string' ||
                !lyrics.trim()
            ) {
                console.log('No lyrics found');
                return null;
            }
            return this.cleanLyrics(lyrics);
        } catch (error) {
            console.log('❌ Genius error:', error);
            this.geniusErr = error.message;
            return null;
        }
    }
    async makeApiRequest(url, host, signal = null) {
        const response = await fetch(url, {
            method: 'GET',
            signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(12000)]) : AbortSignal.timeout(12000),
            headers: {
                'x-rapidapi-key': this.apiKey,
                'x-rapidapi-host': host,
                'Accept': 'application/json'
            }
        });
        if (!response.ok) {
            let body = '';
            try {
                body = await response.text();
            } catch { }
            throw new Error(
                `HTTP ${response.status}: ${response.statusText}` +
                `${body ? ` - ${body}` : ''}`
            );
        }
        return await response.json();
    }
    findBestSpotifyMatch(items, track) {
        const tt = track.title.toLowerCase().trim();
        const ta = track.artist.toLowerCase().trim();
        const scored = items.map(item => {
            const title = (item.name || '')
                .toLowerCase()
                .trim();
            const artists =
                item.artists
                    ?.map(a => a.name.toLowerCase())
                    .join(' ') || '';
            let score = 0;
            if (title === tt) {
                score += 10;
            } else if (title.includes(tt)) {
                score += 5;
            } else if (tt.includes(title)) {
                score += 3;
            }
            if (artists.includes(ta)) {
                score += 5;
            }
            if (
                title.includes('remix') &&
                !tt.includes('remix')
            ) {
                score -= 3;
            }
            if (
                title.includes('live') &&
                !tt.includes('live')
            ) {
                score -= 2;
            }
            return {
                item,
                score
            };
        });
        scored.sort((a, b) => b.score - a.score);
        return scored[0]?.score >= 3
            ? scored[0].item
            : null;
    }
    findBestGeniusMatch(hits, track) {
        if (!Array.isArray(hits) || !hits.length) {
            return null;
        }
        const normalize = value => {
            return String(value || '')
                .toLowerCase()
                .replace(/\([^)]*\)/g, '')
                .replace(/\[[^\]]*\]/g, '')
                .replace(/[^\w\s]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        };
        const tt = normalize(track.title);
        const trackArtists = String(track.artist || '')
            .split(/[,;]+/)
            .map(a => normalize(a))
            .filter(Boolean);
        const scored = hits
            .filter(hit => hit?.result)
            .map(hit => {
                const result = hit.result;
                const title = normalize(result.title);
                const artist = normalize(
                    result.primary_artist?.name
                );
                let score = 0;
                if (title === tt) {
                    score += 15;
                } else if (
                    title.includes(tt) ||
                    tt.includes(title)
                ) {
                    score += 7;
                }
                if (trackArtists.includes(artist)) {
                    score += 15;
                } else if (
                    trackArtists.some(a =>
                        artist === a ||
                        artist.includes(a) ||
                        a.includes(artist)
                    )
                ) {
                    score += 8;
                }
                const originalTitle = normalize(track.title);
                if (
                    title.includes('remix') &&
                    !originalTitle.includes('remix')
                ) {
                    score -= 5;
                }
                if (
                    title.includes('live') &&
                    !originalTitle.includes('live')
                ) {
                    score -= 5;
                }
                if (
                    title.includes('instrumental') &&
                    !originalTitle.includes('instrumental')
                ) {
                    score -= 5;
                }
                return {
                    hit,
                    score
                };
            });
        scored.sort((a, b) => b.score - a.score);
        console.log(
            'Genius matches:',
            scored.map(x => ({
                title: x.hit.result.title,
                artist: x.hit.result.primary_artist?.name,
                score: x.score
            }))
        );
        return scored[0]?.score >= 10
            ? scored[0].hit
            : null;
    }
    extractGeniusLyrics(data) {
        if (!data) {
            return null;
        }
        if (typeof data === 'string') {
            return data.trim() || null;
        }
        if (Array.isArray(data)) {
            for (const item of data) {
                const result = this.extractGeniusLyrics(item);
                if (result) {
                    return result;
                }
            }
            return null;
        }
        if (typeof data !== 'object') {
            return null;
        }
        for (const key of [
            'plain',
            'text',
            'lyrics',
            'lyrics_text',
            'content'
        ]) {
            if (
                typeof data[key] === 'string' &&
                data[key].trim()
            ) {
                return data[key].trim();
            }
        }
        for (const [key, value] of Object.entries(data)) {
            if (
                key === 'html' &&
                typeof value === 'string'
            ) {
                return this.stripHtml(value).trim();
            }
            if (
                value &&
                typeof value === 'object'
            ) {
                const result =
                    this.extractGeniusLyrics(value);
                if (result) {
                    return result;
                }
            }
        }
        return null;
    }
    async scrapeGeniusLyrics(url) {
        const proxies = [
            `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
            `https://corsproxy.io/?${encodeURIComponent(url)}`
        ];
        for (const proxyUrl of proxies) {
            try {
                const ctrl = new AbortController();
                const tid = setTimeout(() => {
                    ctrl.abort();
                }, 10000);
                const response = await fetch(proxyUrl, {
                    signal: ctrl.signal
                });
                clearTimeout(tid);
                if (!response.ok) {
                    continue;
                }
                let html;
                if (proxyUrl.includes('allorigins')) {
                    const json = await response.json();
                    html = json.contents;
                } else {
                    html = await response.text();
                }
                if (!html) {
                    continue;
                }
                const doc =
                    new DOMParser().parseFromString(
                        html,
                        'text/html'
                    );
                const selectors = [
                    '[data-lyrics-container="true"]',
                    '[class^="Lyrics__Container"]',
                    '[class*="Lyrics__Container"]',
                    '.lyrics',
                    '.song_body-lyrics'
                ];
                for (const selector of selectors) {
                    const elements =
                        doc.querySelectorAll(selector);
                    if (!elements.length) {
                        continue;
                    }
                    const lyrics = Array.from(elements)
                        .map(el => {
                            const clone =
                                el.cloneNode(true);
                            clone
                                .querySelectorAll('br')
                                .forEach(br => {
                                    br.replaceWith('\n');
                                });
                            return clone.textContent || '';
                        })
                        .join('\n\n')
                        .replace(/\n{3,}/g, '\n\n')
                        .trim();
                    if (lyrics) {
                        return lyrics;
                    }
                }
            } catch (error) {
                console.log(
                    'Genius scrape proxy failed:',
                    error.message
                );
            }
        }
        return null;
    }
    stripHtml(html) {
        const processed = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>\s*<p[^>]*>/gi, '\n\n').replace(/<\/div>\s*<div[^>]*>/gi, '\n').replace(/<\/h[1-6]>/gi, '\n\n');
        const tmp = document.createElement('DIV'); tmp.innerHTML = processed; return tmp.textContent || '';
    }
    cleanLyrics(lyrics) {
        if (typeof lyrics !== 'string') return '';
        lyrics = lyrics.replace(/\[[^\]]*\]/g, '');
        return lyrics.replace(/^\d+\s+Contributors?.*$/gim, '').replace(/^Lyrics\s*$/gim, '').replace(/(\[.*?\])/g, '\n$1\n').replace(/\n{3,}/g, '\n\n').replace(/Embed\s*$/gi, '').trim();
    }
    parseGeniusLyrics(lyrics) {
        lyrics = lyrics.replace(/\[[^\]]*\]/g, '');
        const lines = lyrics.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (!lines.length) { this.parsedLines = []; return; }
        this.parsedLines = lines.map((text, index) => ({ text, index, unsynced: true }));
    }
    parseLocalLyrics(content) {
        const text = String(content || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
        const offset = Number(text.match(/^\[offset:([+-]?\d+)\]\s*$/im)?.[1] || 0);
        const timed = [];
        for (const row of text.split('\n')) {
            const stamps = [...row.matchAll(/\[(\d+):([0-5]?\d(?:\.\d{1,3})?)\]/g)];
            if (!stamps.length) continue;
            const words = row.replace(/\[\d+:[0-5]?\d(?:\.\d{1,3})?\]/g, '')
                .replace(/<\d+:[0-5]?\d(?:\.\d{1,3})?>/g, '').trim();
            // Empty timed rows mark an instrumental gap rather than extending the preceding verse.
            for (const stamp of stamps) timed.push({ text: words || '♪', startMs: Math.max(0, Math.round((Number(stamp[1]) * 60 + Number(stamp[2])) * 1000) - offset) });
        }
        if (timed.length > 5000) throw new Error('This file has too many lyric lines (maximum 5000).');
        if (timed.length) {
            timed.sort((a, b) => a.startMs - b.startMs);
            return { source: 'imported-lrc', lines: timed.map((line, index) => ({ ...line, index, durMs: Math.max(1, (timed[index + 1]?.startMs ?? line.startMs + 3000) - line.startMs) })) };
        }
        const lines = text.split('\n').map(row => row.trim()).filter(row => row && !/^\[(?:ar|ti|al|by|offset|length):.*\]$/i.test(row));
        if (!lines.length) throw new Error('The lyrics file is empty.');
        if (lines.length > 5000) throw new Error('This file has too many lyric lines (maximum 5000).');
        return { source: 'imported-text', lines: lines.map((text, index) => ({ text, index, unsynced: true })) };
    }
    chooseLyricsFile() {
        const track = queue[currentTrackIndex];
        if (!track) { toast('Play a song before importing its lyrics'); return; }
        const picker = document.createElement('input');
        picker.type = 'file';
        picker.accept = '.ttml,.xml,.lrc,.txt,application/ttml+xml';
        picker.onchange = () => {
            if (picker.files[0]) void this.importLyricsFile(picker.files[0], track);
        };
        picker.click();
    }

    async parseLocalTTML(content) {
        const xml = new DOMParser().parseFromString(content, 'application/xml');
        if (xml.documentElement.localName !== 'tt' || xml.getElementsByTagName('parsererror').length) {
            throw new Error('Choose a valid TTML lyrics file.');
        }
        const paragraphs = xml.getElementsByTagNameNS('*', 'p');
        if (paragraphs.length > 5000) throw new Error('This file has too many lyric lines (maximum 5000).');
        // The renderer reads TTML elements by tag name. Accept prefixed TTML too.
        const namespace = xml.documentElement.namespaceURI;
        for (const node of Array.from(xml.getElementsByTagNameNS(namespace, '*'))) {
            if (!node.prefix) continue;
            const element = xml.createElementNS(namespace, node.localName);
            for (const attr of node.attributes) element.setAttributeNS(attr.namespaceURI, attr.name, attr.value);
            if (node === xml.documentElement) element.setAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns', namespace);
            while (node.firstChild) element.appendChild(node.firstChild);
            node.replaceWith(element);
        }
        await loadAmLyrics();
        const renderer = customElements.get('am-lyrics');
        const parsed = renderer.parseTTML(new XMLSerializer().serializeToString(xml));
        const raw = parsed?.lines?.filter(line => line.text.some(word => word.text?.trim())) || [];
        if (!raw.length) throw new Error('No lyric lines found in this TTML file.');
        const unsynced = raw.every(line => !line.timestamp && !line.endtime);
        const amData = { version: 1, source: 'Local TTML', songwriters: parsed.songwriters || '', unsynced, lines: raw };
        const lines = this.amLinesToParsed(raw);
        if (unsynced) lines.forEach(line => { line.unsynced = true; });
        return { source: 'imported-ttml', lines, amData };
    }

    async importLyricsFile(file, track = queue[currentTrackIndex]) {
        if (!track) { toast('Play a song before importing its lyrics'); return; }
        if (!file || file.size > 1024 * 1024) { toast('Choose a lyrics file smaller than 1 MB'); return; }
        const request = this.lyricsImportRequest = (this.lyricsImportRequest || 0) + 1;
        try {
            const content = await file.text();
            const isTTML = /\.(?:ttml|xml)$/i.test(file.name || '') || /^\s*(?:<\?xml\b|<(?:[\w-]+:)?tt[\s>])/i.test(content);
            const imported = isTTML ? await this.parseLocalTTML(content) : this.parseLocalLyrics(content);
            if (request !== this.lyricsImportRequest) return;
            if (!this.isCurrentLyricsTrack(track)) { toast('The song changed. Import again for the current song.'); return; }
            this.cancelLyricsFetch();
            const generation = this.trackLoadGeneration;
            const key = this.getLyricsTrackId(track);
            this.lyricPreloads?.get(key)?.controller.abort();
            this.lyricPreloads?.delete(key);
            const data = { lyrics: imported.lines, parsedLines: imported.lines, source: imported.source, amData: imported.amData };
            data.amData = this.toAmDisplayData(data);
            await this.rememberLyrics(track, data);
            if (generation !== this.trackLoadGeneration || !this.isCurrentLyricsTrack(track)) return;
            this.isOpen = true;
            this.loadCachedLyrics(data);
            await this.renderCachedLyrics(data, track, generation);
            if (generation === this.trackLoadGeneration && this.isCurrentLyricsTrack(track)) toast('Lyrics imported for ' + (track.title || 'this song'));
        } catch (error) { if (request === this.lyricsImportRequest) toast('Could not import lyrics: ' + error.message); }
    }

    async cacheAndRender(lyrics, source, track) {
        const generation = this.trackLoadGeneration;
        if (source === 'spotify' || source === 'musix') lyrics = lyrics.filter(line => Number.isFinite(line.startMs) && line.startMs >= 0).slice().sort((a, b) => a.startMs - b.startMs);
        const lines = (source === 'spotify' || source === 'musix') ? lyrics : this.parsedLines;
        this.currentLyrics = lyrics;
        const data = { lyrics, source, parsedLines: lines };
        data.amData = this.toAmDisplayData(data);
        await this.rememberLyrics(track, data);
        if (generation !== this.trackLoadGeneration || !this.isCurrentLyricsTrack(track)) return;
        if (source === 'spotify' || source === 'musix') this.parsedLines = lyrics;
        await this.renderCachedLyrics(data, track, generation);
    }
    setMiniLyricsCredit(label) {
        for (const node of globalThis.document?.querySelectorAll?.('.mini-lyrics-credit') || []) {
            if (node.textContent === label) continue;
            node.textContent = label;
            node.title = label;
            node.hidden = !label;
        }
    }

    updateMiniAmCredit(el) {
        const track = queue[currentTrackIndex];
        if (!el || this.amEl !== el || !track || this.amTrackKey !== this.getLyricsTrackId(track)) return;
        this.setMiniLyricsCredit(Utils.lyricsProviderLabel(Utils.amLyricsCredits(el), el.lyricsSource, el.__youtifyHybrid));
    }

    renderLyrics() {
        const container = document.getElementById('lyricsContent');
        if (!container) return;
        if (!this.parsedLines?.length) { this.showNotFound('No lyrics available'); return; }
        const badge = this.hasSyncedLyrics() ? '<span style="color:var(--accent);font-size:11px;">⚡ Synced</span>' : '<span style="color:var(--text-muted);font-size:11px;"></span>';
        container.dataset.lyricsRevision = String(this.renderRevision = (this.renderRevision || 0) + 1);
        container.innerHTML = `
<div class="lyrics-source-heading" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid var(--border);">
<span style="font-size:12px;color:var(--text-muted);">Source: <span class="lyrics-source-label">${({spotify:'Spotify', musix:'Musix', genius:'Genius', 'saved-amlyrics':'am-lyrics (saved)', 'saved-amlyrics-text':'am-lyrics (saved)', 'imported-ttml':'Local TTML', 'imported-lrc':'Local LRC', 'imported-text':'Local text'})[this.currentSource] || 'Lyrics'}</span></span>${badge}
</div>
<div class="lyrics-tools"><input class="lyrics-find" type="search" placeholder="Find a line…" aria-label="Find a lyric line" oninput="lyricsManager.filterLyrics(this)"><span class="lyrics-mode">${this.hasSyncedLyrics() ? 'Synced · click a line to seek' : 'Plain lyrics · timing unavailable'}</span></div>
${this.parsedLines.map((line, idx) => `<div class="lyrics-line" data-index="${idx}" ${!this.hasSyncedLyrics() ? '' : `role="button" tabindex="0" aria-label="Seek to line ${idx + 1}" onclick="lyricsManager.seekToLine(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();lyricsManager.seekToLine(${idx})}"`}><span class="moveitalittle">${this.escapeHtml(line.text)}</span></div>`).join('')}`;
        const track = queue[currentTrackIndex];
        const saved = track && this.cache.get(this.getLyricsTrackId(track))?.amData;
        const source = saved?.source || container.querySelector('.lyrics-source-label').textContent;
        this.setMiniLyricsCredit(Utils.lyricsProviderLabel(saved, source));
        this.currentLineIndex = -1;
        this.handleTimeUpdate();
        this.updateFetchButtonVisibility();
    }

  startLyricsSync() {
      if (this.lyricsSyncRunning) return;
      this.lyricsSyncRunning = true;
      const loop = () => {
          if (!this.lyricsSyncRunning) return;
          if (audio.paused || document.hidden || !this.isOpen) {
              this.lyricsIdleTimer = setTimeout(loop, 250);
              return;
          }
          this.handleTimeUpdate(false);
          this.lyricsFrame = requestAnimationFrame(loop);
      };
      loop();
  }
  stopLyricsSync() {
      this.lyricsSyncRunning = false;
      clearTimeout(this.lyricsIdleTimer);
      cancelAnimationFrame(this.lyricsFrame);
  }

    // ---------------- am-lyrics integration ----------------
    async ensureAm() {
        await loadAmLyrics();
        if (this.amEl) return this.amEl;
        const el = document.createElement('am-lyrics');
        el.id = 'amLyricsEl';
        el.autoScroll = true;
        el.interpolate = true;
        el.noBlur = true;
        el.fontFamily = getComputedStyle(document.body).fontFamily || 'inherit';
        const accent = (getComputedStyle(document.documentElement).getPropertyValue('--accent') || '').trim();
        el.highlightColor = /^(#|rgb|hsl)/i.test(accent) ? accent : '#ff0000';
        el.addEventListener('line-click', event => {
            if (el.cachedIsUnsynced) return;
            const clickedLine = event.composedPath?.().find(node =>
                node instanceof HTMLElement && node.classList.contains('lyrics-line')
            );
            const timestampMs = Number(event.detail?.timestamp ?? clickedLine?.dataset?.startTime);
            if (!Number.isFinite(timestampMs) || timestampMs < 0) return;
            if (this.amLoop) this.setLoopToTs(timestampMs);
            const duration = Number(audio.duration);
            const seconds = Math.max(0, (timestampMs + (this.amOffsetMs || 0)) / 1000);
            audio.currentTime = Number.isFinite(duration) && duration > 0
                ? Math.min(seconds, duration)
                : seconds;
        });
        // right click a line = copy it, shift + right click = save it as an image card
        el.addEventListener('contextmenu', event => this.handleAmContextMenu(event));
        // am-lyrics refetches on every reconnect (connectedCallback). skip that when we're
        // only moving the element between hosts, the lyrics are already loaded
        const origFetch = el.fetchLyrics.bind(el);
        el.fetchLyrics = (...args) => {
            if (el.__amMoving || el.__amSaved) return Promise.resolve();
            return origFetch(...args);
        };
        this.installAmSourceSwitch(el);
        this.amEl = el;
        this.applyAmFocus();
        return el;
    }
    installAmSourceSwitch(el) {
        const applySource = el.applySourceAtIndex?.bind(el);
        if (!applySource) return;
        const updateFooter = el._updateFooter?.bind(el);
        if (updateFooter) el._updateFooter = (...args) => {
            // Discovery uses our dialog's status. The native footer is hidden,
            // and writing to it directly can break Lit's text bindings.
            if (!el._youtifySourceDiscovery) updateFooter(...args);
        };
        el.applySourceAtIndex = async index => {
            // Native discovery ends by cycling to a provider. The picker
            // needs the list without changing the one the listener is using.
            if (el._youtifySourceDiscovery) return;
            const next = el.availableSources?.[index];
            if (next) el.__youtifyHybrid = null;
            if (!next || !el.isConnected || el.isLoading || next.lines === el.lyrics) {
                const result = await applySource(index);
                this.updateMiniAmCredit(el);
                return result;
            }
            const signal = el.fetchAbortController?.signal;
            // am-lyrics renders rows by index. Remove the outgoing rows before
            // applying the new timing so they can't retain old highlight paint.
            // Lit runs both updates before paint; don't start this during lookup.
            el.isLoading = true;
            try { await el.updateComplete; }
            finally { el.isLoading = false; }
            if (this.amEl !== el || signal?.aborted) return;
            // The template reads this non-reactive flag before updated() recomputes it.
            el.cachedIsUnsynced = next.lines.length > 0 &&
                next.lines.every(line => line.timestamp === 0 && line.endtime === 0);
            await applySource(index);
            await el.updateComplete;
            if (this.amEl !== el || signal?.aborted) return;
            this.parsedLines = this.amLinesToParsed(el.lyrics);
            this.currentLyrics = this.parsedLines;
            this.currentLineIndex = -1;
            this._lastAmT = null;
            this.amWordTimingStates = new WeakMap();
            this.handleTimeUpdate();
            this.updateMiniAmCredit(el);
            if (el.parentElement?.id === 'fullLyricsContent') this.jumpAmToCurrentLine(true);
        };
    }
    hybridLyricsEnabled() {
        return window.DevSettingsPreferences?.enabled('hybridLyrics') === true;
    }
    mergeHybridLyrics(base, donor) {
        if (this.amSyncQuality(base) !== 3 || this.amSyncQuality(donor) !== 3) return null;
        const clone = value => JSON.parse(JSON.stringify(value));
        const words = line => Array.isArray(line?.text) ? line.text : [];
        const text = items => items.map(word => String(word?.text || '')).join('');
        const norm = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
        const lead = line => norm(text(words(line)).replace(/\([^()]*\)/g, ''));
        const time = value => value !== null && value !== '' && Number.isFinite(Number(value));
        const validBackground = line => Array.isArray(line?.backgroundText) && line.backgroundText.some(word =>
            norm(word.text) && time(word.timestamp) && time(word.endtime) && Number(word.endtime) > Number(word.timestamp));
        const donorRows = donor.map((line, index) => ({ line, index, lead: lead(line) })).filter(item =>
            item.lead && validBackground(item.line) && time(item.line.timestamp));
        const used = new Set();
        let count = 0;
        const merged = base.map(line => {
            const main = lead(line);
            if (!main || !time(line.timestamp)) return line;
            const matches = donorRows.filter(item => !used.has(item.index) && item.lead === main &&
                Math.abs(Number(item.line.timestamp) - Number(line.timestamp)) <= 1500)
                .sort((a, b) => Math.abs(a.line.timestamp - line.timestamp) - Math.abs(b.line.timestamp - line.timestamp));
            const match = matches[0];
            if (!match) return line;
            // Repeated identical lines with ambiguous timing are safer left alone.
            if (matches[1] && Math.abs(Math.abs(matches[1].line.timestamp - line.timestamp) - Math.abs(match.line.timestamp - line.timestamp)) < 150) return line;
            const donorBg = match.line.backgroundText;
            const donorText = norm(text(donorBg));
            if (!donorText) return line;
            const existing = Array.isArray(line.backgroundText) ? line.backgroundText : [];
            const existingText = norm(text(existing));
            if (existingText && existingText !== donorText) return line;
            const inline = text(words(line));
            const spans = [];
            for (const group of inline.matchAll(/\(([^()]*)\)/g)) {
                const value = norm(group[1]);
                if (value && (donorText === value || donorText.includes(value))) spans.push([group.index, group.index + group[0].length]);
            }
            // Keep nonmatching asides and existing distinct background vocals.
            let offset = 0;
            const mainWords = words(line).map(word => {
                const raw = String(word.text || '');
                let kept = '';
                for (let i = 0; i < raw.length; i++) {
                    if (!spans.some(([start, end]) => offset + i >= start && offset + i < end)) kept += raw[i];
                }
                offset += raw.length;
                return kept === raw ? { ...word } : { ...word, text: kept };
            }).filter(word => word.text !== '');
            if (!norm(text(mainWords))) return line;
            const backgroundText = clone(donorBg);
            // A donor must contain real timed backing vocals, not synthetic line timing.
            if (!backgroundText.some(word => !word.lineSynced && norm(word.text) && Number(word.endtime) > Number(word.timestamp))) return line;
            used.add(match.index); count++;
            return { ...line, text: mainWords, background: true, backgroundText,
                endtime: Math.max(Number(line.endtime) || 0, ...backgroundText.map(word => Number(word.endtime) || 0)) };
        });
        return count ? { lines: clone(merged), count } : null;
    }
    mergeHybridMainTiming(base, donor) {
        if (this.amSyncQuality(base) !== 3 || this.amSyncQuality(donor) !== 3) return null;
        const norm = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
        const words = line => Array.isArray(line?.text) ? line.text : [];
        const text = list => list.map(word => String(word?.text || '')).join('');
        const lead = line => norm(text(words(line)).replace(/\([^()]*\)/g, ''));
        const timed = list => list.filter(word => norm(word.text) && !word.lineSynced && word.timestamp != null && word.endtime != null &&
            Number.isFinite(Number(word.timestamp)) && Number(word.endtime) > Number(word.timestamp));
        const rows = donor.map((line,index) => ({line,index,lead:lead(line)})).filter(row => row.lead && Number.isFinite(Number(row.line.timestamp)));
        const used = new Set();
        let count = 0;
        const lines = base.map(line => {
            const key = lead(line);
            if (!key || !Number.isFinite(Number(line.timestamp))) return line;
            const matches = rows.filter(row => row.lead === key && !used.has(row.index) && Math.abs(row.line.timestamp - line.timestamp) <= 1500)
                .sort((a,b) => Math.abs(a.line.timestamp - line.timestamp) - Math.abs(b.line.timestamp - line.timestamp));
            const match = matches[0];
            if (!match || (matches[1] && Math.abs(Math.abs(matches[1].line.timestamp - line.timestamp) - Math.abs(match.line.timestamp - line.timestamp)) < 150)) return line;
            const bg = Array.isArray(line.backgroundText) ? line.backgroundText : [];
            const bgText = norm(text(bg));
            const inline = text(words(match.line)), spans = [];
            for (const group of inline.matchAll(/\(([^()]*)\)/g)) {
                const value = norm(group[1]);
                if (value && bgText && (bgText === value || bgText.includes(value))) spans.push([group.index, group.index + group[0].length]);
            }
            let offset = 0;
            const strip = words(match.line).map(word => {
                const raw = String(word.text || '');
                let kept = '';
                for (let i = 0; i < raw.length; i++) {
                    if (!spans.some(([start,end]) => offset+i >= start && offset+i < end)) kept += raw[i];
                }
                offset += raw.length;
                return {...word,text:kept};
            }).filter(word => word.text !== '');
            // Require equal lead text and preserve any unmatched parenthesized content.
            if (norm(text(strip)) !== norm(text(words(line)))) return line;
            const oldWords = timed(words(line)), newWords = timed(strip);
            const distinct = list => new Set(list.map(word => String(word.timestamp)+':'+String(word.endtime))).size;
            if (newWords.length <= oldWords.length || distinct(newWords) <= distinct(oldWords)) return line;
            // Do not trade a valid timed line for an unrelated or shifted recording.
            const start = Math.min(...newWords.map(word => Number(word.timestamp)));
            const end = Math.max(...newWords.map(word => Number(word.endtime)));
            if (Math.abs(start - Number(line.timestamp)) > 1500 || end > Math.max(Number(line.endtime)||0, ...bg.map(word => Number(word.endtime)||0)) + 1500) return line;
            used.add(match.index); count++;
            // The chosen provider retains its row ordering, metadata and backing vocals.
            return {...line,text:strip,isWordSynced:true,timestamp:Math.min(Number(line.timestamp),start),
                endtime:Math.max(Number(line.endtime)||0,end)};
        });
        return count ? {lines:JSON.parse(JSON.stringify(lines)),count} : null;
    }
    captureAmData(el) {
        const hybrid = el.__youtifyHybrid;
        const snapshot = { version: 1, lines: JSON.parse(JSON.stringify(hybrid?.baseLines || el.lyrics)), ...Utils.amLyricsCredits(el) };
        if (hybrid) snapshot.hybrid = { version: 2, source: hybrid.source, timingSource: hybrid.timingSource, backingSource: hybrid.backingSource, baseSource: el.lyricsSource, lines: JSON.parse(JSON.stringify(el.lyrics)), count: hybrid.count };
        return snapshot;
    }
    async maybeApplyHybridLyrics(el, track, cachedHybrid = null) {
        if (!this.hybridLyricsEnabled() || this.amEl !== el || !this.isCurrentLyricsTrack(track) ||
            /^Local(?:\s|$)/i.test(el.lyricsSource || '') || this.amSyncQuality(el.lyrics) !== 3) return false;
        const original = el.lyrics, baseSource = el.lyricsSource, generation = this.trackLoadGeneration;
        const fresh = () => this.hybridLyricsEnabled() && this.amEl === el && this.isCurrentLyricsTrack(track) &&
            this.trackLoadGeneration === generation && el.lyrics === original && el.lyricsSource === baseSource;
        let result, donorSource, timingSource, backingSource;
        if (cachedHybrid?.version === 2 && cachedHybrid.baseSource === baseSource && Array.isArray(cachedHybrid.lines)) {
            result = { lines: JSON.parse(JSON.stringify(cachedHybrid.lines)), count: cachedHybrid.count };
            donorSource = cachedHybrid.source;
            timingSource = cachedHybrid.timingSource;
            backingSource = cachedHybrid.backingSource;
        } else {
            const donors = () => (el.availableSources || []).filter(source => source.source !== baseSource && source.lines !== original &&
                this.amSyncQuality(source.lines) === 3 && source.lines.some(line => line.backgroundText?.length));
            const spicyBase = /^Spicy Lyrics/i.test(baseSource || '');
            const timingDonors = () => (el.availableSources || []).filter(source => source.source !== baseSource && source.lines !== original && this.amSyncQuality(source.lines) === 3);
            const apple = source => this.matchesPreferredAmSource(el, source.source, 'apple music');
            if ((!donors().some(source => /^Spicy Lyrics/i.test(source.source || '')) || (spicyBase && !timingDonors().some(apple))) && !el.hasFetchedAllProviders) {
                try { await this.discoverAmSources(el, track); }
                catch (error) { console.warn('Hybrid lyric provider discovery incomplete', error); }
            }
            if (!fresh()) return false;
            // Prefer Spicy as the backing-vocal donor; otherwise use the best matching provider.
            const all = donors();
            for (const group of [all.filter(source => /^Spicy Lyrics/i.test(source.source || '')), all.filter(source => !/^Spicy Lyrics/i.test(source.source || ''))]) {
                for (const donor of group) {
                    const candidate = this.mergeHybridLyrics(original, donor.lines);
                    if (candidate && (!result || candidate.count > result.count)) { result = candidate; donorSource = donor.source; }
                }
                if (result) break;
            }
            if (result) backingSource = donorSource;
            // Preserve the preferred source's backing vocals but borrow finer
            // lead timing from Apple (or another word-synced source) when available.
            const selectedBase = result?.lines || original;
            const timing = timingDonors();
            let bestTiming;
            for (const group of [timing.filter(apple), timing.filter(source => !apple(source))]) {
                for (const source of group) {
                    const candidate = this.mergeHybridMainTiming(selectedBase, source.lines);
                    if (candidate && (!bestTiming || candidate.count > bestTiming.count)) {
                        bestTiming = candidate; timingSource = source.source;
                    }
                }
                if (bestTiming) break;
            }
            if (bestTiming) {
                result = { lines: bestTiming.lines, count: (result?.count || 0) + bestTiming.count };
                donorSource ||= timingSource;
            }
        }
        if (!result || !fresh()) return false;
        // Keep the source list and original data intact so switching providers or
        // disabling the setting never permanently overwrites the unmerged lyrics.
        el.__youtifyHybrid = { baseLines: original, source: donorSource, timingSource, backingSource, count: result.count };
        el.lyrics = result.lines;
        try {
            await el.onLyricsLoaded();
            await el.updateComplete;
        } catch (error) {
            if (this.amEl === el && el.lyrics === result.lines) {
                el.__youtifyHybrid = null; el.lyrics = original;
                try { await el.onLyricsLoaded(); } catch {}
            }
            throw error;
        }
        if (this.amEl !== el || !this.isCurrentLyricsTrack(track) || el.lyrics !== result.lines) return false;
        this.updateMiniAmCredit(el);
        this.parsedLines = this.amLinesToParsed(el.lyrics);
        this.currentLyrics = this.parsedLines;
        this.currentLineIndex = -1;
        this._lastAmT = null;
        this.amWordTimingStates = new WeakMap();
        this.handleTimeUpdate();
        return true;
    }
    manualAmSource(track) {
        try { return JSON.parse(localStorage.getItem('youtify_lyric_sources') || '{}')[this.getLyricsTrackId(track)] || ''; }
        catch { return ''; }
    }
    preferredAmSource(track) {
        return this.manualAmSource(track) || window.DevSettingsPreferences?.preferredSource() || '';
    }
    amSyncQuality(lines) {
        if (!Array.isArray(lines) || !lines.length) return 0;
        const timed = (start, end) => Number.isFinite(Number(start)) && Number.isFinite(Number(end)) && Number(end) > Number(start) && start != null && end != null;
        const lineTimed = lines.some(line => Number(line.timestamp) > 0 || timed(line.timestamp, line.endtime) || (Array.isArray(line.text) && line.text.some(word => timed(word.timestamp, word.endtime))));
        if (!lineTimed) return 1;
        const wordTimed = lines.some(line => {
            if (line.isWordSynced === false || !Array.isArray(line.text)) return false;
            const words = line.text.filter(word => !word.lineSynced && timed(word.timestamp, word.endtime));
            if (line.isWordSynced === true && words.length) return true;
            return words.length > 1 && new Set(words.map(word => `${word.timestamp}:${word.endtime}`)).size > 1;
        });
        return wordTimed ? 3 : 2;
    }
    bestPreferredAmSourceIndex(el, preference, manual = false) {
        const list = el.availableSources || [];
        const matches = source => this.matchesPreferredAmSource(el, source, preference);
        const currentQuality = this.amSyncQuality(el.lyrics);
        let best = -1, bestQuality = currentQuality, bestPreferred = matches(el.lyricsSource);
        // A user explicitly choosing a source for a song overrides automatic ranking.
        if (manual) return bestPreferred ? -1 : list.findIndex(item => matches(item.source) && this.amSyncQuality(item.lines) > 0);
        for (let i = 0; i < list.length; i++) {
            const item = list[i], quality = this.amSyncQuality(item.lines), preferred = matches(item.source);
            if (!quality) continue;
            if (quality > bestQuality || (quality === bestQuality && preferred && !bestPreferred)) {
                best = i; bestQuality = quality; bestPreferred = preferred;
            }
        }
        return best;
    }
    matchesPreferredAmSource(el, actual, preferred) {
        const normalize = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const actualKey = normalize(actual), preferredKey = normalize(preferred);
        if (!preferredKey) return false;
        if (preferredKey === 'applemusic' || preferredKey === 'apple') return !actualKey.startsWith('spicylyrics') && actualKey.includes('apple');
        if (actualKey === preferredKey) return true;
        // Provider labels may include upstream source or sync type, e.g. Spicy Lyrics (Apple Music).
        if (['lrcred','binilyrics','spicylyrics','unison','lyricsplus','lrclib','genius'].includes(preferredKey)) {
            if (actualKey.startsWith(preferredKey)) return true;
        }
        const key = value => normalize(el.constructor.getSourceKey?.(value) || value);
        return key(actual) === key(preferred);
    }
    async discoverAmSources(el, track) {
        if (el._youtifySourceDiscovery) return el._youtifySourceDiscovery;
        if (el.hasFetchedAllProviders || typeof el.switchSource !== 'function') return;
        if (!el.fetchAbortController || el.fetchAbortController.signal.aborted) el.fetchAbortController = new AbortController();
        const { signal } = el.fetchAbortController;
        const hadSpicy = el.hasFetchedSpicyLyrics;
        const stale = () => signal.aborted || this.amEl !== el || !this.isCurrentLyricsTrack(track);
        el._youtifySourceDiscovery = Promise.resolve().then(async () => {
            if (stale()) return;
            if (el.__amSaved) {
                const [candidate] = this.amCandidates(track);
                if (!candidate) { el.hasFetchedAllProviders = true; return; }
                el.songTitle = candidate.title;
                el.songArtist = candidate.artist;
                el.songAlbum = track.album || '';
                el.songDurationMs = Math.round((Number(track.duration) || Number(audio.duration) || 0) * 1000);
                el.query = candidate.artist ? `${candidate.title} - ${candidate.artist}` : candidate.title;
                // Native alternate discovery assumes the initial lrc.red lookup
                // has already run. A cached renderer has not made that lookup.
                if (!el.availableSources.some(source => source.source === 'lrc.red')) {
                    const red = await el.constructor.fetchLyricsFromLrcRed?.(candidate.title, candidate.artist, el.isrc,
                        { album: el.songAlbum, durationMs: el.songDurationMs }, el.query, signal);
                    if (stale()) return;
                    if (red?.lines?.length) el.availableSources = [...el.availableSources, red];
                }
            }
            const displayed = el.availableSources.find(source => source.source === el.lyricsSource);
            await el.switchSource();
            if (stale() || !displayed) return;
            // Keep the displayed version selected if discovery found a second
            // copy of the same provider and ranked it above the saved copy.
            const index = el.availableSources.findIndex(source => source.source === displayed.source);
            if (index >= 0) {
                if (el.availableSources[index] !== displayed) {
                    // Keep both variants: the same provider can have a better sync version.
                    if (this.amSyncQuality(el.availableSources[index].lines) > this.amSyncQuality(displayed.lines)) {
                        el.availableSources = [...el.availableSources, displayed];
                        el.currentSourceIndex = el.availableSources.length - 1;
                        return;
                    }
                    el.availableSources = el.availableSources.map((source, i) => i === index ? displayed : source);
                }
                el.currentSourceIndex = index;
            }
        }).catch(error => {
            el.hasFetchedAllProviders = false;
            el.hasFetchedSpicyLyrics = hadSpicy;
            throw error;
        }).finally(() => {
            if (signal.aborted) {
                el.isFetchingAlternatives = false;
                el.hasFetchedSpicyLyrics = hadSpicy;
            }
            el._youtifySourceDiscovery = null;
        });
        return el._youtifySourceDiscovery;
    }
    async restorePreferredAmSource(el, track) {
        const preference = this.preferredAmSource(track);
        const manual = !!this.manualAmSource(track);
        const matches = actual => this.matchesPreferredAmSource(el, actual, preference);
        if (!preference || /^Local(?:\s|$)/i.test(el.lyricsSource || '')) return false;
        if (matches(el.lyricsSource) && (manual || this.amSyncQuality(el.lyrics) === 3)) return false;
        const hasIdeal = () => (el.availableSources || []).some(item => matches(item.source) && this.amSyncQuality(item.lines) === 3);
        if (!el.hasFetchedAllProviders && (manual ? !(el.availableSources || []).some(item => matches(item.source) && this.amSyncQuality(item.lines)) : !hasIdeal())) {
            try { await this.discoverAmSources(el, track); }
            catch (error) { console.warn('Preferred lyric provider discovery incomplete', error); }
        }
        if (this.amEl !== el || !this.isCurrentLyricsTrack(track) || preference !== this.preferredAmSource(track) || manual !== !!this.manualAmSource(track)) return false;
        const index = this.bestPreferredAmSourceIndex(el, preference, manual);
        if (index < 0) return false;
        const target = el.availableSources[index];
        // Never replace a better-timed version just to satisfy the global preference.
        if (!manual && this.amSyncQuality(target.lines) < this.amSyncQuality(el.lyrics)) return false;
        await el.applySourceAtIndex(index);
        return this.amEl === el && this.isCurrentLyricsTrack(track) && el.lyricsSource === target.source && el.currentSourceIndex === index;
    }
    async selectAmSource(el, track, source) {
        if (this.amEl !== el || !this.isCurrentLyricsTrack(track)) return false;
        const index = el.availableSources.indexOf(source);
        if (index < 0) return false;
        if (/^Local(?:\s|$)/i.test(source.source) && el.lyricsSource === source.source) return true;
        if (el.currentSourceIndex !== index || el.lyricsSource !== source.source) await el.applySourceAtIndex(index);
        if (this.amEl !== el || !this.isCurrentLyricsTrack(track) || el.lyricsSource !== source.source) return false;
        try {
            const preferences = JSON.parse(localStorage.getItem('youtify_lyric_sources') || '{}');
            preferences[this.getLyricsTrackId(track)] = source.source;
            localStorage.setItem('youtify_lyric_sources', JSON.stringify(preferences));
        } catch {}
        try { if (!el.__youtifyHybrid) await this.maybeApplyHybridLyrics(el, track); } catch (error) { console.warn('Could not merge backing vocals', error); }
        if (this.amEl !== el || !this.isCurrentLyricsTrack(track)) return false;
        const amData = this.captureAmData(el);
        const parsedLines = this.amLinesToParsed(amData.lines);
        await this.rememberLyrics(track, {
            lyrics: parsedLines, parsedLines, source: el.cachedIsUnsynced ? 'saved-amlyrics-text' : 'saved-amlyrics', amData
        });
        return true;
    }
    handleAmContextMenu(event) {
        const line = event.composedPath?.().find(node => node?.classList?.contains('lyrics-line'));
        if (!line) return;
        const text = (line.textContent || '').replace(/\s+/g, ' ').trim();
        if (!text) return;
        event.preventDefault();
        // Unsynced/repeated lines may all have timestamp zero. Save the clicked
        // text directly instead of looking up a different line by timestamp.
        if (event.shiftKey) { void this.shareLineCard(null, { text }); return; }
        void navigator.clipboard?.writeText(text).then(() => toast('Line copied (shift + right-click saves it as an image)')).catch(() => {});
    }
    // disconnectedCallback tears down the scroll listeners + viewport observer, put them back
    restoreAmAfterMove() {
        const el = this.amEl;
        const root = el?.shadowRoot;
        const container = root?.querySelector('.lyrics-container');
        if (!container) return;
        const h = el._boundHandleUserScroll;
        if (h) {
            container.removeEventListener('wheel', h);
            container.removeEventListener('touchmove', h);
            container.addEventListener('wheel', h, { passive: true });
            container.addEventListener('touchmove', h, { passive: true });
        }
        try {
            el.visibilityObserver?.disconnect();
            const io = new IntersectionObserver(entries => {
                entries.forEach(entry => entry.target.classList.toggle('far-line', !entry.isIntersecting));
            }, { root: container, rootMargin: '200px', threshold: 0 });
            root.querySelectorAll('.lyrics-line').forEach(l => io.observe(l));
            el.visibilityObserver = io;
        } catch (e) {}
    }
    hideAmChrome(el = this.amEl) {
        const root = el?.shadowRoot;
        if (!root || root.querySelector('#youtifiy-am-lyrics-overrides')) return;
        const style = el.ownerDocument.createElement('style');
        style.id = 'youtifiy-am-lyrics-overrides';
        style.textContent = `
          .skeleton-line { display: none !important; }
          .lyrics-header { display: none !important; }
          /* NOT display:none: am-lyrics measures the footer's offsetTop to work out how far it can
             scroll, display:none makes that 0 so it can never scroll and every line change snaps to the top */
          .lyrics-footer {
            visibility: hidden !important; height: 0 !important; min-height: 0 !important;
            margin: 0 !important; padding: 0 !important; overflow: hidden !important; pointer-events: none !important;
          }
          .lyrics-container {
            padding-top: 8px !important;
            padding-bottom: 20px !important;
          }
          .lyrics-container .lyrics-line[data-yk-line] {
            transition: opacity .45s cubic-bezier(.22,1,.36,1), transform .55s cubic-bezier(.22,1,.36,1) var(--lyrics-line-delay,0ms), filter .45s ease !important;
            opacity: 1 !important; filter: none !important;
          }
          .lyrics-container:not(.user-scrolling,.touch-scrolling,.wheel-scrolling) .lyrics-line[data-yk-line="future"]:not(:focus-visible) { opacity: 0 !important; }
          /* Completed lines stay readable but clearly recede behind the active line.
             Restore full opacity during manual scrolling or keyboard focus. */
          .lyrics-container:not(.user-scrolling,.touch-scrolling,.wheel-scrolling) .lyrics-line[data-yk-line="past"]:not(:focus-visible):where(:not(.youtify-past-lyric)) { opacity: .4 !important; }
          .lyrics-line[data-yk-line] .lyrics-line-container,
          .lyrics-line[data-yk-line] .lyrics-word[data-yk-word] { transform: none !important; }
          .lyrics-line[data-yk-line]::before { display: none !important; }
          .lyrics-container .lyrics-line[data-yk-line] .lyrics-word[data-yk-word] .lyrics-syllable[data-yk-part] {
            --yk-text: var(--lyplus-text-primary,var(--text-primary,#fff));
            display: inline-block; transform-origin: center bottom;
            opacity: var(--yk-opacity,1) !important; color: var(--yk-color,var(--yk-text)) !important;
            transition: opacity .18s ease,color .18s ease !important;
          }
          [data-yk-part="future"] { --yk-opacity: 0; }
          [data-yk-part="past"] { --yk-opacity: .78; }
          [data-yk-line="past"] [data-yk-part="past"] { --yk-opacity: 1; }
          [data-yk-part="active"] { --yk-color: color-mix(in srgb,var(--yk-text),var(--accent,#fff) 15%); }
          .lyrics-container .lyrics-line[data-yk-line] .lyrics-word[data-yk-word] .lyrics-syllable[data-yk-part],
          .lyrics-container .lyrics-line[data-yk-line] .lyrics-word[data-yk-word] .lyrics-syllable[data-yk-part] * {
            /* Keep the native highlight clipped to glyphs even during color transitions. */
            background-color: transparent !important; background-image: none !important;
            -webkit-background-clip: text !important; background-clip: text !important;
            -webkit-text-fill-color: currentColor !important;
            text-shadow: none !important; box-shadow: none !important; filter: none !important;
            mask: none !important; transform: none !important; animation: none !important;
          }
          .lyrics-container .lyrics-line[data-yk-line] .lyrics-word[data-yk-word] .lyrics-syllable[data-yk-part] * {
            color: inherit !important; opacity: 1 !important;
            /* Karaoke owns the syllable fade; suppress native glyph background fades. */
            transition: none !important;
          }
          .lyrics-word[data-yk-word] [data-yk-part]::before, .lyrics-word[data-yk-word] [data-yk-part]::after,
          .lyrics-word[data-yk-word] [data-yk-part] *::before, .lyrics-word[data-yk-word] [data-yk-part] *::after { content: none !important; }
          @media (prefers-reduced-motion: reduce) {
            .lyrics-syllable[data-yk-part] { translate: none !important; scale: none !important; }
          }
          :host .lyrics-container:is(.user-scrolling,.touch-scrolling,.wheel-scrolling) .lyrics-line[data-yk-line],
          :host .lyrics-container .lyrics-line[data-yk-line]:focus-visible { opacity: 1 !important; }
          .lyrics-container:is(.user-scrolling,.touch-scrolling,.wheel-scrolling) [data-yk-part],
          .lyrics-line:focus-visible [data-yk-part] { --yk-opacity: 1; --yk-color: var(--yk-text); translate: none !important; scale: none !important; }
          /* focus mode (toolbar toggle): dim + soften everything except the line being sung */
          :host([data-yl-focus]) .lyrics-line:not(.active) {
            opacity: 0.3; filter: blur(1.2px);
            transition: opacity .35s ease, filter .35s ease;
          }
          :host([data-yl-focus]) .lyrics-line:not(.active):hover { opacity: 0.75; filter: none; }
          /* fade edges (menu toggle): lines melt away at the top and bottom */
          :host([data-yl-fade]) .lyrics-container {
            -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 12%, #000 88%, transparent 100%);
            mask-image: linear-gradient(to bottom, transparent 0, #000 12%, #000 88%, transparent 100%);
          }
          :host([data-yl-fullscreen]) .lyrics-container {
            padding-top: calc(12 * var(--full-lyrics-unit, 1px)) !important;
            padding-bottom: calc(18 * var(--full-lyrics-unit, 1px)) !important;
          }
          :host([data-yl-fullscreen]) .lyrics-container:not(.is-unsynced) {
            padding-block: 0 !important;
            mask-image: linear-gradient(transparent, #000 8%, #000 92%, transparent);
          }
          :host([data-yl-fullscreen]) .lyrics-container:not(.is-unsynced)::before {
            content: '';
            display: block;
            height: var(--full-lyrics-start-space, var(--full-lyrics-edge-space, 50dvh));
            flex: none;
          }
          :host([data-yl-fullscreen]) .lyrics-line { letter-spacing: -.034em; }
          /* Center karaoke according to the actual lyrics pane width, not the viewport.
             Keep the full line's layout stable as hidden syllables become visible. */
          :host([data-yl-fullscreen][data-yk-mode]) .lyrics-container {
            container: youtify-karaoke-pane / inline-size;
          }
          @container youtify-karaoke-pane (min-width: 760px) {
            :host([data-yl-fullscreen][data-yk-mode]) .lyrics-container:not(.is-unsynced,.has-duet-lines) .lyrics-line:not(.lyrics-gap),
            :host([data-yl-fullscreen][data-yk-mode]) .lyrics-container:not(.is-unsynced,.has-duet-lines) .lyrics-line:not(.lyrics-gap) :is(.lyrics-line-container,.main-vocal-container,.background-vocal-container,.lyrics-translation-container,.lyrics-romanization-container) {
              text-align: center !important;
              transform-origin: center bottom;
            }
          }
          /* Wide embedded karaoke is a centered stage, even for songs with
             duet lanes or secondary/background vocals. Keep all timed words
             in flow so revealing a syllable cannot rewrap the line. */
          @container youtify-karaoke-pane (min-width: 760px) {
            :host([data-yl-mini-big][data-yk-mode]) .lyrics-container:not(.is-unsynced) .lyrics-line:not(.lyrics-gap) {
              padding-inline: var(--lyplus-padding-line, 0px) !important;
              text-align: center !important;
              font-size: calc(var(--lyplus-font-size-base, 34px) * 1.25) !important;
              transform-origin: center bottom;
            }
            :host([data-yl-mini-big][data-yk-mode]) .lyrics-container:not(.is-unsynced) .lyrics-line:not(.lyrics-gap) :is(.lyrics-line-container,.main-vocal-container,.background-vocal-container,.background-vocal-wrap,.lyrics-translation-container,.lyrics-romanization-container) {
              text-align: center !important;
              transform-origin: center bottom;
            }
            :host([data-yl-mini-big][data-yk-mode]) .lyrics-container:not(.is-unsynced) .lyrics-line .background-vocal-container {
              margin-inline: auto !important;
            }
            :host([data-yl-mini-big][data-yk-mode]) .lyrics-container:not(.is-unsynced) .lyrics-gap .main-vocal-container {
              justify-content: center;
            }
          }
          /* The start spacer is a child of the query container, so this does
             not change the container's own dimensions or resize observation. */
          @container youtify-karaoke-pane (min-width: 760px) {
            :host([data-yl-mini-big][data-yk-mode]) .lyrics-container:not(.is-unsynced)::before {
              height: 50% !important;
            }
          }
          :host([data-yl-mini-big]) .lyrics-container { overflow-y: auto !important; touch-action: pan-y; overscroll-behavior: contain; }
          /* Avoid per-line blur rasterization; focus still dims inactive lines. */
          :host([data-yl-mini-big]) .lyrics-container .lyrics-line { filter: none !important; }
          :host([data-yl-fullscreen]:not([data-yl-focus])) .lyrics-container .lyrics-line {
            filter: none !important;
          }
          /* The visible credits sit below the pane. Keep a measurable spacer
             for the native scroll engine's last-line limit. */
          :host([data-yl-fullscreen]) .lyrics-container:not(.is-unsynced) .lyrics-footer {
            height: var(--full-lyrics-edge-space, 50dvh) !important;
            flex: none;
          }
          /* Leave enough trailing scroll room to top-align even the final lyric. */
          :host([data-yl-mini-big]:not([data-yk-mode])) .lyrics-container:not(.is-unsynced) .lyrics-footer {
            height: 90% !important;
          }
        `;
        root.appendChild(style);
    }
    // ---- sync offset (per track, remembered) ----
    getOffsetStore() {
        try { const value = JSON.parse(localStorage.getItem('youtifiy_lyrics_offsets') || '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; } catch (e) { return {}; }
    }
    loadAmOffset(track) {
        const offsets = this.getOffsetStore();
        const legacyId = `${track.title}-${track.artist}`.replace(/[^\w\s&-]/g, '').trim();
        const value = Number(offsets[this.getLyricsTrackId(track)] ?? offsets[legacyId]);
        this.amOffsetMs = Number.isFinite(value) ? Math.max(-10000, Math.min(10000, value)) : 0;
        this._lastAmT = null;
    }
    // delta in ms, positive = lyrics show later, negative = earlier. 0 resets.
    nudgeOffset(delta) {
        const track = queue?.[currentTrackIndex];
        if (!track || !this.amActive || this.currentSource !== 'amlyrics') { toast('Offset only works on am-lyrics'); return; }
        this.amOffsetMs = delta === 0 ? 0 : Math.max(-10000, Math.min(10000, (this.amOffsetMs || 0) + delta));
        const store = this.getOffsetStore();
        const id = this.getLyricsTrackId(track);
        delete store[id];
        if (this.amOffsetMs !== 0) store[id] = this.amOffsetMs;
        // keep the store small, objects keep insertion order so the oldest go first
        const keys = Object.keys(store);
        if (keys.length > 200) keys.slice(0, keys.length - 200).forEach(k => delete store[k]);
        try { localStorage.setItem('youtifiy_lyrics_offsets', JSON.stringify(store)); } catch (e) {}
        this._lastAmT = null;
        this.handleTimeUpdate();
        this.refreshAmBar();
        this.flashAmBar();
    }

    // ---- title / artist cleanup so more songs actually match ----
    amCleanTitle(title, artist) {
        let t = String(title || '');
        // (Official Video), [Lyrics], (Remastered 2011), (feat. x), (Live) etc
        t = t.replace(/\s*[\(\[\{][^\)\]\}]*(official|video|audio|lyrics?|visuali[sz]er|remaster(?:ed)?|explicit|feat\.?|ft\.?|prod\.?|live|\bhd\b|\bhq\b|4k|m\/v|\bmv\b)[^\)\]\}]*[\)\]\}]/gi, '');
        // " - Remastered 2011", " - Live at ...", " - Radio Edit", " - Single Version"
        t = t.replace(/\s+[-–—]\s+(?:\d{4}\s+)?(?:remaster(?:ed)?|live|radio edit|single version|mono|stereo|bonus track|album version).*$/i, '');
        // youtube style "Artist - Title"
        const a = String(artist || '').toLowerCase();
        const m = t.match(/^(.+?)\s+[-–—]\s+(.+)$/);
        if (m && a && (m[1].toLowerCase().includes(a) || a.includes(m[1].toLowerCase()))) t = m[2];
        t = t.replace(/\s*[|｜].*$/, '').replace(/\s+/g, ' ').trim();
        return t || String(title || '').trim();
    }
    amCleanArtist(artist) {
        return String(artist || '')
            .replace(/\s*[-–]\s*topic\s*$/i, '')
            .replace(/\s*(?:vevo|official)\s*$/i, '')
            .split(/\s*(?:,|;|\bfeat\.?\s|\bft\.?\s|\bfeaturing\b)\s*/i)[0]
            .trim();
    }
    // lookups to try, best guess first (the original behaviour is always attempt #1)
    amCandidates(track) {
        const title = String(track.title || '').trim();
        const artist = String(track.artist || '').split(/\s*[,;]\s*/)[0].trim();
        const list = [{ title, artist }];
        const cArtist = this.amCleanArtist(track.artist);
        const cTitle = this.amCleanTitle(title, cArtist);
        if (cTitle !== title || cArtist !== artist) list.push({ title: cTitle, artist: cArtist });
        const seen = new Set();
        return list.filter(c => { const k = `${c.title}|${c.artist}`.toLowerCase(); if (!c.title || seen.has(k)) return false; seen.add(k); return true; });
    }
    // runs one lookup on the shared element. lines[] | false (nothing) | null (superseded)
    async amLookup(el, cand, track, token, timeoutMs) {
        const dur = Number(track.duration) || (this.isCurrentLyricsTrack(track) && Number.isFinite(audio.duration) ? audio.duration : 0);
        el.ttml = undefined;
        el.musicId = '';
        el.isrc = '';
        el.spotifyId = '';
        el.currentTime = 0;
        this._lastAmT = null;
        el.songTitle = cand.title;
        el.songArtist = cand.artist;
        el.songAlbum = track.album || '';
        el.songDurationMs = dur > 0 ? Math.round(dur * 1000) : undefined;
        el.query = cand.artist ? `${cand.title} - ${cand.artist}` : cand.title;
        try { await el.updateComplete; } catch (e) {}
        this.hideAmChrome();
        const t0 = Date.now();
        let sawLoading = false;
        while (Date.now() - t0 < timeoutMs) {
            if (token !== this.amToken) return null;
            if (el.isLoading) sawLoading = true;
            else if (sawLoading || Date.now() - t0 > 1500) break;
            await new Promise(r => setTimeout(r, 80));
        }
        if (token !== this.amToken) return null;
        const lines = el.lyrics;
        if (el.isLoading || !Array.isArray(lines) || !lines.length) return false;
        return lines;
    }
    // resolves to: lines[] (success) | false (nothing found / failed) | null (superseded)
    async tryAm(track, generation = this.fetchGeneration) {
        this.amErr = null;
        this.amLoop = null;
        this.loadAmOffset(track);
        let el;
        try { el = await this.ensureAm(); }
        catch (e) {
            // cdn hiccup, give it one more shot before giving up
            await new Promise(r => setTimeout(r, 800));
            try { el = await this.ensureAm(); }
            catch (e2) { this.amErr = e2?.message || 'am-lyrics failed to load'; console.log('❌ am-lyrics load error:', e2); return false; }
        }
        if (generation !== this.fetchGeneration || !this.isCurrentLyricsTrack(track)) return null;
        el.__amSaved = false;
        el.noAutoAlternates = false;
        const token = ++this.amToken;
        this.amActive = true;
        this.placeAm();
        this.applyAmbient(track);
        const cands = this.amCandidates(track);
        for (let i = 0; i < cands.length; i++) {
            const res = await this.amLookup(el, cands[i], track, token, i === 0 ? 20000 : 12000);
            if (res === null) return null;
            if (res) { if (i > 0) console.log('✅ am-lyrics matched on cleaned title:', cands[i]); return res; }
        }
        this.amErr = this.amErr || 'no lyrics';
        return false;
    }
    // ================= am-lyrics toolbar + extras =================
    installAmBarStyles() {
        if (document.getElementById('yl-bar-styles')) return;
        const st = document.createElement('style');
        st.id = 'yl-bar-styles';
        st.textContent = `
          .yl-host { position: relative; }
          .yl-bar {
            position: absolute; top: 8px; right: 8px; z-index: 6;
            display: flex; align-items: center; gap: 2px; padding: 4px; border-radius: 999px;
            background: rgba(18,18,18,.62); border: 1px solid rgba(255,255,255,.1);
            backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 4px 18px rgba(0,0,0,.35);
            opacity: 0; transform: translateY(-4px); pointer-events: none;
            transition: opacity .22s ease, transform .22s ease;
          }
          .yl-host:hover > .yl-bar, .yl-bar:focus-within, .yl-bar.show { opacity: 1; transform: none; pointer-events: auto; }
          @media (hover: none) { .yl-bar { opacity: .6; transform: none; pointer-events: auto; } }
          .yl-bar button {
            all: unset; box-sizing: border-box; cursor: pointer;
            min-width: 28px; height: 28px; padding: 0 6px; border-radius: 999px;
            display: inline-flex; align-items: center; justify-content: center;
            color: var(--text-primary, #fff); font-size: 12px; font-weight: 600;
            opacity: .8; transition: background .15s ease, opacity .15s ease;
          }
          .yl-bar button:hover { background: rgba(255,255,255,.14); opacity: 1; }
          .yl-bar button:focus-visible { outline: 2px solid var(--accent, #fff); outline-offset: 1px; }
          .yl-bar button.on { background: var(--accent, #ff3b3b); color: #fff; opacity: 1; }
          .yl-bar .yl-val { min-width: 46px; font-variant-numeric: tabular-nums; }
          .yl-bar .yl-sep { width: 1px; height: 14px; background: rgba(255,255,255,.14); margin: 0 3px; }
          .yl-bar svg { width: 15px; height: 15px; }
          .yl-jump {
            position: absolute; left: 50%; bottom: 14px; z-index: 6;
            transform: translate(-50%, 8px); opacity: 0; pointer-events: none;
            padding: 8px 14px; border-radius: 999px; cursor: pointer;
            background: rgba(18,18,18,.72); color: var(--text-primary, #fff);
            border: 1px solid rgba(255,255,255,.12); font-size: 12px; font-weight: 600;
            backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 4px 18px rgba(0,0,0,.35);
            transition: opacity .2s ease, transform .2s ease;
          }
          .yl-jump.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
          .yl-host > am-lyrics { position: relative; z-index: 1; }
          .yl-glow { position: absolute; top: 0; left: 0; right: 0; bottom: 0; z-index: 0; pointer-events: none; opacity: 0; transition: opacity .9s ease; }
          .yl-menu {
            position: absolute; top: 46px; right: 8px; z-index: 8; min-width: 190px; padding: 6px; display: none; max-height: calc(100% - 56px); overflow-y: auto;
            border-radius: 14px; background: rgba(18,18,18,.84); border: 1px solid rgba(255,255,255,.1);
            backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 8px 28px rgba(0,0,0,.45);
          }
          .yl-menu.open { display: block; }
          .yl-menu button {
            all: unset; box-sizing: border-box; width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 14px;
            padding: 8px 10px; border-radius: 9px; cursor: pointer; font-size: 13px; color: var(--text-primary, #fff);
          }
          .yl-menu button:hover { background: rgba(255,255,255,.1); }
          .yl-menu button:focus-visible { outline: 2px solid var(--accent, #fff); outline-offset: -2px; }
          .yl-menu .yl-chk { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,.22); transition: background .15s ease, box-shadow .15s ease; }
          .yl-menu button.on .yl-chk { background: var(--accent, #ff3b3b); box-shadow: 0 0 8px var(--accent, #ff3b3b); }
          .yl-menu hr { border: 0; height: 1px; background: rgba(255,255,255,.1); margin: 4px 6px; }
          .yl-search {
            position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 9; display: none; flex-direction: column; gap: 6px; padding: 8px;
            border-radius: 14px; background: rgba(18,18,18,.9); border: 1px solid rgba(255,255,255,.1);
            backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 8px 28px rgba(0,0,0,.45);
          }
          .yl-search.open { display: flex; }
          .yl-search input {
            all: unset; box-sizing: border-box; width: 100%; padding: 8px 10px; border-radius: 9px;
            background: rgba(255,255,255,.08); color: var(--text-primary, #fff); caret-color: var(--accent, #fff); font-size: 13px;
          }
          .yl-search-results { display: flex; flex-direction: column; max-height: 34vh; overflow: auto; }
          .yl-search-results button {
            all: unset; box-sizing: border-box; display: flex; gap: 10px; padding: 6px 8px; border-radius: 8px; cursor: pointer;
            font-size: 13px; color: var(--text-primary, #fff);
          }
          .yl-search-results button:hover, .yl-search-results button.sel { background: rgba(255,255,255,.1); }
          .yl-search-results .t { opacity: .5; font-variant-numeric: tabular-nums; min-width: 34px; }
          .yl-search-results mark { background: var(--accent, #ff3b3b); color: #fff; border-radius: 3px; padding: 0 1px; }
          .yl-search-results .yl-empty { padding: 6px 8px; font-size: 13px; opacity: .5; }
        `;
        document.head.appendChild(st);
    }
    ensureAmBar() {
        if (this.amBar) return this.amBar;
        const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
        const bar = document.createElement('div');
        bar.className = 'yl-bar';
        bar.innerHTML = `
          <button data-act="font-down" title="Smaller text">A&minus;</button>
          <button data-act="font-up" title="Bigger text">A+</button>
          <span class="yl-sep"></span>
          <button data-act="off-down" title="Lyrics earlier ( [ )  -  shift for bigger steps">&minus;</button>
          <button data-act="off-val" class="yl-val" title="Reset sync offset ( \\ )">0.0s</button>
          <button data-act="off-up" title="Lyrics later ( ] )  -  shift for bigger steps">+</button>
          <span class="yl-sep"></span>
          <button data-act="loop" title="Loop the current line (click another line to move the loop)">${ico('<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>')}</button>
          <button data-act="focus" title="Focus mode: dim every line but the current one">${ico('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>')}</button>
          <button data-act="copy" title="Copy lyrics">${ico('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>')}</button>
          <button data-act="more" title="More">${ico('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>')}</button>`;
        bar.addEventListener('click', e => {
            const b = e.target.closest('button[data-act]');
            if (!b) return;
            e.stopPropagation();
            this.onAmBarAction(b.dataset.act, e);
        });
        const jump = document.createElement('button');
        jump.className = 'yl-jump';
        jump.type = 'button';
        jump.textContent = '\u2193 Jump to current line';
        jump.addEventListener('click', e => { e.stopPropagation(); this.jumpAmToCurrentLine(true); jump.classList.remove('show'); });
        this.amBar = bar;
        this.amJump = jump;
        this.ensureAmExtras();
        return bar;
    }
    mountAmBar(host) {
        if (!host || !this.amEl) return;
        if (host.id === 'playerEmbedLyricsContent') {
            // the small card in the right sidebar stays plain: no toolbar, menu, glow or edge fade
            this.amUiEls().forEach(n => n.remove());
            this.amLoop = null;
            this.applyAmFocus();
            return;
        }
        this.installAmBarStyles();
        const bar = this.ensureAmBar();
        const fullscreen = host.id === 'fullLyricsContent';
        this.amJump.textContent = fullscreen ? 'Resume sync' : '\u2193 Jump to current line';
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        host.classList.add('yl-host');
        if (this.amEl.parentElement === host) host.insertBefore(this.amGlow, this.amEl); else host.appendChild(this.amGlow);
        if (fullscreen) {
            this.closeAmMenu();
            bar.remove();
            this.amMenu.remove();
            this.amSearch.classList.remove('open');
            this.amSearch.remove();
        } else {
            host.appendChild(bar);
            host.appendChild(this.amMenu);
            host.appendChild(this.amSearch);
        }
        host.appendChild(this.amJump);
        this.refreshAmBar();
        this.applyAmFocus();
        this.applyAmbient(queue?.[currentTrackIndex]);
    }
    onAmBarAction(act, e) {
        const big = !!e?.shiftKey;
        switch (act) {
            case 'font-down': this.setFontScale((this.amFontScale || 1) - 0.1); break;
            case 'font-up':   this.setFontScale((this.amFontScale || 1) + 0.1); break;
            case 'off-down':  this.nudgeOffset(big ? -500 : -100); break;
            case 'off-up':    this.nudgeOffset(big ? 500 : 100); break;
            case 'off-val':   this.nudgeOffset(0); break;
            case 'loop':      this.toggleLineLoop(); break;
            case 'focus':     this.toggleFocus(); break;
            case 'copy':      this.copyLyrics(); break;
            case 'more':      this.toggleAmMenu(); return;
            case 'search':    if (this.amSearch?.classList.contains('open')) this.closeAmSearch(); else this.openAmSearch(); break;
            case 'spacing':   this.cycleSpacing(); return;
            case 'share':     this.shareLineCard(null); break;
            case 'lrc':       this.exportLrc(); break;
        }
        if (['search', 'share', 'lrc'].includes(act)) this.closeAmMenu();
    }
    refreshAmBar() {
        if (typeof FullLyricsPlayer !== 'undefined') FullLyricsPlayer.syncSettingsLyrics();
        const mini = document.getElementById('playerEmbedLyricsContent');
        if (mini) {
            mini.style.setProperty('--dev-mini-font-scale', this.amFontScale || 1);
            mini.style.setProperty('--dev-mini-line-spacing', this.amSpacing || 1);
            mini.toggleAttribute('data-dev-focus', !!this.amFocus);
        }
        const bar = this.amBar;
        if (!bar) return;
        const v = (this.amOffsetMs || 0) / 1000;
        const val = bar.querySelector('[data-act="off-val"]');
        if (val) val.textContent = `${v > 0 ? '+' : ''}${v.toFixed(1)}s`;
        bar.querySelector('[data-act="loop"]')?.classList.toggle('on', !!this.amLoop);
        bar.querySelector('[data-act="focus"]')?.classList.toggle('on', !!this.amFocus);
        this.amMenu?.querySelector('[data-act="search"]')?.classList.toggle('on', !!this.amSearch?.classList.contains('open'));
        const sl = this.amMenu?.querySelector('.yl-sp-label');
        if (sl) sl.textContent = 'Spacing: ' + ({ 0.6: 'Compact', 1: 'Normal', 1.6: 'Airy' }[this.amSpacing] || 'Normal');
    }
    // pops the toolbar open for a moment (keyboard nudges, toggles) even when the mouse isn't over it
    flashAmBar() {
        const bar = this.amBar;
        if (!bar?.isConnected) return;
        bar.classList.add('show');
        clearTimeout(this.amBarTimer);
        this.amBarTimer = setTimeout(() => { if (!this.amMenu?.classList.contains('open')) bar.classList.remove('show'); }, 2200);
    }
    getAmCurrentLine() {
        const el = this.amEl, root = el?.shadowRoot;
        if (!root || el.cachedIsUnsynced) return null;
        // Several lines can stay highlighted during a duet or an overlap.
        // Follow the same primary line as the renderer, including its lookahead.
        const primary = el.currentPrimaryActiveLine;
        const full = this.isBigAmHost(el.parentElement);
        if (full && el.footerElement?.classList.contains('active')) return null;
        if (primary && root.contains(primary) && primary.classList.contains('lyrics-line') &&
            !(full && primary.classList.contains('lyrics-footer'))) return primary;
        const active = root.querySelector(full ? '.lyrics-line.active:not(.lyrics-footer)' : '.lyrics-line.active');
        if (active) return active;
        const ms = this.getLyricsPlaybackSeconds() * 1000 - (this.amOffsetMs || 0);
        let index = -1;
        for (let i = 0; i < (el.lyrics || []).length; i++) {
            const time = Number(el.lyrics[i].timestamp);
            if (Number.isFinite(time) && time <= ms) index = i;
            else if (Number.isFinite(time) && time > ms) break;
        }
        return index >= 0 ? root.querySelector(`#lyrics-line-${index}`) : null;
    }
    amFollowMargin(height, full = this.isBigAmHost()) {
        // The fullscreen edge fade visually clips lines before the physical edge.
        return full ? height * .08 : Math.min(8, height * .1);
    }
    amFollowBounds(container, line, el = this.amEl) {
        const view = container.getBoundingClientRect();
        const full = !!el?.hasAttribute('data-yl-fullscreen') || this.isBigAmHost(el?.parentElement);
        const rectFor = el => {
            // The native spring can translate a line visually after scrollTop has
            // reached its destination. Use the settled geometry in fullscreen.
            if (full && Number.isFinite(el.offsetTop) && el.offsetHeight > 0) {
                const top = view.top + el.offsetTop - container.scrollTop;
                return { top, bottom: top + el.offsetHeight, height: el.offsetHeight };
            }
            return el.getBoundingClientRect();
        };
        const rect = rectFor(line);
        const margin = this.amFollowMargin(view.height, full);
        const active = el?.shadowRoot?.querySelectorAll?.('.lyrics-line.active') || [];
        let top = rect.top, bottom = rect.bottom;
        for (const other of active) {
            if (full && other.classList.contains('lyrics-footer')) continue;
            const bounds = rectFor(other);
            if (bounds.height <= 0) continue;
            top = Math.min(top, bounds.top); bottom = Math.max(bottom, bounds.bottom);
        }
        // Keep the whole group readable if it fits. Otherwise follow only the
        // primary line so an older highlighted line cannot pull us backwards.
        return bottom - top <= view.height - margin * 2
            ? { top, bottom, height: bottom - top }
            : rect;
    }
    amLineNeedsScroll(container, line) {
        const view = container.getBoundingClientRect();
        return Utils.lyricsBoundsNeedScroll(view, this.amFollowBounds(container, line), this.amFollowMargin(view.height));
    }
    getFullscreenAmScrollTop(container, line, el = this.amEl) {
        const view = container.getBoundingClientRect();
        const bounds = this.amFollowBounds(container, line, el);
        const margin = this.amFollowMargin(view.height, true);
        if (line.classList.contains('lyrics-gap') &&
            !Utils.lyricsBoundsNeedScroll(view, bounds, margin)) return container.scrollTop;

        const height = container.clientHeight || view.height;
        const miniBig = el?.hasAttribute('data-yl-mini-big');
        const embedded = miniBig || el?.parentElement?.id === 'playerEmbedLyricsContent';
        const centeredKaraoke = miniBig && this.karaokeEnabled && container.clientWidth >= 760;
        const topAligned = miniBig && !this.karaokeEnabled;
        const anchor = embedded && !centeredKaraoke ? .36 : .5;
        const lineTop = Number.isFinite(line.offsetTop) && line.offsetHeight > 0
            ? line.offsetTop : container.scrollTop + line.getBoundingClientRect().top - view.top;
        let centered = topAligned ? lineTop - height * .10 :
            Number.isFinite(line.offsetTop) && line.offsetHeight > 0
                ? line.offsetTop + line.offsetHeight / 2 - height * anchor
                : Utils.centeredLyricsTop(container, line) + height * (.5 - anchor);
        if (bounds.height <= view.height - margin * 2) {
            const min = container.scrollTop + bounds.bottom - view.bottom + margin;
            const max = container.scrollTop + bounds.top - view.top - margin;
            centered = Math.max(min, Math.min(max, centered));
        }
        const limit = Number.isFinite(container.scrollHeight) ? container.scrollHeight - height : Infinity;
        return Math.max(0, Math.min(limit, centered));
    }
    scrollAmLineIntoView(container, line, force = false) {
        const el = this.amEl;
        if (!el || !container || !line) return;
        if (!force && (el.isUserScrolling || container.classList.contains('user-scrolling') || Number(el.parentElement?.dataset.followAfter || 0) > Date.now())) return;
        if (force) {
            if (el.parentElement) delete el.parentElement.dataset.followAfter;
            clearTimeout(el.userScrollTimeoutId);
            el.userScrollTimeoutId = undefined;
            if (typeof el.setUserScrolling === 'function') el.setUserScrolling(false);
            else { container.classList.remove('user-scrolling'); el.isUserScrolling = false; }
        }
        const full = this.isBigAmHost(el.parentElement);
        if (el.hasAttribute('data-yl-mini-big')) {
            // The native scroll pipeline is the only owner of the viewport.
            // Resume is explicit; automatic follow must not interrupt browsing.
            if (Number(el.parentElement.dataset.followAfter || 0)>Date.now() || el.isUserScrolling) return;
            const top=this.getFullscreenAmScrollTop(container,line);
            if (Math.abs(container.scrollTop-top)>1 && (force || !el.lineSprings?.size)) {
                el.animateScrollYouLy(-top,force,undefined,line);
            }
            return;
        }
        if (full && el._youtifyFullscreenScroll) {
            const top = this.getFullscreenAmScrollTop(container, line);
            if (Math.abs(container.scrollTop - top) > 1) el.scrollToActiveLineYouLy(line, true);
            return;
        }
        const cr = container.getBoundingClientRect(), lr = line.getBoundingClientRect();
        const bounds = this.amFollowBounds(container, line);
        const margin = this.amFollowMargin(cr.height);
        const preferredPad = typeof el.getScrollPaddingTop === 'function' ? el.getScrollPaddingTop() : 8;
        const pad = Math.max(margin, Math.min(preferredPad, cr.height - margin - bounds.height));
        const top = full ? this.getFullscreenAmScrollTop(container, line)
            : Math.max(0, (Number.isFinite(line.offsetTop) ? line.offsetTop : container.scrollTop + lr.top - cr.top) + bounds.top - lr.top - pad);
        // Move only the viewport. Calling renderer animation helpers here can
        // interfere with the focus/highlight state managed by am-lyrics.
        this.amScrollUntil = Date.now() + 550;
        container.scrollTo({ top, behavior: el.shouldReduceMotion ? 'auto' : 'smooth' });
    }
    // Partial visibility isn't enough: keep the whole current line readable.
    updateAmJump() {
        const el = this.amEl, jump = this.amJump;
        if (!el || !el.isConnected) return;
        if (el.hasAttribute('data-yl-mini-big')) return; // native follow already owns scrolling
        const full = el.parentElement?.id === 'fullLyricsContent' ? el.parentElement : null;
        if (full?.hidden) return;
        const container = el.shadowRoot?.querySelector('.lyrics-container');
        const line = this.getAmCurrentLine();
        const show = !el.cachedIsUnsynced && !!container && !!line && this.amLineNeedsScroll(container, line);
        const browsingFullscreen = full && line && el.isUserScrolling && !el.cachedIsUnsynced;
        jump?.classList.toggle('show', show || Boolean(browsingFullscreen));
        if (show && Date.now() >= Number(el.parentElement?.dataset.followAfter || 0) && Date.now() >= (this.amScrollUntil || 0) && !audio.paused && el.autoScroll !== false && !el.isLoading &&
            !el.isUserScrolling && !el.isClickSeeking && !el.isProgrammaticScroll &&
            !el.lineSprings?.size &&
            !container.classList.contains('user-scrolling')) {
            this.scrollAmLineIntoView(container, line);
        }
    }
    setFontScale(v) {
        this.amFontScale = Math.max(0.7, Math.min(1.8, Math.round(v * 10) / 10));
        try { localStorage.setItem('youtifiy_lyrics_fontscale', String(this.amFontScale)); } catch (e) {}
        const host = this.amEl?.parentElement;
        if (host) { this.styleAmForHost(host); this.jumpAmToCurrentLine(); }
        this.refreshAmBar();
        this.flashAmBar();
    }
    applyAmFocus() {
        if (!this.amEl) return;
        const plain = this.amEl.parentElement?.id === 'playerEmbedLyricsContent' && !this.isBigAmHost();
        this.amEl.toggleAttribute('data-yl-focus', !!this.amFocus && !plain);
        this.amEl.toggleAttribute('data-yl-fade', !!this.amFade && !plain);
    }
    toggleFocus() {
        this.amFocus = !this.amFocus;
        try { localStorage.setItem('youtifiy_lyrics_focus', this.amFocus ? '1' : '0'); } catch (e) {}
        this.applyAmFocus();
        this.refreshAmBar();
    }
    // ---- line loop (practice / replay a favourite line) ----
    setLoopToIndex(i) {
        const l = this.parsedLines?.[i];
        if (!l) return false;
        const next = this.parsedLines[i + 1];
        let end = next ? next.startMs : l.startMs + (l.durMs || 3000);
        if (end - l.startMs < 500) end = l.startMs + Math.max(500, l.durMs || 3000);
        this.amLoop = { start: l.startMs, end, index: i };
        return true;
    }
    setLoopToTs(ts) {
        const lines = this.parsedLines || [];
        let idx = lines.findIndex(l => Math.abs(l.startMs - ts) < 5);
        if (idx < 0) { for (let i = 0; i < lines.length; i++) { if (lines[i].startMs <= ts + 5) idx = i; else break; } }
        if (idx >= 0) this.setLoopToIndex(idx);
        this.refreshAmBar();
    }
    toggleLineLoop() {
        if (this.amLoop) { this.amLoop = null; this.refreshAmBar(); toast('Line loop off'); return; }
        const i = this.currentLineIndex;
        if (!(i >= 0) || !this.setLoopToIndex(i)) { toast('Play a line first, then loop it'); return; }
        this.refreshAmBar();
        toast('Looping this line (click another line to move it)');
    }
    async copyLyrics() {
        const track = queue?.[currentTrackIndex];
        const body = (this.parsedLines || []).map(l => l.text).join('\n');
        if (!body) { toast('No lyrics to copy'); return; }
        const text = track ? `${track.title} - ${track.artist}\n\n${body}` : body;
        try { await navigator.clipboard.writeText(text); toast('Lyrics copied'); }
        catch (e) {
            try {
                const ta = document.createElement('textarea');
                ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
                document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
                toast('Lyrics copied');
            } catch (e2) { toast('Could not copy lyrics'); }
        }
    }

    // ================= more extras: album glow, search, share card, .lrc, tab title =================
    amUiEls() { return [this.amGlow, this.amBar, this.amJump, this.amMenu, this.amSearch].filter(Boolean); }
    setPref(key, on) { try { localStorage.setItem(key, on ? '1' : '0'); } catch (e) {} }
    fmtMs(ms) { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
    safeName(v) { return String(v || 'lyrics').replace(/[\\\/:*?"<>|]+/g, '').trim() || 'lyrics'; }
    downloadBlob(blob, name) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    lineIndexAtMs(ms) {
        const lines = this.parsedLines || [];
        let idx = -1;
        for (let i = 0; i < lines.length; i++) { if (lines[i].startMs <= ms) idx = i; else break; }
        return idx;
    }
    indexAtTs(ts) {
        const lines = this.parsedLines || [];
        let idx = lines.findIndex(l => Math.abs(l.startMs - ts) < 5);
        if (idx < 0) idx = this.lineIndexAtMs(ts + 5);
        return idx >= 0 ? idx : null;
    }
    ensureAmExtras() {
        if (this.amMenu) return;
        const glow = document.createElement('div');
        glow.className = 'yl-glow';

        const menu = document.createElement('div');
        menu.className = 'yl-menu';
        menu.innerHTML = `
          <button data-act="spacing"><span class="yl-sp-label">Spacing: Normal</span></button>
          <button data-act="search"><span>Search lyrics</span><i class="yl-chk"></i></button>
          <hr>
          <button data-act="share"><span>Save line as image</span></button>
          <button data-act="lrc"><span>Export .lrc</span></button>`;
        menu.addEventListener('click', e => {
            const b = e.target.closest('button[data-act]');
            if (!b) return;
            e.stopPropagation();
            this.onAmBarAction(b.dataset.act, e);
        });

        const sp = document.createElement('div');
        sp.className = 'yl-search';
        sp.innerHTML = `<input type="text" placeholder="Search lyrics..." spellcheck="false" autocomplete="off"><div class="yl-search-results"></div>`;
        const inp = sp.querySelector('input');
        inp.addEventListener('input', () => this.runAmSearch(inp.value));
        inp.addEventListener('keydown', e => {
            e.stopPropagation(); // keep the global shortcuts (and the full-screen Esc) out of the way
            if (e.key === 'Escape') { this.closeAmSearch(); }
            else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                const n = this._searchHits.length;
                if (n) { this._searchSel = (this._searchSel + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; this.markAmSearchSel(); }
            } else if (e.key === 'Enter') {
                const i = this._searchHits[this._searchSel];
                if (i != null) this.pickAmSearch(i);
            }
        });
        sp.addEventListener('click', e => {
            e.stopPropagation();
            const b = e.target.closest('button[data-i]');
            if (b) this.pickAmSearch(Number(b.dataset.i));
        });

        this.amGlow = glow; this.amMenu = menu; this.amSearch = sp;
        if (!this._amDocClick) {
            this._amDocClick = true;
            document.addEventListener('click', e => {
                if (!this.amMenu?.classList.contains('open')) return;
                if (e.target.closest?.('.yl-menu, .yl-bar')) return;
                this.closeAmMenu();
            });
        }
    }
    toggleAmMenu() {
        if (!this.amMenu) return;
        const open = this.amMenu.classList.toggle('open');
        this.amBar?.classList.toggle('show', open);
        if (!open) this.flashAmBar();
    }
    closeAmMenu() {
        this.amMenu?.classList.remove('open');
        this.amBar?.classList.remove('show');
    }
    // ---- album glow: soft tint from the cover behind the lyrics ----
    loadImageCors(url) {
        return new Promise(resolve => {
            if (!url) { resolve(null); return; }
            const img = new Image();
            img.crossOrigin = 'anonymous';
            const t = setTimeout(() => resolve(null), 6000);
            img.onload = () => { clearTimeout(t); resolve(img); };
            img.onerror = () => { clearTimeout(t); resolve(null); };
            img.src = url;
        });
    }
    async dominantColor(url) {
        if (!this._colorCache) this._colorCache = new Map();
        if (this._colorCache.has(url)) return this._colorCache.get(url);
        let out = null;
        const img = await this.loadImageCors(url);
        if (img) {
            try {
                const c = document.createElement('canvas'); c.width = c.height = 24;
                const x = c.getContext('2d', { willReadFrequently: true });
                x.drawImage(img, 0, 0, 24, 24);
                const d = x.getImageData(0, 0, 24, 24).data;
                let r = 0, g = 0, b = 0, w = 0;
                for (let i = 0; i < d.length; i += 4) {
                    const R = d[i], G = d[i + 1], B = d[i + 2];
                    const mx = Math.max(R, G, B), mn = Math.min(R, G, B);
                    const lum = (R + G + B) / 3;
                    if (lum < 25 || lum > 235) continue;
                    const sat = (mx - mn) / (mx || 1);
                    const wt = 0.15 + sat * sat * 3;
                    r += R * wt; g += G * wt; b += B * wt; w += wt;
                }
                if (w) out = [Math.round(r / w), Math.round(g / w), Math.round(b / w)];
            } catch (e) { out = null; }
        }
        this._colorCache.set(url, out);
        return out;
    }
    async applyAmbient(track) {
        const glow = this.amGlow;
        if (!glow) return;
        const token = this._glowToken = (this._glowToken || 0) + 1;
        glow.style.opacity = '0';
        const host = this.amEl?.parentElement?.id;
        if (!this.amAmbient || !track?.albumArt || host === 'playerEmbedLyricsContent' || host === 'fullLyricsContent') return;
        const rgb = await this.dominantColor(track.albumArt);
        if (token !== this._glowToken || !rgb) return;
        const c = `${rgb[0]},${rgb[1]},${rgb[2]}`;
        glow.style.background = `radial-gradient(130% 90% at 50% -10%, rgba(${c},.42), rgba(${c},.12) 45%, transparent 75%)`;
        glow.style.opacity = '1';
    }
    // ---- search ----
    openAmSearch() {
        if (!(this.parsedLines || []).length) { toast('No synced lyrics to search'); return; }
        const inp = this.amSearch.querySelector('input');
        this.amSearch.classList.add('open');
        inp.value = '';
        this.runAmSearch('');
        this.refreshAmBar();
        setTimeout(() => inp.focus(), 30);
    }
    closeAmSearch() { this.amSearch?.classList.remove('open'); this.refreshAmBar(); }
    markAmSearchSel() {
        this.amSearch?.querySelectorAll('.yl-search-results button').forEach((b, i) => b.classList.toggle('sel', i === this._searchSel));
    }
    runAmSearch(q) {
        const box = this.amSearch.querySelector('.yl-search-results');
        box.textContent = '';
        this._searchHits = []; this._searchSel = 0;
        const norm = v => String(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        const nq = norm(q).trim();
        if (!nq) return;
        const lines = this.parsedLines || [];
        for (let i = 0; i < lines.length && this._searchHits.length < 8; i++) {
            const text = lines[i].text;
            const nt = norm(text);
            const mi = nt.indexOf(nq);
            if (mi < 0) continue;
            this._searchHits.push(i);
            const b = document.createElement('button');
            b.type = 'button'; b.dataset.i = String(i);
            const t = document.createElement('span'); t.className = 't'; t.textContent = this.fmtMs(lines[i].startMs);
            const tx = document.createElement('span');
            if (nt.length === text.length) {
                const m = document.createElement('mark'); m.textContent = text.slice(mi, mi + nq.length);
                tx.append(text.slice(0, mi), m, text.slice(mi + nq.length));
            } else tx.textContent = text;
            b.append(t, tx);
            box.appendChild(b);
        }
        if (!this._searchHits.length) { const e = document.createElement('div'); e.className = 'yl-empty'; e.textContent = 'No matches'; box.appendChild(e); }
        this.markAmSearchSel();
    }
    pickAmSearch(i) {
        const l = this.parsedLines?.[i];
        if (!l) return;
        audio.currentTime = (l.startMs + (this.amOffsetMs || 0)) / 1000;
        this.closeAmSearch();
        setTimeout(() => this.jumpAmToCurrentLine(true), 250);
    }
    // ---- export synced lyrics as .lrc (timestamps include your sync offset) ----
    exportLrc() {
        const lines = this.parsedLines || [];
        const track = queue?.[currentTrackIndex];
        if (!lines.length || !track) { toast('No synced lyrics to export'); return; }
        const off = this.amOffsetMs || 0;
        const stamp = ms => {
            ms = Math.max(0, Math.round(ms));
            const m = Math.floor(ms / 60000), sec = Math.floor((ms % 60000) / 1000), cs = Math.floor((ms % 1000) / 10);
            return `[${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(cs).padStart(2, '0')}]`;
        };
        const head = [`[ti:${track.title || ''}]`, `[ar:${track.artist || ''}]`, track.album ? `[al:${track.album}]` : null, '[by:Youtify]'].filter(Boolean);
        const text = head.concat(lines.map(l => `${stamp(l.startMs + off)}${l.text}`)).join('\n') + '\n';
        this.downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), `${this.safeName(track.artist)} - ${this.safeName(track.title)}.lrc`);
        toast('Saved .lrc');
    }
    // ---- line card: lyric on a blurred cover background, saved as a png ----
    async shareLineCard(idx, selectedLine = null) {
        const lines = this.parsedLines || [];
        const track = queue?.[currentTrackIndex];
        if (!selectedLine && idx == null) idx = this.lineIndexAtMs(audio.currentTime * 1000 - (this.amOffsetMs || 0));
        const line = selectedLine || lines[idx];
        if (!line || !track) { toast('Play a line first'); return; }
        toast('Making line card...');
        const W = 1080, H = 1350, pad = 96, art = 200;
        const font = getComputedStyle(document.body).fontFamily || 'sans-serif';
        const img = await this.loadImageCors(track.albumArt);
        const rgb = (await this.dominantColor(track.albumArt)) || [90, 90, 110];
        const fit = (x, text, maxW) => { let t = String(text || ''); while (t.length > 1 && x.measureText(t).width > maxW) t = t.slice(0, -2) + '\u2026'; return t; };
        const wrap = (x, text, maxW) => {
            const out = []; let cur = '';
            for (const w of String(text).split(/\s+/)) {
                const test = cur ? cur + ' ' + w : w;
                if (cur && x.measureText(test).width > maxW) { out.push(cur); cur = w; } else cur = test;
            }
            if (cur) out.push(cur);
            return out;
        };
        const render = useImg => {
            const c = document.createElement('canvas'); c.width = W; c.height = H;
            const x = c.getContext('2d');
            x.fillStyle = `rgb(${rgb.map(v => Math.round(v * 0.35)).join(',')})`; x.fillRect(0, 0, W, H);
            if (useImg && img) {
                try {
                    x.save(); x.filter = 'blur(48px) brightness(.75) saturate(1.2)';
                    const sc = Math.max(W / img.width, H / img.height) * 1.25, w = img.width * sc, h = img.height * sc;
                    x.drawImage(img, (W - w) / 2, (H - h) / 2, w, h); x.restore();
                } catch (e) {}
            }
            const g = x.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, 'rgba(0,0,0,.25)'); g.addColorStop(1, 'rgba(0,0,0,.7)');
            x.fillStyle = g; x.fillRect(0, 0, W, H);
            let textX = pad;
            if (useImg && img) {
                x.save(); x.beginPath();
                if (x.roundRect) x.roundRect(pad, pad, art, art, 26); else x.rect(pad, pad, art, art);
                x.clip(); x.drawImage(img, pad, pad, art, art); x.restore();
                textX = pad + art + 36;
            }
            x.textBaseline = 'top'; x.fillStyle = '#fff';
            x.font = `700 44px ${font}`; x.fillText(fit(x, track.title, W - textX - pad), textX, pad + 40);
            x.globalAlpha = 0.7; x.font = `500 34px ${font}`; x.fillText(fit(x, track.artist, W - textX - pad), textX, pad + 100); x.globalAlpha = 1;
            const top = pad + art + 80, availH = H - pad - 90 - top, maxW = W - pad * 2;
            let fs = 100, rows = [];
            for (; fs >= 40; fs -= 4) { x.font = `800 ${fs}px ${font}`; rows = wrap(x, line.text, maxW); if (rows.length * fs * 1.2 <= availH) break; }
            const th = rows.length * fs * 1.2;
            let y = top + Math.max(0, (availH - th) / 2);
            x.font = `800 ${fs}px ${font}`;
            for (const r of rows) { x.fillText(r, pad, y); y += fs * 1.2; }
            x.globalAlpha = 0.45; x.font = `600 30px ${font}`; x.fillText('Youtify', pad, H - pad - 30); x.globalAlpha = 1;
            return c;
        };
        let blob = null;
        try { blob = await new Promise(r => render(true).toBlob(r, 'image/png')); } catch (e) { blob = null; }
        if (!blob) { try { blob = await new Promise(r => render(false).toBlob(r, 'image/png')); } catch (e) { blob = null; } }
        if (!blob) { toast('Could not make the line card'); return; }
        this.downloadBlob(blob, `${this.safeName(track.title)} - lyric.png`);
        toast('Line card saved');
    }

    // ---- line spacing (menu cycles compact / normal / airy) ----
    cycleSpacing() {
        const vals = [0.6, 1, 1.6];
        this.setSpacing(vals[(vals.indexOf(this.amSpacing) + 1) % vals.length]);
    }
    setSpacing(spacing) {
        this.amSpacing = spacing;
        try { localStorage.setItem('youtifiy_lyrics_spacing', String(this.amSpacing)); } catch (e) {}
        const host = this.amEl?.parentElement;
        if (host) { this.styleAmForHost(host); this.jumpAmToCurrentLine(); }
        this.refreshAmBar();
    }

    // am-lyrics lines -> the app's own {text,startMs,durMs} shape (used by PiP / seek / current line)
    amLinesToParsed(lines) {
        return lines.filter(line => line).map(line => {
            const text = (Array.isArray(line.text) ? line.text.map(word => word?.text || '').join('') : String(line.text || '')).replace(/\s+/g, ' ').trim();
            const startMs = Number(line.timestamp);
            if (!text || !Number.isFinite(startMs) || startMs < 0) return null;
            const endMs = Number(line.endtime);
            return { text, startMs, durMs: Number.isFinite(endMs) && endMs > startMs ? endMs - startMs : 3000 };
        }).filter(Boolean).sort((a, b) => a.startMs - b.startMs).map((line, index) => ({ ...line, index }));
    }

    getAmHost() {
        const vis = el => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
        const full = document.getElementById('fullLyricsContent');
        const embed = document.getElementById('playerEmbedLyricsContent');
        const panel = document.getElementById('lyricsContent');
        let fullOpen = false;
        try { fullOpen = FullLyricsPlayer.isOpen(); } catch (e) {}
        if (fullOpen && full) return full;
        if (vis(embed)) return embed;
        if (vis(panel)) return panel;
        return panel || embed || full;
    }
    placeAm() {
        if (!this.amActive || !this.amEl) return;
        const host = this.getAmHost();
        if (!host || this.amEl.parentElement === host) return;
        this.styleAmForHost(host);
        host.textContent = '';
        const el = this.amEl;
        this._lastAmT = null;
        const moving = el.isConnected && !el.isLoading && Array.isArray(el.lyrics) && el.lyrics.length > 0;
        if (moving) el.__amMoving = true;
        try { host.appendChild(el); } finally { el.__amMoving = false; }
        // Install before the first paint, including while a new song is loading.
        this.hideAmChrome();
        this.mountAmBar(host);
        if (moving) { this.restoreAmAfterMove(); this.jumpAmToCurrentLine(); return; }
        // moving <am-lyrics> reconnects it, which refetches + resets scroll to the top
        // and it never re-centers on the current line, so do that ourselves
        this.jumpAmToCurrentLine();
    }
    async jumpAmToCurrentLine(force = false, layoutChanged = false) {
        const el = this.amEl;
        if (!el || el.cachedIsUnsynced) return;
        const token = this._amJumpToken = (this._amJumpToken || 0) + 1;
        const trackKey = this.amTrackKey;
        const stale = () => token !== this._amJumpToken || trackKey !== this.amTrackKey || !this.amActive || this.amEl !== el || !el.isConnected;
        // wait for the reconnect refetch to finish rendering
        const t0 = Date.now();
        while (Date.now() - t0 < 8000) {
            if (stale()) return;
            if (!el.isLoading && Array.isArray(el.lyrics) && el.lyrics.length && el.shadowRoot?.querySelector('.lyrics-line')) break;
            await new Promise(r => setTimeout(r, 50));
        }
        if (stale()) return;
        try { await el.updateComplete; } catch (e) {}
        let firstSnap = true;
        const snap = () => {
            if (stale() || el.cachedIsUnsynced) return;
            const root = el.shadowRoot;
            const container = root?.querySelector('.lyrics-container');
            if (!container) return;
            const line = this.getAmCurrentLine();
            const fullscreen = this.isBigAmHost(el.parentElement);
            // Layout changes can retarget a running fullscreen spring after reflow.
            if (!force && !(fullscreen && layoutChanged) &&
                (el.lineSprings?.size || (!fullscreen && el.isProgrammaticScroll))) return;
            if (fullscreen && !container.clientHeight) return;
            if (line && (fullscreen || (force && firstSnap) || this.amLineNeedsScroll(container, line))) {
                this.scrollAmLineIntoView(container, line, force && firstSnap); firstSnap = false;
            }
        };
        if (this.isBigAmHost(el.parentElement)) {
            requestAnimationFrame(snap);
            return;
        }
        // am-lyrics resets scrollTop itself right after load, so snap a few times
        requestAnimationFrame(() => requestAnimationFrame(snap));
        setTimeout(snap, 150);
        setTimeout(snap, 400);
    }
    isBigAmHost(host = this.amEl?.parentElement) {
        return host?.id === 'fullLyricsContent' || (host?.id === 'playerEmbedLyricsContent' && host.hasAttribute('data-dev-big-lyrics'));
    }
    styleAmForHost(host) {
        const fullScreen = this.isBigAmHost(host);
        const embedded = host.id === 'playerEmbedLyricsContent';
        const baseSize = fullScreen ? 'var(--full-lyrics-size, 34px)' : embedded ? 'clamp(15px, 4.6cqi, 20px)' : '20px';
        const plainPanel = embedded && !fullScreen;
        const size = `calc(${baseSize} * ${plainPanel ? 1 : (this.amFontScale || 1)})`;
        const spacing = `calc(${fullScreen ? 'clamp(12 * var(--full-lyrics-unit, 1px), 2.5dvh, 26 * var(--full-lyrics-unit, 1px))' : '10px'} * ${plainPanel ? 1 : (this.amSpacing || 1)})`;
        const style = this.amEl.style;
        this.amEl.toggleAttribute('data-yl-fullscreen', fullScreen);
        this.amEl.toggleAttribute('data-yl-mini-big', fullScreen && embedded);
        this.amEl.autoScroll = !(fullScreen && embedded && Number(host.dataset.followAfter || 0)>Date.now());
        this._miniNativeTarget = null;
        const ink = fullScreen ? 'var(--full-lyrics-ink, #fff)' : embedded ? 'var(--mini-ink)' : 'var(--text-primary, #ffffff)';
        const muted = fullScreen ? (embedded ? 'color-mix(in srgb, var(--full-lyrics-ink, #fff) 68%, transparent)' : 'color-mix(in srgb, var(--full-lyrics-ink, #fff) 40%, transparent)') : embedded ? 'var(--mini-muted)' : 'var(--text-secondary, #a0a0a0)';
        this.amEl.fontFamily = fullScreen ? 'inherit' :
            getComputedStyle(host).fontFamily || getComputedStyle(document.body).fontFamily || 'inherit';
        // Keep the word-wipe contrast explicit: pending words use muted text,
        // while the sung portion uses the readable primary text colour.
        style.setProperty('--am-lyrics-highlight-color', ink);
        style.setProperty('--lyplus-text-primary', ink);
        style.setProperty('--lyplus-text-secondary', muted);
        style.setProperty('--word-inactive-color', muted);
        style.setProperty('--word-wipe-color', ink);
        style.setProperty('--lyplus-font-size-base', size);
        style.setProperty('--am-lyrics-compact-font-size', size);
        style.setProperty('--am-lyrics-wide-font-size', size);
        style.setProperty('--am-lyrics-line-spacing', spacing);
        style.setProperty('--am-lyrics-compact-line-spacing', spacing);
        style.setProperty('--am-lyrics-wide-line-spacing', spacing);
        style.setProperty('--am-lyrics-inline-padding', fullScreen ? '0px' : '4px');
        style.setProperty('--lyrics-scroll-padding-top', fullScreen ? '50%' : '8px');
        if (fullScreen) this.installFullscreenAmScroll();
        style.setProperty('--am-lyrics-highlight-radius', '7px');
        style.setProperty('--am-lyrics-highlight-surface', fullScreen || embedded ? 'transparent' : 'rgba(var(--shadow-glow, 255,255,255), 0.12)');
    }
    installFullscreenAmScroll() {
        const el = this.amEl;
        if (el._youtifyFullscreenScroll || typeof el.animateScrollYouLy !== 'function' ||
            typeof el.scrollToActiveLineYouLy !== 'function') return;
        const animate = el.animateScrollYouLy.bind(el);
        el._youtifyFullscreenScroll = true;
        // am-lyrics 1.8.7 sends lyric, gap, and footer motion through this method.
        // Keep one scroll engine so the footer can't compete with the active line.
        el.animateScrollYouLy = (offset, force, duration, line) => {
            if (!this.isBigAmHost(el.parentElement) || this.amEl !== el) {
                return animate(offset, force, duration, line);
            }
            const container = el.lyricsContainer;
            if (!container?.clientHeight) {
                el.pendingLayoutOffsets?.clear();
                return;
            }
            // The previous override returned before the native engine could
            // consume pendingLayoutOffsets. That leaves layout work queued
            // indefinitely and repeatedly invokes the scroll path.
            if (el.hasAttribute('data-yl-mini-big')) {
                const browsing = Number(el.parentElement.dataset.followAfter || 0) > Date.now() || el.isUserScrolling;
                const pending = el.pendingLayoutOffsets?.size || 0;
                const validLine = line && !line.classList.contains('lyrics-footer') && !el.footerElement?.classList.contains('active');
                if (browsing || !validLine) {
                    el.pendingLayoutOffsets?.clear();
                    return;
                }
                const last = this._miniNativeTarget;
                // Skip duplicate geometry reads while an existing native spring
                // already targets this line. A changed layout must still flush.
                if (!pending && last?.el === el && last.line === line && el.lineSprings?.size) return;
                const top = this.getFullscreenAmScrollTop(container, line);
                if (!pending && last?.el === el && last.line === line &&
                    Math.abs(last.top-top)<1 && Math.abs(container.scrollTop-top)<1) return;
                this._miniNativeTarget = {el,line,top};
                // Let the original renderer consume its offsets and run its
                // native staggered line animations. No competing smooth scroll.
                return animate(-top, force, duration, line);
            }
            const follow = line && !el.isUserScrolling && !line.classList.contains('lyrics-footer') &&
                !el.footerElement?.classList.contains('active');
            const top = follow ? this.getFullscreenAmScrollTop(container, line) : container.scrollTop;
            return animate(-top, force, duration, line);
        };
    }
    setKaraokeEnabled(enabled) {
        this.karaokeEnabled = enabled;
        try { localStorage.setItem('youtify.dev.karaoke', enabled ? '1' : '0'); } catch (e) {}
        if (enabled) this.handleTimeUpdate();
        else this.clearKaraoke();
        const el = this.amEl;
        if (el?.hasAttribute('data-yl-mini-big') && !el.isUserScrolling &&
            Number(el.parentElement?.dataset.followAfter || 0) <= Date.now()) {
            this._miniNativeTarget = null;
            el.cancelLineScrollAnimation?.();
            this.jumpAmToCurrentLine(false, true);
        }
    }

    clearKaraoke() {
        this.karaoke?.dispose();
        this.karaoke = null;
    }

    exitAm() {
        this.setMiniLyricsCredit('');
        this.clearKaraoke();
        const el = this.amEl;
        el?.fetchAbortController?.abort();
        // Dispose between songs instead of reconnecting a renderer whose
        // word animations, primary line and footer still belong to the old one.
        this.amEl = null;
        this._amJumpToken = (this._amJumpToken || 0) + 1;
        this._lastAmT = null;
        this.amWordTimingStates = new WeakMap();
        this.amWordTimingScope = null;
        this._miniNativeTarget = null;
        this._miniClock = null;
        this._miniWordClock = null;
        clearTimeout(this.amBarTimer);
        this.amScrollUntil = 0;
        this.amLoop = null;
        this.amUiEls().forEach(n => n.remove());
        const wasConnected = !!el?.isConnected;
        this.amActive = false;
        this.amTrackKey = null;
        this.amToken++;
        if (wasConnected) {
            const host = el.parentElement;
            el.remove();
            if (host) {
                host.textContent = ''; host.scrollTop = 0; delete host.dataset.followAfter;
                if (host.id === 'playerEmbedLyricsContent') {
                    const resume = document.getElementById('miniBigLyricsResume');
                    if (resume) resume.hidden = true;
                }
            }
        }
    }

    syncAmWordTiming(mediaTimeMs, force = false, el = this.amEl, clock = this) {
        // The pinned am-lyrics 1.8.7 renderer starts word effects on the browser
        // timeline at 1x. Its WeakMaps distinguish media-timed effects from UI
        // animations: never change scroll springs, focus, or highlight classes.
        const container = el?.lyricsContainer ?? el?.shadowRoot?.querySelector('.lyrics-container');
        if (!container?.getAnimations || el.cachedIsUnsynced || el.rewindingLines?.size) return;
        const timing = el.constructor;
        const speed = Number(audio.playbackRate);
        const rate = audio.paused || audio.ended ? 0 : Number.isFinite(speed) && speed > 0 ? speed : 1;
        const states = clock.amWordTimingStates ||= new WeakMap();
        const fullscreen = el.parentElement?.id === 'fullLyricsContent';
        const mini = el.hasAttribute('data-yl-mini-big');
        const indexed = Array.isArray(el.activeLineIndices) && typeof el._getLineElement === 'function';
        const scoped = mini || (fullscreen && indexed);
        // Word animations run on the browser clock between timing corrections.
        if (mini) {
            const now = performance.now(), last = clock._miniWordClock;
            if (!force && last?.el === el && last.rate === rate && now - last.at < 80 &&
                Math.abs(mediaTimeMs - last.media - (now - last.at) * rate) < 180) return;
            clock._miniWordClock = {el,rate,at:now,media:mediaTimeMs};
        }
        let scope = clock.amWordTimingScope;
        let animations;
        if (scoped) {
            if (scope?.el !== el || scope.container !== container || scope.lines !== el.cachedLineArray) {
                scope = clock.amWordTimingScope = { el, container, lines: el.cachedLineArray, running: new Set() };
            }
            const active = new Set(indexed ? el.activeLineIndices.map(index => el._getLineElement(index)) : container.querySelectorAll('.lyrics-line.active'));
            if (mini && el.currentPrimaryActiveLine) active.add(el.currentPrimaryActiveLine);
            for (const line of el.preActiveLineElements ?? []) active.add(line);
            animations = new Set(scope.running);
            for (const line of active) {
                for (const animation of line?.getAnimations({ subtree: true }) ?? []) animations.add(animation);
            }
            scope.running.clear();
        } else {
            clock.amWordTimingScope = null;
            animations = container.getAnimations({ subtree: true });
        }
        for (const animation of animations) {
            if (animation.playState === 'idle') continue;
            const target = animation.effect?.target;
            if (scoped && (target?.nodeType !== 1 || !container.contains(target))) continue;
            let epoch = timing.wipeClocks?.get(animation) ?? timing.normalRiseClocks?.get(animation);
            if (epoch === undefined) {
                const char = target?.classList?.contains('char-motion') ? target.querySelector('.char') : target;
                const motion = char && timing.characterAnimations?.get(char);
                if (motion?.animation === animation) epoch = motion.start;
                else if (motion && animation.animationName === 'char-glow') epoch = motion.start + motion.glowEpoch;
            }
            if (!Number.isFinite(epoch) || typeof animation.updatePlaybackRate !== 'function') continue;
            const end = Number(animation.effect?.getComputedTiming().endTime);
            if (!Number.isFinite(end) || end <= 0) continue;
            // Prepared words use negative time to wait before their fill.
            // Clamping to zero starts them early and makes drift correction
            // repeatedly rewind the fill until the word actually starts.
            const position = Math.min(mediaTimeMs - epoch, end);
            const previous = states.get(animation);
            const changed = !previous || previous.rate !== rate || previous.epoch !== epoch;
            if (animation.playbackRate !== rate) animation.updatePlaybackRate(rate);
            // Set the clock on creation, speed changes and seeks. Let the
            // browser run smoothly between updates instead of restarting it
            // every frame; only correct genuine drift (e.g. buffering).
            if (changed || Math.abs(Number(animation.currentTime) - position) > 80) animation.currentTime = position;
            if (changed) states.set(animation, { rate, epoch });
            // A word's rise can finish after its line loses focus.
            if (scoped && position < end) scope.running.add(animation);
        }
    }

    handleTimeUpdate(force = true) {
        const seconds = this.getLyricsPlaybackSeconds();
        const off = this.hasSyncedLyrics() ? (this.amOffsetMs || 0) : 0;
        const el = this.amEl;
        const mini = !!el?.hasAttribute('data-yl-mini-big');
        const stage = mini ? el.parentElement?.closest('#playerEmbedStage') : null;
        const lyricsHidden = (el?.parentElement?.id === 'fullLyricsContent' && el.parentElement.hidden) ||
            (mini && (stage?.classList.contains('flipped') || stage?.classList.contains('show-queue') || stage?.closest('[data-dev-removed]')));
        if (this.amActive && el?.isConnected && !lyricsHidden) {
            const t = Math.max(0, Math.round(seconds * 1000 - off));
            // Coalesce the player progress loop and lyric RAF into one mini clock.
            if (mini && !force) {
                const now = performance.now(), last = this._miniClock;
                if (last?.el === el && now - last.at < 30) return;
                this._miniClock = {el,at:now};
            }
            if (t !== this._lastAmT) {
                const wasOnFullscreenFooter = el.parentElement?.id === 'fullLyricsContent' &&
                    el.footerElement?.classList.contains('active');
                this._lastAmT = t;
                el.currentTime = t;
                // The renderer checks its footer before clearing it on a backwards seek.
                if (wasOnFullscreenFooter && !el.footerElement?.classList.contains('active')) this.jumpAmToCurrentLine();
            }
            if (this.karaokeEnabled && el.shadowRoot) {
                if (this.karaoke?.el !== el) {
                    this.clearKaraoke();
                    this.karaoke = new YoutifyKaraoke(el);
                }
                this.karaoke.update(t, !force && !audio.paused && !audio.seeking);
            }
            this.syncAmWordTiming(t, force);
        }
        if (this.amLoop && this.currentSource === 'amlyrics' && !audio.paused) {
            const lms = seconds * 1000 - off;
            if (lms >= this.amLoop.end) {
                if (lms - this.amLoop.end < 1500) audio.currentTime = (this.amLoop.start + off) / 1000;
                else { this.amLoop = null; this.refreshAmBar(); toast('Line loop off'); } // user seeked far away
            }
        }
        if (!this.isOpen || !this.parsedLines?.length || !this.hasSyncedLyrics()) return;
        const ms = seconds * 1000 - off;
        // Find the latest timestamp, including after backwards seeks and before verse one.
        let low = 0, high = this.parsedLines.length - 1, newIndex = -1;
        while (low <= high) {
            const mid = (low + high) >>> 1;
            if (this.parsedLines[mid].startMs <= ms) { newIndex = mid; low = mid + 1; }
            else high = mid - 1;
        }
        if (newIndex !== this.currentLineIndex) this.highlightLine(newIndex);
    }

    highlightLine(index) {
        if (this.currentSource === 'amlyrics') { this.currentLineIndex = index; return; }
        if (!this.hasSyncedLyrics()) return;
        const allLines = document.querySelectorAll('.lyrics-line');
        allLines.forEach(el => {
            const lineIndex = Number(el.dataset.index);
            el.classList.remove('active', 'passed');
            if (Number.isFinite(lineIndex) && lineIndex < index) {
                el.classList.add('passed');
            }
        });
        // Explicitly handle every lyrics scrolling container.
        const containers = [
            document.getElementById('lyricsContent'),
            document.getElementById('fullLyricsContent'),
            document.getElementById('playerEmbedLyricsContent')
        ].filter(Boolean);
        containers.forEach(container => {
            const line = container.querySelector(
                `.lyrics-line[data-index="${index}"]`
            );
            if (!line) return;
            line.classList.add('active');
            if (!container.getClientRects().length || Number(container.dataset.followAfter) > Date.now() || container.querySelector('.lyrics-find')?.value) return;
            container.scrollTo({
                top: Utils.centeredLyricsTop(container, line, container.id === 'playerEmbedLyricsContent' && container.hasAttribute('data-dev-big-lyrics') && !this.karaokeEnabled),
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
            });
        });
        this.currentLineIndex = index;
    }
    filterLyrics(input) {
        const host = input.closest('#lyricsContent, #fullLyricsContent, #playerEmbedLyricsContent');
        if (!host) return;
        const query = input.value.trim().toLocaleLowerCase();
        let found = 0;
        host.querySelectorAll('.lyrics-line').forEach(line => {
            line.hidden = !!query && !line.textContent.toLocaleLowerCase().includes(query);
            if (!line.hidden) found++;
        });
        let status = host.querySelector('.lyrics-search-status');
        if (!status) {
            status = document.createElement('div'); status.className = 'lyrics-search-status';
            status.setAttribute('role', 'status'); host.querySelector('.lyrics-tools').after(status);
        }
        status.textContent = query ? `${found} matching line${found === 1 ? '' : 's'}` : '';
    }
    seekToLine(index) {
        if (!this.parsedLines[index] || !this.hasSyncedLyrics()) return;
        const seconds = (this.parsedLines[index].startMs + (this.amOffsetMs || 0)) / 1000;
        if (!Number.isFinite(seconds)) return;
        audio.currentTime = Math.max(0, Number.isFinite(audio.duration) ? Math.min(seconds, audio.duration) : seconds);
        this.highlightLine(index);
    }
    updateFetchButtonVisibility() {
        // Hide the manual "Fetch" button once we actually have lyrics loaded for
        // the current track (from cache, IndexedDB, or a completed API fetch);
        // show it whenever there's nothing to display yet so the user can
        // trigger a lookup.
        const hasLyrics = !!(this.parsedLines && this.parsedLines.length);
        document.querySelectorAll('.lyrics-fetch-btn').forEach(btn => {
            btn.style.display = '';
            btn.disabled = this.isFetching;
            const label = this.isFetching ? 'Loading lyrics…' : hasLyrics ? 'Refresh lyrics' : 'Find lyrics';
            const text = btn.querySelector?.('[data-lyrics-fetch-label]');
            if (text) {
                text.textContent = label;
            }
            if (btn.hasAttribute('data-icon-only')) {
                btn.title = label;
                btn.setAttribute('aria-label', label);
            } else if (!text) {
                btn.textContent = this.isFetching ? 'Loading…' : hasLyrics ? '↻ Refresh' : '↻ Find lyrics';
            }
            btn.setAttribute('aria-busy', String(this.isFetching));
        });
        if (typeof FullLyricsPlayer !== 'undefined') FullLyricsPlayer.syncSettingsLyrics();
    }
    showLoading(msg = 'Loading lyrics...') {
        const c = document.getElementById('lyricsContent');
        if (c) c.innerHTML = `<div class="lyrics-loading"><div class="lyrics-spinner"></div><div>${msg}</div></div>`;
        // Hide the fetch button while a request is already in flight so it
        // can't be clicked again mid-fetch.
        document.querySelectorAll('.lyrics-fetch-btn').forEach(btn => { btn.style.display = 'none'; });
    }
    showEmpty() {
        const c = document.getElementById('lyricsContent');
        if (c) c.innerHTML = `<div class="lyrics-empty"><div class="lyrics-empty-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg></div><div>Use Find lyrics to load this song’s lyrics.</div></div>`;
        this.updateFetchButtonVisibility();
    }
    showNotFound(msg = 'No lyrics found') {
        const c = document.getElementById('lyricsContent');
        if (!c) return;
        const limited = this.spotifyErr?.includes('429') && this.geniusErr?.includes('429');
        c.innerHTML = limited
            ? `<div class="lyrics-not-found"><div class="lyrics-empty-icon" style="color:#FF0000;">⚠</div><div>Rate Limited!</div><div style="font-size:12px;margin-top:8px;opacity:0.7;">You're being rate limited or you're out of requests for the month.</div></div>`
            : `<div class="lyrics-not-found"><div class="lyrics-empty-icon">😕</div><div>${msg}</div><div style="font-size:12px;margin-top:8px;opacity:0.7;">Tried am-lyrics, Spotify, Musix and Genius</div></div>`;
        this.updateFetchButtonVisibility();
    }
    showError(title, msg) {
        const c = document.getElementById('lyricsContent');
        if (c) c.innerHTML = `<div class="lyrics-error"><div class="lyrics-empty-icon">⚠️</div><div style="font-weight:600;margin-bottom:8px;">${this.escapeHtml(title)}</div><div style="font-size:13px;margin-bottom:16px;">${this.escapeHtml(msg)}</div><button class="btn secondary" onclick="lyricsManager.retry()" style="font-size:12px;">🔄 Retry</button></div>`;
        this.updateFetchButtonVisibility();
    }
    retry() { const t = queue[currentTrackIndex]; if (t) this.fetchLyrics(t); }
    escapeHtml(text) { return Utils.escapeHtml(typeof text === 'string' ? text : ''); }
    setApiKey(key) { this.apiKey = key; localStorage.setItem('youtifiy_lyrics_key', key); notifyKeysChanged(); }
    getApiKey() { return this.apiKey; }
    clearCache() { this.cache.clear(); toast('Memory cache cleared'); }
}

// ============================================================================
// LYRICS SETTINGS UI
// ============================================================================

function addLyricsSettings() {
  const section = document.getElementById('trackManagementSection');
  const container = section?.parentNode || document.querySelector('#settingsModal .settings-dialog');
  if (!container) return;
  document.getElementById('lyricsSettingsSection')?.remove();
  const settings = document.createElement('div');
  settings.id = 'lyricsSettingsSection';
  settings.className = 'settings-section';
  settings.innerHTML = '';
  if (!settings.innerHTML.trim()) return;
  container.insertBefore(settings, section || null);
  const keyInput = settings.querySelector('#lyricsApiKey');
  if (keyInput) keyInput.value = lyricsManager ? lyricsManager.getApiKey() : '';
}

function saveLyricsKey() {
  const key = document.getElementById('lyricsApiKey').value.trim();
  if (!key) { toast('Please enter an API key'); return; }
  if (lyricsManager) { lyricsManager.setApiKey(key); toast('API key saved for both Spotify and Genius'); }
}

async function testLyricsKey() {
  if (!lyricsManager) return;
  const key = document.getElementById('lyricsApiKey').value.trim();
  if (!key) { toast('Please enter an API key first'); return; }
  lyricsManager.setApiKey(key);
  toast('Testing both APIs...');
  const results = [];
  try {
    const r = await lyricsManager.makeApiRequest('https://spotify-scraper.p.rapidapi.com/v1/search?term=Bohemian%20Rhapsody%20Queen&type=track','spotify-scraper.p.rapidapi.com');
    if (r?.tracks?.items?.length > 0) {
      results.push('✅ Spotify Search');
      const lyr = await lyricsManager.makeApiRequest(`https://spotify-scraper.p.rapidapi.com/v1/track/lyrics?trackId=${r.tracks.items[0].id}&format=json`,'spotify-scraper.p.rapidapi.com');
      results.push(Array.isArray(lyr) && lyr.length > 0 ? '✅ Spotify Lyrics' : '⚠️ Spotify Lyrics empty');
    } else { results.push('⚠️ Spotify Search empty'); }
  } catch (e) { results.push('❌ Spotify: ' + e.message); }
    try { 
    const r = await lyricsManager.makeApiRequest('https://spotify-web-api3.p.rapidapi.com/v1/social/spotify/musixmatchsearchlyrics?terms=Bohemian%20Rhapsody&artist=Queen','spotify-web-api3.p.rapidapi.com');
    results.push(r?.hits?.length > 0 ? '✅ Musix Search' : '⚠️ Musix Search empty');
  } catch (e) { results.push('❌ Genius: ' + e.message); }
  try {
    const r = await lyricsManager.makeApiRequest('https://genius-song-lyrics1.p.rapidapi.com/search/?q=Bohemian%20Rhapsody%20Queen&per_page=1','genius-song-lyrics1.p.rapidapi.com');
    results.push(r?.hits?.length > 0 ? '✅ Genius Search' : '⚠️ Genius Search empty');
  } catch (e) { results.push('❌ Genius: ' + e.message); }
  toast(results.join(' | '));
}

function toggleLyrics() {
  if (lyricsManager) return lyricsManager.toggle();
}

// ============================================================================
// DEV SETTINGS PREFERENCES
// ============================================================================
(function () {
  const options = {
    restoreFolder: { key: 'youtify_restore_folder', id: 'autoRestoreFolderBtn' },
    hybridLyrics: { key: 'youtify_hybrid_lyrics', id: 'hybridLyricsBtn', defaultOn: false }
  };
  const values = Object.fromEntries(Object.entries(options).map(([name, option]) => {
    try { const saved = localStorage.getItem(option.key); return [name, saved === null ? option.defaultOn !== false : saved === 'on']; }
    catch { return [name, option.defaultOn !== false]; }
  }));
  const sources = new Set(['auto', 'lrc.red', 'apple music', 'binilyrics', 'spicy lyrics', 'unison', 'lyricsplus', 'lrclib', 'genius']);
  const sourceKey = 'youtify_preferred_lyrics_source';
  let source = 'auto';
  try { const saved = localStorage.getItem(sourceKey); if (sources.has(saved)) source = saved; } catch {}
  function sync() {
    const select = document.getElementById('preferredLyricsSource');
    if (select) select.value = source;
    for (const [name, option] of Object.entries(options)) {
      document.getElementById(option.id)?.setAttribute('aria-checked', String(values[name]));
    }
  }
  function toggle(name) {
    if (!Object.prototype.hasOwnProperty.call(options, name)) return;
    values[name] = !values[name];
    try { localStorage.setItem(options[name].key, values[name] ? 'on' : 'off'); } catch {}
    sync();
  }
  function setPreferredSource(value) {
    if (!sources.has(value)) return;
    source = value;
    try { localStorage.setItem(sourceKey, source); } catch {}
    sync();
    // Apply on the next track load (or explicit lyric refresh) to avoid interrupting playback.
  }
  window.DevSettingsPreferences = { enabled: name => values[name] !== false, toggle, sync, preferredSource: () => source === 'auto' ? '' : source, setPreferredSource };
  sync();
})();

// ============================================================================
// FOLDER PICKER INTEGRATION
// ============================================================================

(async function () {
  'use strict';

  // Minimal key-value store just for persisting the folder handle (no audio data stored)
  let _kvDb = null;
  async function kvOpen() {
    if (_kvDb) return _kvDb;
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('YoutifiyFolderHandle', 1);
      req.onupgradeneeded = e => e.target.result.createObjectStore('kv');
      req.onsuccess = e => { _kvDb = e.target.result; resolve(_kvDb); };
      req.onerror = () => reject(req.error);
    });
  }
  async function kvGet(key) {
    const db = await kvOpen();
    return new Promise(resolve => {
      const req = db.transaction('kv', 'readonly').objectStore('kv').get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    });
  }
  async function kvSet(key, val) {
    const db = await kvOpen();
    return new Promise((resolve, reject) => {
      const req = db.transaction('kv', 'readwrite').objectStore('kv').put(val, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  // Forget only the saved directory reference; never modify files on disk.
  async function kvDelete(key) {
    const db = await kvOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.oncomplete = () => resolve();
      tx.onabort = tx.onerror = () => reject(tx.error || new Error('Folder reset failed'));
      tx.objectStore('kv').delete(key);
    });
  }

  let folderBusy = false;
  let statusGeneration = 0;
  window.refreshSavedFolderSetting = async function () {
    const status = document.getElementById('savedFolderStatus');
    const reset = document.getElementById('resetSavedFolderBtn');
    if (!status || !reset) return;
    const generation = ++statusGeneration;
    reset.disabled = true;
    if (folderBusy) { status.textContent = 'Working with your folder…'; return; }
    try {
      const handle = await kvGet('folderHandle');
      if (generation !== statusGeneration) return;
      status.textContent = handle ? `Saved folder: ${handle.name}` : 'No saved folder';
      reset.disabled = !handle || folderBusy;
    } catch (error) {
      if (generation === statusGeneration) status.textContent = 'Could not read the saved folder.';
    }
  };
  window.resetSavedMusicFolder = async function () {
    if (folderBusy) return;
    folderBusy = true;
    void window.refreshSavedFolderSetting();
    try {
      await kvDelete('folderHandle');
      toast('Saved folder reset. Import Folder to select a new one.');
    } catch (error) {
      console.error('Folder reset failed:', error);
      toast('Could not reset the saved folder');
    } finally {
      folderBusy = false;
      void window.refreshSavedFolderSetting();
    }
  };

  // Scan a directory handle and add audio files as tracks
  async function loadTracksFromHandle(dirHandle) {
    let count = 0;
    for await (const entry of dirHandle.values()) {
      if (entry.kind !== 'file') continue;
      let file;
      try { file = await entry.getFile(); } catch { continue; }
      if (!file.type.startsWith('audio/')) continue;
      // Skip if already in tracks (by filename + size)
      if (tracks.find(t => t._fileName === file.name && t.fileSize === file.size)) continue;
      try {
        const track = await TrackManager.processAudioFile(file);
        track.type = 'folder';
        track.fileHandle = entry;   // FileSystemFileHandle — used to getFile() on playback
        track._fileName = file.name;
        tracks.push(track);
        count++;
      } catch (e) { console.error('Error processing:', file.name, e); }
    }
    if (count > 0) {
      QueueManager.rebuild();
      toast(`Loaded ${count} track(s) from folder`);
    }
    return count;
  }

  // Called by the "Open Folder" button in the UI
  window.openFolderPicker = async function () {
    if (folderBusy) { toast('A folder operation is already in progress'); return; }
    folderBusy = true;
    void window.refreshSavedFolderSetting();
    try {
      // Try to re-use the previously saved handle first (requires a user gesture,
      // which the button click satisfies). This avoids forcing the user to navigate
      // to their folder again after every page reload.
      const savedHandle = await kvGet('folderHandle');
      if (savedHandle) {
        const perm = await savedHandle.requestPermission({ mode: 'read' });
        if (perm === 'granted') {
          tracks = tracks.filter(t => t.type !== 'folder');
          await loadTracksFromHandle(savedHandle);
          return;
        }
        // User denied or dismissed — fall through to pick a new folder
      }
      // No saved handle, or permission denied: open the directory picker
      const handle = await window.showDirectoryPicker({ mode: 'read' });
      await kvSet('folderHandle', handle);
      tracks = tracks.filter(t => t.type !== 'folder');
      await loadTracksFromHandle(handle);
    } catch (err) {
      if (err.name !== 'AbortError') { console.error('Folder picker error:', err); toast('Could not open folder'); }
    } finally {
      folderBusy = false;
      void window.refreshSavedFolderSetting();
    }
  };

  async function refreshTracksList() {
    const listContainer  = document.getElementById('savedTracksList');
    const statsContainer = document.getElementById('savedTracksStats');
    if (!listContainer) return;

    const folderTracks = tracks.filter(t => t.type === 'folder' || t.type === 'import');
    const totalSize = folderTracks.reduce((s, t) => s + (t.fileSize || 0), 0);

    if (folderTracks.length === 0) {
      listContainer.innerHTML = `<div class="empty-state" style="padding:24px;text-align:center;color:var(--text-muted);min-height:180px;"><div class="empty-icon"><svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg></div><div>No tracks loaded yet - open a folder to get started</div></div>`;
      if (statsContainer) statsContainer.innerHTML = '<p>0 tracks • 0 MB</p>';
      return;
    }

    listContainer.innerHTML = folderTracks.map(track => `
      <div class="saved-track-item" style="display:flex;align-items:center;gap:12px;padding:8px;border-radius:6px;margin-bottom:4px;background:var(--bg-secondary);"
           onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='var(--bg-secondary)'">
        <img src="${track.albumArt || ''}" style="width:40px;height:40px;border-radius:4px;object-fit:cover;background:var(--bg-tertiary);" onerror="this.style.display='none'">
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Utils.escapeHtml(track.title || 'Unknown')}</div>
          <div style="font-size:11px;color:var(--text-muted);">${Utils.escapeHtml(track.artist || 'Unknown Artist')} • ${Utils.formatFileSize(track.fileSize)}</div>
        </div>
        <button onclick="event.stopPropagation();window.deleteTrackFromSettings(null,'${track.uid}','${Utils.escapeHtml(track.title || 'Unknown').replace(/'/g,"\\'")}'))"
                style="padding:8px 12px;background:transparent;border:1px solid var(--border);color:var(--text-secondary);border-radius:6px;cursor:pointer;transition:all 0.2s;flex-shrink:0;font-size:12px;"
                onmouseover="this.style.background='#ff4444';this.style.borderColor='#ff4444';this.style.color='white';"
                onmouseout="this.style.background='transparent';this.style.borderColor='var(--border)';this.style.color='var(--text-secondary)';">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
        </button>
      </div>`).join('');
    if (statsContainer) statsContainer.innerHTML = `<p>${folderTracks.length} tracks • ${Utils.formatFileSize(totalSize)}</p>`;
  }

  window.deleteTrackFromSettings = async function (_trackId, trackUid, trackTitle) {
    if (!confirm(`Remove "${trackTitle}" from the queue?`)) return;
    const i = tracks.findIndex(t => t.uid === trackUid);
    if (i !== -1) { tracks.splice(i, 1); QueueManager.rebuild(); }
    await refreshTracksList();
    toast(`Removed: ${trackTitle}`);
  };

  async function initialize() {
    console.log('Initializing folder picker integration...');
    // Expose a compatible manager surface so the rest of the app stays happy
    window.indexedDBManager = {
      db: () => null,
      getAllTracks: async () => tracks.filter(t => t.type === 'folder' || t.type === 'import'),
      clearAll: async () => {
        if (confirm('Remove all loaded tracks?')) {
          tracks = tracks.filter(t => t.type !== 'folder' && t.type !== 'import');
          QueueManager.rebuild();
          refreshTracksList();
        }
      },
      refresh: refreshTracksList,
      saveTrackToDB: async () => null,  // no-op — we don't store audio in IDB
      streamingManager
    };

    // Restore only if enabled, and never request permissions without a user gesture.
    if (folderBusy || window.DevSettingsPreferences?.enabled('restoreFolder') === false) {
      void window.refreshSavedFolderSetting();
      return;
    }
    folderBusy = true;
    void window.refreshSavedFolderSetting();
    try {
      const savedHandle = await kvGet('folderHandle');
      if (!savedHandle) { console.log('No saved folder handle'); return; }
      const perm = await savedHandle.queryPermission({ mode: 'read' });
      if (perm === 'granted') {
        const queueList = document.getElementById('queueList');
        if (queueList) queueList.innerHTML = `<div class="empty-state"><div class="empty-title"><div class="lyrics-spinner"></div></div><div class="empty-title">Loading...</div></div>`;
        await loadTracksFromHandle(savedHandle);
      } else {
        console.log('📂 Folder handle exists but needs re-grant — user must open folder again');
        toast('⚠ Pick your music folder again to reload songs ⚠');
      }
    } catch (error) { console.error('Failed to restore folder:', error); }
    finally {
      folderBusy = false;
      void window.refreshSavedFolderSetting();
    }

    console.log('✅ Folder picker integration ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(initialize, 750));
  else setTimeout(initialize, 750);
})();

// ============================================================================
// FILE IMPORT
// ============================================================================

document.getElementById('fileInput').addEventListener('change', async (event) => {
  const files = Array.from(event.target.files);
  if (!files.length) return;
  toast(`Importing ${files.length} file(s)...`);
  for (const file of files) {
    try {
      const track = await TrackManager.processAudioFile(file);
      // Keep a playable in-memory source even when persistent storage is unavailable.
      track.file = file;
      track.type = 'import';
      tracks.push(track);
      if (window.indexedDBManager?.db()) {
        try {
          const idbId = await window.indexedDBManager.saveTrackToDB(track, file);
          if (idbId !== null && idbId !== undefined) {
            track.idbId = idbId; track.type = 'local'; track.fileSize = file.size;
          }
        } catch (e) { console.error('Failed to save to IndexedDB:', e); }
      }
    } catch (error) { console.error('Error processing file:', error); }
  }
  QueueManager.rebuild();
  toast(`Added ${files.length} track(s)`);
  event.target.value = '';
});

document.getElementById('folderInput').addEventListener('change', async (event) => {
  const files = Array.from(event.target.files).filter(f => f.type.startsWith('audio/'));
  if (!files.length) return;
  toast(`Importing ${files.length} file(s) from folder...`);
  for (const file of files) {
    try {
      const track = await TrackManager.processAudioFile(file);
      // Store the File reference so prepareTrackForPlayback can create a
      // blob URL on demand. Without this, the track has src=null and no idbId,
      // which causes "NotSupportedError: Failed to load because no supported
      // source was found" when the audio element tries to play.
      track.file = file;
      track.type = 'import';
      tracks.push(track);
    } catch (error) { console.error('Error processing file:', error); }
  }
  QueueManager.rebuild();
  toast(`Added ${files.length} track(s)`);
  event.target.value = '';
});

// ============================================================================
// EVENT LISTENERS
// ============================================================================
audio.onplay = function() {isPlaying1 = true; PlayerController.updatePlayPauseBtn();};
audio.onpause = function() {isPlaying1 = false; PlayerController.updatePlayPauseBtn();};
audio2.onplay = function() {isPlaying2 = true; PlayerController.updatePlayPauseBtn();};
audio2.onpause = function() {isPlaying2 = false; PlayerController.updatePlayPauseBtn();};
audio.addEventListener('timeupdate', () => PlayerController.updateProgressBar());
audio.addEventListener('ended', (e) => {
  // Ignore the old physical audio element finishing after a crossfade swap.
  // Its ended event must not advance the queue a second time.
  if (e.currentTarget === audio && !isCrossfading) {
    PlayerController.next(0, false, true);
  }
});
audio.addEventListener('loadedmetadata', () => {
  const d = document.getElementById('duration');
  if (d) d.textContent = Utils.formatTime(audio.duration);
});
audio.dataset.coreListenersBound = '1';

if (navigator.mediaSession) {
  try { navigator.mediaSession.setActionHandler('nexttrack', () => PlayerController.next(0, false)); } catch {}
  try { navigator.mediaSession.setActionHandler('previoustrack', () => PlayerController.previous()); } catch {}
}

document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.target.isContentEditable ||
      e.target.closest?.('.app-dialog, input, textarea, select, button, a, [role="slider"], [role="button"]')) return;
  switch (e.code) {
    case 'Space':       e.preventDefault(); PlayerController.toggle(); break;
    case 'ArrowRight':  e.preventDefault(); PlayerController.seekSeconds(audio.currentTime + 5); break;
    case 'ArrowLeft':   e.preventDefault(); PlayerController.seekSeconds(audio.currentTime - 5); break;
    case 'ArrowUp':     e.preventDefault(); PlayerController.applyVolume(currentVolume + 0.1); break;
    case 'ArrowDown':   e.preventDefault(); PlayerController.applyVolume(currentVolume - 0.1); break;
    case 'KeyN':        e.preventDefault(); PlayerController.next(0, false); break;
    case 'KeyP':        e.preventDefault(); PlayerController.previous(); break;
    case 'KeyL':        e.preventDefault(); handleLyricsButtonClick(); break;
    case 'BracketLeft':  if (lyricsManager?.isOpen && lyricsManager.amActive) { e.preventDefault(); lyricsManager.nudgeOffset(e.shiftKey ? -500 : -100); } break;
    case 'BracketRight': if (lyricsManager?.isOpen && lyricsManager.amActive) { e.preventDefault(); lyricsManager.nudgeOffset(e.shiftKey ? 500 : 100); } break;
    case 'Backslash':    if (lyricsManager?.isOpen && lyricsManager.amActive) { e.preventDefault(); lyricsManager.nudgeOffset(0); } break;
    case 'KeyS':        e.preventDefault(); PlayerController.toggleShuffle(); break;
    case 'KeyR':        e.preventDefault(); PlayerController.toggleRepeat(); break;
    case 'KeyM':        e.preventDefault(); PlayerController.toggleMute(); break;
    case 'KeyF':        e.preventDefault(); document.getElementById('searchInput')?.focus(); break;
    case 'KeyA':        e.preventDefault(); AlbumManager.show(); break;
    case 'KeyE':        e.preventDefault(); handleEffectsButtonClick(); break;
    case 'KeyI':        e.preventDefault(); if (currentTrackIndex !== -1) TrackManager.openInfo(queue[currentTrackIndex].uid); break;
    case 'KeyQ':        e.preventDefault(); document.querySelector('.queue-container')?.scrollIntoView({ behavior: 'smooth' }); break;
    case 'KeyJ':        e.preventDefault(); jumpToCurrentTrack(); break;
    case 'KeyD':        e.preventDefault(); playRandomTrack(); break;
  }
});

const settingsOverlay = document.getElementById('settingsModal');
settingsOverlay.addEventListener('click', event => {
  if (event.target === settingsOverlay) SettingsManager.close();
  const tab = event.target.closest('.settings-tab');
  if (tab) SettingsManager.selectSection(tab, settingsOverlay);
});
settingsOverlay.addEventListener('keydown', event => SettingsManager.handleKeydown(event, settingsOverlay));

document.getElementById('searchInput')?.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  QueueManager.render(q);
});

// ============================================================================
// INITIALIZATION
// ============================================================================

document.body.classList.add('big-lyrics-layout');
PlayerController.updateVolumeUI();
audio.volume = audio2.volume = currentVolume;

try { const h = localStorage.getItem('youtifiy_history'); if (h) playHistory = JSON.parse(h); } catch (e) {}
loadFavoriteTracks();

const savedTheme = localStorage.getItem('theme');
if (savedTheme && savedTheme !== 'default') document.documentElement.setAttribute('data-theme', savedTheme);
ThemeManager.selectSwatch(savedTheme || 'default');
ThemeManager.loadCustom();
if (ThemeManager.usesLayoutTheme()) ThemeManager.resetToDefault(false);
ThemeManager.applyAccentInk();

const savedTitle = localStorage.getItem('youtifiy_title');
if (savedTitle) document.title = savedTitle;

window.addEventListener('load', () => {
  ChangelogManager.show(false);
  if (navigator.storage?.estimate) {
    navigator.storage.estimate().then(({ usage }) => {
      if ((usage / (1024 * 1024)) > 1) {
        const queueList = document.getElementById('queueList');
        if (queueList) queueList.innerHTML = `<div class="empty-state"><div class="empty-title"><div class="lyrics-spinner"></div></div><div class="empty-title">Loading...</div></div>`;
      }
    });
  }
  ThemeManager.loadCustom();
});

document.addEventListener('DOMContentLoaded', () => {
  try { const h = localStorage.getItem('youtifiy_history'); if (h) playHistory = JSON.parse(h); document.getElementById('crossfadeValue').textContent = localStorage.getItem('youtifiy_crossfade'); document.getElementById('crossfadeSlider').value = localStorage.getItem('youtifiy_crossfade'); } catch (e) {}
  initMiniPlayer();
  initLyrics();
  placePlayerQuickControls();
});

function placePlayerQuickControls() {
  const playerRight = document.querySelector('.player-right');
  const volumeButton = document.getElementById('volumebutton');
  const lyricsButton = document.getElementById('lyricsToggleBtn');
  const effectsButton = document.querySelector('.effects-toggle-btn');
  if (!playerRight || !volumeButton || !lyricsButton || !effectsButton) return;

  lyricsButton.title = 'Lyrics';
  effectsButton.title = 'Equalizer';
  volumeButton.title = isMuted ? 'Unmute' : 'Mute';

  if (lyricsButton.parentElement !== playerRight) playerRight.insertBefore(lyricsButton, volumeButton);
  if (effectsButton.parentElement !== playerRight) playerRight.insertBefore(effectsButton, volumeButton);
}

function clearQueueSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.value = '';
  QueueManager.render();
  input.focus();
}

function toggleQueueOverflow(event) {
  event?.stopPropagation();
  const menu = document.getElementById('queueOverflowMenu');
  const toggle = document.getElementById('queueOverflowToggle');
  if (!menu || !toggle) return;
  const isOpen = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
}

function closeQueueOverflow() {
  const menu = document.getElementById('queueOverflowMenu');
  const toggle = document.getElementById('queueOverflowToggle');
  if (menu) menu.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('.queue-overflow')) closeQueueOverflow();
  if (!event.target.closest('#trackContextMenu')) closeTrackContextMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeTrackContextMenu();
});

function openTrackContextMenu(event, index) {
  event.preventDefault();
  event.stopPropagation();
  if (!queue[index]) return;
  const menu = document.getElementById('trackContextMenu');
  if (!menu) return;
  contextTrackIndex = index;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
  const margin = 8;
  const left = Math.min(event.clientX, window.innerWidth - menu.offsetWidth - margin);
  const top = Math.min(event.clientY, window.innerHeight - menu.offsetHeight - margin);
  menu.style.left = `${Math.max(margin, left)}px`;
  menu.style.top = `${Math.max(margin, top)}px`;
}

function closeTrackContextMenu() {
  const menu = document.getElementById('trackContextMenu');
  if (menu) {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
  }
  contextTrackIndex = -1;
}

function playContextTrack() {
  if (contextTrackIndex >= 0) playTrackAtIndex(0, audio, contextTrackIndex);
  closeTrackContextMenu();
}

function playContextTrackNext() {
  const i = contextTrackIndex;
  if (i < 0 || !queue[i]) { closeTrackContextMenu(); return; }
  if (currentTrackIndex < 0) { playContextTrack(); return; }
  addToUserQueue(i, true);
  closeTrackContextMenu();
}
function addContextTrackToQueue() {
  if (contextTrackIndex >= 0) addToUserQueue(contextTrackIndex, false);
  closeTrackContextMenu();
}
function _oldPlayContextTrackNext() {
  const index = contextTrackIndex;
  if (index < 0 || !queue[index]) return;
  if (currentTrackIndex < 0) {
    playContextTrack();
    return;
  }
  if (index === currentTrackIndex) {
    toast('This track is already playing');
    closeTrackContextMenu();
    return;
  }
  const [track] = queue.splice(index, 1);
  if (index < currentTrackIndex) currentTrackIndex--;
  queue.splice(currentTrackIndex + 1, 0, track);
  QueueManager.render(document.getElementById('searchInput')?.value || '');
  toast(`Playing next: ${track.title || 'Unknown Track'}`);
  closeTrackContextMenu();
}

function openContextTrackInfo() {
  const track = queue[contextTrackIndex];
  if (track?.uid) openTrackInfo(track.uid);
  closeTrackContextMenu();
}

function removeContextTrack() {
  if (contextTrackIndex >= 0) QueueManager.remove(contextTrackIndex);
  closeTrackContextMenu();
}

function jumpToCurrentTrack() {
  if (currentTrackIndex < 0) {
    toast('No track playing');
    return;
  }

  let row = document.querySelector(`.queue-item[data-queue-index="${currentTrackIndex}"]`);
  if (!row) {
    const input = document.getElementById('searchInput');
    if (input && input.value) {
      input.value = '';
      QueueManager.render();
      row = document.querySelector(`.queue-item[data-queue-index="${currentTrackIndex}"]`);
    }
  }

  if (!row) {
    toast('Current track is not visible');
    return;
  }

  row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  row.classList.add('focus-flash');
  setTimeout(() => row.classList.remove('focus-flash'), 1100);
}

function getQueueSearchQuery() {
  return String(document.getElementById('searchInput')?.value || '').trim().toLowerCase();
}

function getVisibleQueueEntries() {
  const normalizedQuery = getQueueSearchQuery();
  return queue
    .map((track, index) => ({ track, index }))
    .filter(({ track }) => {
      if (!normalizedQuery) return true;
      return Utils.matchesTrack(track, normalizedQuery);
    });
}

function loadFavoriteTracks() {
  try {
    const saved = JSON.parse(localStorage.getItem('youtifiy_favorites') || '[]');
    favoriteTracks = new Set(Array.isArray(saved) ? saved.filter(Boolean) : []);
  } catch (e) {
    favoriteTracks = new Set();
  }
}

function saveFavoriteTracks() {
  try { localStorage.setItem('youtifiy_favorites', JSON.stringify([...favoriteTracks])); }
  catch (e) { console.warn('Could not save favorites', e); }
}

function toggleFavoriteCurrentTrack() {
  const currentTrack = queue[currentTrackIndex];
  if (!currentTrack?.uid) {
    toast('No track playing');
    return;
  }
  const wasFavorite = favoriteTracks.has(currentTrack.uid);
  if (wasFavorite) favoriteTracks.delete(currentTrack.uid);
  else favoriteTracks.add(currentTrack.uid);
  saveFavoriteTracks();
  const btn = document.getElementById('favoriteNowBtn');
  if (btn) btn.textContent = wasFavorite ? 'Favorite current track' : 'Remove from favorites';
  toast(`${wasFavorite ? 'Removed from' : 'Added to'} favorites: ${currentTrack.title || 'current track'}`);
}

function updateFavoriteNowButton() {
  const btn = document.getElementById('favoriteNowBtn');
  const currentTrack = queue[currentTrackIndex];
  if (!btn) return;
  btn.textContent = currentTrack?.uid && favoriteTracks.has(currentTrack.uid)
    ? 'Remove from favorites'
    : 'Favorite current track';
}

function playRandomTrack() {
  const entries = getVisibleQueueEntries();
  if (!entries.length) {
    toast(queue.length ? 'No visible songs to pick from' : 'No songs in queue');
    return;
  }
  const pick = entries[Math.floor(Math.random() * entries.length)];
  playTrackAtIndex(0, audio, pick.index);
  toast(`Random: ${pick.track.title || 'Unknown Track'}`);
}

async function copyNowPlaying() {
  const currentTrack = queue[currentTrackIndex];
  if (!currentTrack) {
    toast('No track playing');
    return;
  }
  const text = `${currentTrack.title || 'Unknown Track'} - ${currentTrack.artist || 'Unknown Artist'}`;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }
    toast('Copied now playing');
  } catch (e) {
    console.warn('Copy failed', e);
    toast('Could not copy now playing');
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.activeElement?.id === 'searchInput') {
    e.preventDefault();
    clearQueueSearch();
  }
});

if (typeof version !== 'undefined') {
  const brandEl = document.getElementById('brandversion');
  if (brandEl) brandEl.innerHTML = `${version}`;
}
if (aab_button) aab_button.setAttribute('aria-checked', albumArtBackground ? 'true' : 'false');
if (performanceModeButton) performanceModeButton.setAttribute('aria-checked', performanceModeEnabled ? 'true' : 'false');
if (sidebarPosButton) sidebarPosButton.setAttribute('aria-checked', sidebarBottom ? 'true' : 'false');  
document.body.classList.toggle('sidebar-bottom', sidebarBottom);                                          
document.body.classList.toggle('performance-mode', performanceModeEnabled);

// Miscellaneous helpers (called from HTML)
function timeAgo(s) { return Utils.timeAgo(s); }
function toggleSidebar() {
  document.getElementById('app').classList.toggle('sidebar-collapsed');
  document.getElementById('sidebar').classList.toggle('collapsed');
}
function getAABTheme() {
    const theme =   {name:`${queue[currentTrackIndex].title}` , theme: [ getComputedStyle(document.documentElement).getPropertyValue('--bg-primary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--bg-secondary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--bg-tertiary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--bg-hover').trim(), getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(), getComputedStyle(document.documentElement).getPropertyValue('--accent-secondary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--accent-hover').trim(), getComputedStyle(document.documentElement).getPropertyValue('--bg-card').trim(), getComputedStyle(document.documentElement).getPropertyValue('--bg-elevated').trim(), getComputedStyle(document.documentElement).getPropertyValue('--border').trim(), getComputedStyle(document.documentElement).getPropertyValue('--shadow-glow').trim(), ] };
    const idx = customThemes.findIndex(t => t.name === theme.name);
    if (idx !== -1) { if (!confirm(`Theme "${theme.name}" already exists. Overwrite?`)) return; customThemes[idx] = theme; }
    else customThemes.push(theme);
    localStorage.setItem('youtifiy_custom_themes', JSON.stringify(customThemes)); ThemeSync.changed();
    ThemeManager.applyCSS(theme);
    ThemeManager.addToGrid(theme);
    document.documentElement.style.removeProperty('--glass-tint');
    document.documentElement.setAttribute('data-theme', theme.name);
    ThemeManager.applyAccentInk();
    ThemeManager.selectSwatch(theme.name);
    toast('Theme imported: ' + theme.name);
}

// ============================================================================
// FULL-SCREEN LYRICS PLAYER
// Clicking the bottom player's album art opens an Apple Music-style lyrics
// view. It intentionally does not replace or mutate the existing PlayerEmbed.
// ============================================================================
// Highlight changes should not recreate focused search inputs in mirrored views.
function mirrorLyricsContent(source, target) {
    const revision = source.dataset.lyricsRevision || '';
    const sourceLines = source.querySelectorAll('.lyrics-line');
    const targetLines = target.querySelectorAll('.lyrics-line');
    if (sourceLines.length && sourceLines.length === targetLines.length && target.dataset.lyricsRevision === revision) {
        sourceLines.forEach((line, index) => {
            targetLines[index].classList.toggle('active', line.classList.contains('active'));
            targetLines[index].classList.toggle('passed', line.classList.contains('passed'));
        });
        return;
    }
    if (target.innerHTML !== source.innerHTML) target.innerHTML = source.innerHTML;
    target.dataset.lyricsRevision = revision;
}

function syncFullLyricsModes() {
  document.getElementById('fullLyricsShuffle')?.setAttribute('aria-pressed', String(isShuffle));
  const repeat = document.getElementById('fullLyricsRepeat');
  if (!repeat) return;
  const labels = { off: 'Repeat off', all: 'Repeat all', one: 'Repeat one' };
  repeat.title = labels[repeatMode];
  repeat.setAttribute('aria-label', repeat.title);
  repeat.setAttribute('aria-pressed', String(repeatMode !== 'off'));
  const one = document.getElementById('fullLyricsRepeatOne');
  if (one) one.style.display = repeatMode === 'one' ? '' : 'none';
  if (document.getElementById('fullLyricsQueuePanel')?.hidden === false) FullLyricsPlayer.renderQueue();
  if (document.getElementById('fullLyricsEndingInfo')) FullLyricsPlayer.syncEndingInfo();
}

const fullLyricsScriptSource = document.currentScript?.src;

function createLyricsBackground(canvas, isMotionEnabled) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let renderer, scriptLoad, artwork, frame, image, tap, analyser, samples;
  let hasImage = false;
  let needsPaint = true;
  let sizeDirty = true;
  let lastPaint = null;
  const miniHost = document.getElementById('playerEmbedLyricsContent');
  let largeMiniBackdrop = false;
  let performanceMode = document.body.classList.contains('performance-mode');
  let motionEnabled = isMotionEnabled();
  let phase = 0, level = .35, playingAmount = 0, analysisAmount = 0;

  function canDraw() {
    return !document.hidden;
  }

  function shouldAnimate() {
    return motionEnabled && !reducedMotion.matches;
  }

  function hasMotion() {
    return shouldAnimate() && (!audio.paused || playingAmount > .01 || renderer.isTransitioning);
  }

  function detachAudio() {
    if (tap && analyser) tap.disconnect(analyser);
    tap = analyser = samples = null;
  }

  function sampleAudio() {
    const output = audioContext?.state === 'running' && !audio.paused ? eqChains.get(audio)?.trebleNode ?? null : null;
    if (output !== tap) {
      detachAudio();
      if (output) {
        try {
          analyser = audioContext.createAnalyser();
          analyser.fftSize = 1024;
          samples = new Float32Array(analyser.fftSize);
          output.connect(analyser);
          tap = output;
        } catch {
          detachAudio();
        }
      }
    }
    if (!samples) return null;
    analyser.getFloatTimeDomainData(samples);
    let power = 0;
    for (const sample of samples) power += sample * sample;
    const rms = Math.sqrt(power / samples.length);
    if (rms < .0001) return null;
    return Math.min(1, Math.max(0, (20 * Math.log10(rms) + 43) / 34));
  }

  function render(now) {
    frame = null;
    if (!canDraw() || !renderer) return;
    const animate = shouldAnimate();
    if (!image && !hasImage) return;
    // Allow for fractional display refresh intervals when capping background draws.
    // Budget the soft background separately from the native word animations.
    const largeMini = animate && !document.body.classList.contains('full-lyrics-open') &&
      miniHost?.hasAttribute('data-dev-big-lyrics') && !miniHost.closest('[data-dev-removed]');
    if (largeMiniBackdrop !== largeMini) {
      largeMiniBackdrop = largeMini;
      sizeDirty = true;
    }
    const frameRate = performanceMode ? 15 : largeMini ? 20 : 30;
    if (animate && !needsPaint && lastPaint !== null && now - lastPaint < 1000 / frameRate - .75) {
      schedule();
      return;
    }

    try {
      if (sizeDirty) {
        const width = canvas.clientWidth, height = canvas.clientHeight;
        if (!width || !height) return;
        // The soft color field stays readable at a lower render resolution.
        const maxWidth = performanceMode ? 320 : largeMini ? 512 : 1280;
        const maxHeight = performanceMode ? 200 : largeMini ? 320 : 800;
        const scale = Math.min(window.devicePixelRatio || 1, maxWidth / width, maxHeight / height);
        const w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          renderer.resize();
          needsPaint = true;
        }
        sizeDirty = false;
      }
      if (!animate && !needsPaint) return;
      if (image) {
        renderer.loadImageElement(image);
        image = null;
        hasImage = true;
      }

      const dt = lastPaint === null ? 0 : Math.min(.1, (now - lastPaint) / 1000);
      const approach = (from, to, seconds) => from + (to - from) * -Math.expm1(-dt / seconds);
      if (animate) {
        const loudness = performanceMode ? null : sampleAudio();
        const target = loudness ?? .35;
        level = approach(level, target, target > level ? 1.1 : 2.8);
        playingAmount = approach(playingAmount, audio.paused ? 0 : 1, .6);
        analysisAmount = performanceMode ? 0 : approach(analysisAmount, loudness === null ? 0 : 1, .8);
        const rate = 1.5 * (1.44 + (.66 + 2.1 * level - 1.44) * analysisAmount);
        phase += dt * (.1 + (rate - .1) * playingAmount);
        renderer.scale = 1 + .0375 * level * playingAmount * analysisAmount;
      } else {
        detachAudio();
        renderer.scale = 1;
      }
      renderer.renderFrame(phase);
      if (!canvas.hasAttribute('data-ready')) canvas.setAttribute('data-ready', '');
      lastPaint = now;
      needsPaint = false;
    } catch {
      renderer.dispose();
      renderer = null;
      hasImage = false;
      canvas.removeAttribute('data-ready');
      stop();
      return;
    }
    if (hasMotion()) schedule();
    else if (animate) lastPaint = null;
  }

  function schedule() {
    if (frame == null && canDraw() && renderer && (image || hasImage) && (hasMotion() || needsPaint || sizeDirty)) {
      frame = requestAnimationFrame(render);
    }
  }

  function stop() {
    if (frame != null) cancelAnimationFrame(frame);
    frame = lastPaint = null;
    detachAudio();
  }

  function startRenderer(Kawarp) {
    if (renderer || !canDraw()) return;
    try {
      renderer = new Kawarp(canvas, {
        warpIntensity: 1, warpResolutionScale: .5, blurPasses: 7, saturation: 1.5, dithering: .008,
        tintIntensity: 0, transitionDuration: shouldAnimate() ? 1000 : 0,
        powerPreference: performanceMode ? 'low-power' : 'high-performance',
        scale: 1, animationSpeed: .1
      });
    } catch {
      return;
    }
    requestImage();
  }

  function requestImage() {
    image = null;
    if (!artwork) {
      hasImage = false;
      canvas.removeAttribute('data-ready');
      stop();
      return;
    }
    const url = artwork;
    const source = new Image();
    source.crossOrigin = 'anonymous';
    source.decoding = 'async';
    pendingSource = source;
    source.onload = () => {
      if (pendingSource !== source || artwork !== url || !renderer) return;
      image = source;
      repaint();
    };
    source.onerror = () => {
      if (pendingSource !== source || artwork !== url) return;
      hasImage = false;
      canvas.removeAttribute('data-ready');
      stop();
    };
    source.src = url;
  }

  let pendingSource;

  function sync() {
    const nextMode = document.body.classList.contains('performance-mode');
    const nextMotion = isMotionEnabled();
    if (nextMode !== performanceMode || nextMotion !== motionEnabled) {
      sizeDirty = sizeDirty || nextMode !== performanceMode;
      performanceMode = nextMode;
      motionEnabled = nextMotion;
      updateMotion();
    }
    if (!canDraw()) { stop(); return; }
    if (renderer) { schedule(); return; }
    if (!artwork || scriptLoad) return;
    if (window.YoutifyKawarp) {
      startRenderer(window.YoutifyKawarp);
      return;
    }
    scriptLoad = document.createElement('script');
    const assetBase = fullLyricsScriptSource || window.YOUTIFY_GATE?.appJs || document.baseURI;
    scriptLoad.src = new URL('./vendor/kawarp.js', assetBase).href;
    scriptLoad.onload = () => {
      scriptLoad = null;
      if (window.YoutifyKawarp) startRenderer(window.YoutifyKawarp);
    };
    scriptLoad.onerror = () => {
      scriptLoad.remove();
      scriptLoad = null;
    };
    document.head.appendChild(scriptLoad);
  }

  function repaint() {
    needsPaint = true;
    schedule();
  }

  function resize() {
    sizeDirty = true;
    schedule();
  }

  function updateMotion() {
    if (renderer) renderer.transitionDuration = shouldAnimate() ? 1000 : 0;
    stop();
    repaint();
  }

  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize);
  reducedMotion.addEventListener?.('change', updateMotion);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    stop();
    renderer = null;
    hasImage = false;
    canvas.removeAttribute('data-ready');
  });
  canvas.addEventListener('webglcontextrestored', sync);

  return {
    sync,
    setArtwork(url) {
      if (artwork !== url) {
        artwork = url;
        if (renderer) requestImage();
      }
      sync();
    }
  };
}

function createLyricsBackdropFallback(layers) {
  let backdropURL;
  let backdropRequest = 0;
  let visibleBackdrop = 0;

  return function showArtwork(url) {
    if (url === backdropURL) return;
    backdropURL = url;
    const request = ++backdropRequest;
    if (!url) {
      layers.forEach(layer => layer.classList.remove('shown'));
      return;
    }

    const next = 1 - visibleBackdrop;
    const incoming = layers[next];
    const outgoing = layers[visibleBackdrop];
    incoming.classList.remove('shown');
    incoming.style.transition = 'none';
    incoming.style.zIndex = '1';
    outgoing.style.zIndex = '0';
    incoming.src = url;
    incoming.decode().then(() => {
      if (request !== backdropRequest) return;
      // Commit the new image at zero opacity, with the previous cover as its backdrop.
      void incoming.offsetWidth;
      incoming.style.removeProperty('transition');
      incoming.classList.add('shown');
      visibleBackdrop = next;
    }).catch(() => {
      if (request === backdropRequest) outgoing.classList.remove('shown');
    });
  };
}

// Sample the same object-fit: cover region as the visible player artwork.
function lyricsArtworkCrop(sourceWidth, sourceHeight, aspect, positionX = .5, positionY = .5) {
  if (!(sourceWidth > 0 && sourceHeight > 0 && aspect > 0)) return null;
  const width = Math.min(sourceWidth, sourceHeight * aspect);
  const height = Math.min(sourceHeight, sourceWidth / aspect);
  return { x: (sourceWidth - width) * positionX, y: (sourceHeight - height) * positionY, width, height };
}

const LyricsBackdrop = (() => {
  let motionEnabled = true;
  try { motionEnabled = localStorage.getItem('youtify_fullscreen_background_motion') !== 'off'; } catch {}
  let background;

  function sync() {
    background?.sync();
  }

  function setMotion(enabled) {
    motionEnabled = enabled;
    try { localStorage.setItem('youtify_fullscreen_background_motion', enabled ? 'on' : 'off'); } catch {}
    sync();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const cover = document.getElementById('playerImg');
    const canvas = document.getElementById('bigLyricsLayoutCanvas');
    const layers = [document.getElementById('lyricsBackdropA'), document.getElementById('lyricsBackdropB')];
    if (!cover || !canvas || !layers.every(Boolean)) return;

    const showArtwork = createLyricsBackdropFallback(layers);
    let lastKey, lastAspect = 1, lastPosition = [.5, .5], cropGeneration = 0, resizeTimer;
    function publish(url) {
      showArtwork(url);
      if (!url && !background) return;
      background ??= createLyricsBackground(canvas, () => motionEnabled);
      background.setArtwork(url);
    }
    function cropImage(img, crop) {
      const surface = document.createElement('canvas');
      // A bounded texture is plenty for the blurred background. Never capture
      // the player's rounded borders, hover filter or surrounding UI.
      const scale = Math.min(1, 512 / Math.max(crop.width, crop.height));
      surface.width = Math.max(1, Math.round(crop.width * scale));
      surface.height = Math.max(1, Math.round(crop.height * scale));
      const ctx = surface.getContext('2d');
      if (!ctx) throw new Error('Artwork crop unavailable');
      ctx.drawImage(img, crop.x, crop.y, crop.width, crop.height, 0, 0, surface.width, surface.height);
      return surface.toDataURL('image/png');
    }
    function syncArtwork() {
      const url = cover.getAttribute('src') || '';
      if (!url) { lastKey = undefined; cropGeneration++; publish(''); return; }
      if (!cover.complete || !cover.naturalWidth || !cover.naturalHeight) return;
      const style = getComputedStyle(cover);
      const width = cover.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
      const height = cover.clientHeight - (parseFloat(style.paddingTop) || 0) - (parseFloat(style.paddingBottom) || 0);
      if (width > 0 && height > 0) {
        // Keep the last visible crop while the player is hidden in Big Lyrics.
        lastAspect = Math.round(width / height * 1000) / 1000;
        const positions = style.objectPosition.split(/\s+/);
        const fraction = value => value?.endsWith('%') ? Math.max(0, Math.min(1, parseFloat(value) / 100)) : value === 'left' || value === 'top' ? 0 : value === 'right' || value === 'bottom' ? 1 : .5;
        lastPosition = [fraction(positions[0]), fraction(positions[1])];
      }
      const crop = lyricsArtworkCrop(cover.naturalWidth, cover.naturalHeight, lastAspect, ...lastPosition);
      if (!crop) return;
      const key = [url, cover.naturalWidth, cover.naturalHeight, lastAspect, ...lastPosition].join('|');
      if (lastKey === key) return;
      lastKey = key;
      const generation = ++cropGeneration;
      const fresh = () => generation === cropGeneration && cover.getAttribute('src') === url;
      if (Math.abs(crop.width - cover.naturalWidth) < .5 && Math.abs(crop.height - cover.naturalHeight) < .5) {
        publish(url);
        return;
      }
      try { publish(cropImage(cover, crop)); }
      catch {
        // A displayed cross-origin image may taint the canvas. Retry with CORS;
        // if the server forbids it, retain the original artwork fallback.
        const source = new Image();
        source.crossOrigin = 'anonymous';
        source.onload = () => {
          if (!fresh()) return;
          try { publish(cropImage(source, crop)); } catch { publish(url); }
        };
        source.onerror = () => { if (fresh()) publish(url); };
        source.src = cover.currentSrc || url;
      }
    }
    function syncAfterResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncArtwork, 120);
    }
    cover.addEventListener('load', syncArtwork);
    cover.addEventListener('error', () => { lastKey = undefined; cropGeneration++; publish(''); });
    new MutationObserver(syncArtwork).observe(cover, { attributes: true, attributeFilter: ['src'] });
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(syncAfterResize).observe(cover);
    window.addEventListener('resize', syncAfterResize);
    for (const player of [audio, audio2]) {
      for (const event of ['play', 'pause', 'ended']) player.addEventListener(event, sync);
    }
    syncArtwork();
  }, { once: true });

  return { isMotionEnabled: () => motionEnabled, setMotion, sync };
})();

const FullLyricsPlayer = (() => {
  let opened = false;
  let queueSnapshot, queueRenderFrame, resumeQueueRender;
  let sourcePicker;

  const $ = id => document.getElementById(id);
  let hidePastLyrics = false;
  let pastLyricsState;
  let endingQueueTrack = null;
  let automaticEndingQueue = false;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const motionAnimations = new Map();
  const revealFrames = [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }];

  function openSettings() {
    const dialog = $('fullLyricsSettingsDialog');
    const mini = !opened && $('playerEmbedLyricsContent')?.hasAttribute('data-dev-big-lyrics') && !!$('playerEmbedLyricsContent')?.getClientRects().length;
    if ((!opened && !mini) || !dialog || dialog.open || $('fullLyricsSourcePicker')?.open) return;
    dialog.toggleAttribute('data-mini-settings', mini);
    const overlay = $('fullLyricsPlayer');
    const settings = $('fullLyricsSettingsOptions');
    const { elements } = settings;
    elements.layout.value = overlay.dataset.layout;
    elements.hidePast.checked = hidePastLyrics;
    elements.karaoke.checked = !!lyricsManager?.karaokeEnabled;
    elements.motion.checked = LyricsBackdrop.isMotionEnabled();
    dialog.showModal();
    settings.scrollTo({ top: 0, behavior: 'instant' });
    syncSettingsLyrics();
  }

  function syncSettingsLyrics() {
    if (!$('fullLyricsSettingsDialog')?.open || !lyricsManager) return;
    const settings = $('fullLyricsSettingsOptions');
    const { elements } = settings;
    const track = queue[currentTrackIndex];
    const { amEl, amTrackKey, amActive, amOffsetMs, amFontScale, amSpacing, amFocus, parsedLines } = lyricsManager;
    const hasLyrics = !!(amActive && lyricsManager.isBigAmHost(amEl?.parentElement) && parsedLines?.length &&
      track && amTrackKey === lyricsManager.getLyricsTrackId(track));
    const synced = hasLyrics && !amEl.cachedIsUnsynced;
    const source = $('miniBigLyricsSource');
    if (source) { source.hidden = !hasLyrics; source.disabled = !!lyricsManager.isFetching; }
    const offset = hasLyrics ? (amOffsetMs || 0) / 1000 : 0;
    const font = amFontScale || 1;
    $('fullLyricsSettingsFont').value = Math.round(font * 100) + '%';
    const offsetText = (offset > 0 ? '+' : '') + offset.toFixed(1) + 's';
    const resetOffset = $('fullLyricsSettingsOffset');
    resetOffset.textContent = offsetText;
    resetOffset.setAttribute('aria-label', `Reset sync offset (${offsetText})`);
    $('fullLyricsSettingsTimingHint').hidden = !!synced;
    elements.spacing.value = String(amSpacing || 1);
    elements.focus.checked = !!amFocus;
    for (const button of settings.querySelectorAll('[data-am-action]')) {
      switch (button.dataset.amAction) {
        case 'font-down': button.disabled = font <= .7; break;
        case 'font-up': button.disabled = font >= 1.8; break;
        case 'off-down': button.disabled = !synced || offset <= -10; break;
        case 'off-up': button.disabled = !synced || offset >= 10; break;
        case 'off-val': button.disabled = !synced; break;
      }
    }
  }

  function closeSourcePicker() {
    sourcePicker = null;
    const dialog = $('fullLyricsSourcePicker');
    if (dialog?.open) dialog.close();
  }

  function renderSourcePicker(state) {
    if (sourcePicker !== state) return;
    const { el, loading, applying, message } = state;
    const list = $('fullLyricsSourceOptions');
    const fragment = document.createDocumentFragment();
    for (const [index, source] of (el.availableSources ?? []).entries()) {
      if (!source.lines?.length || !source.source) continue;
      const current = index === el.currentSourceIndex && source.source === el.lyricsSource;
      const rank = el.constructor.getTimingRank?.(source.lines);
      const timing = ['Word synced', 'Line synced', 'Plain text'][rank] ||
        (source.lines.some(line => line.timestamp || line.endtime) ? 'Line synced' : 'Plain text');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'full-lyrics-source-option';
      button.setAttribute('aria-pressed', String(current));
      button.disabled = loading || applying;
      const copy = document.createElement('span');
      const name = document.createElement('strong');
      name.textContent = source.source;
      const detail = document.createElement('small');
      detail.textContent = timing;
      copy.append(name, detail);
      button.append(copy);
      button.addEventListener('click', async () => {
        if (sourcePicker !== state || state.loading || state.applying) return;
        state.applying = true;
        renderSourcePicker(state);
        try {
          if (await lyricsManager.selectAmSource(el, state.track, source)) {
            if (sourcePicker === state) closeSourcePicker();
            syncEndingInfo();
          } else {
            state.message = 'That source is no longer available.';
          }
        } catch (error) {
          console.warn('Could not switch lyric source', error);
          state.message = 'Could not switch lyrics. Try again.';
        } finally {
          state.applying = false;
          renderSourcePicker(state);
        }
      });
      fragment.append(button);
    }
    list.replaceChildren(fragment);
    const status = $('fullLyricsSourceStatus');
    status.textContent = loading ? 'Checking other providers…' : applying ? 'Switching lyrics…' : message || '';
  }

  async function openSourcePicker() {
    const dialog = $('fullLyricsSourcePicker');
    const el = lyricsManager?.amEl;
    const track = queue[currentTrackIndex];
    if (!dialog || dialog.open || $('fullLyricsSettingsDialog')?.open || !track || !el?.lyrics?.length || el.isLoading ||
        lyricsManager.isFetching || !lyricsManager.isBigAmHost(el.parentElement) || !el.parentElement?.getClientRects().length) return;
    const state = sourcePicker = { el, track, loading: !el.hasFetchedAllProviders };
    renderSourcePicker(state);
    dialog.showModal();
    if (!state.loading) return;
    try {
      await lyricsManager.discoverAmSources(el, track);
      if (el.availableSources?.length <= 1) state.message = 'No alternate sources found for this song.';
    } catch (error) {
      console.warn('Could not look up lyric sources', error);
      state.message = 'Could not check other providers. Reopen to try again.';
    } finally {
      state.loading = false;
      renderSourcePicker(state);
    }
  }

  function animateMotion(node, frames, duration = 300) {
    if (!opened || !node?.animate || reducedMotion?.matches ||
        document.body.classList.contains('performance-mode') || PlayerController.crossfadeSession) return;
    motionAnimations.get(node)?.cancel();
    const animation = node.animate(frames, { duration, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    motionAnimations.set(node, animation);
    const cleanup = () => {
      if (motionAnimations.get(node) === animation) motionAnimations.delete(node);
    };
    animation.finished.then(cleanup, cleanup);
  }

  function captureLayoutMotion() {
    const overlay = $('fullLyricsPlayer');
    if (!opened || !overlay?.animate || reducedMotion?.matches ||
        document.body.classList.contains('performance-mode')) return [];
    const nodes = overlay.querySelectorAll('.full-lyrics-cover, .full-lyrics-track-info, .full-lyrics-controls, .full-lyrics-lyrics-side, .full-lyrics-queue');
    const positions = Array.from(nodes, node => [node, node.getBoundingClientRect()]);
    // Read the current visual positions before cancelling an interrupted move.
    for (const [node] of positions) motionAnimations.get(node)?.cancel();
    return positions;
  }

  function animateLayoutMotion(positions) {
    const targets = positions.map(([node, before]) => [node, before, node.getBoundingClientRect()]);
    for (const [node, before, after] of targets) {
      if (!before.width || !before.height || !after.width || !after.height) continue;
      const x = before.left - after.left, y = before.top - after.top;
      const scaleX = before.width / after.width, scaleY = before.height / after.height;
      if (Math.abs(x) + Math.abs(y) + Math.abs(before.width - after.width) + Math.abs(before.height - after.height) < 1) continue;
      animateMotion(node, [
        { transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`, transformOrigin: '0 0' },
        { transform: 'none', transformOrigin: '0 0' }
      ], 380);
    }
  }

  reducedMotion?.addEventListener?.('change', () => {
    for (const animation of motionAnimations.values()) animation.cancel();
    motionAnimations.clear();
  });

  function clearPastLyrics() {
    if (!pastLyricsState) return;
    const { am, entries, count } = pastLyricsState;
    am?.toggleAttribute('data-yl-hide-past', false);
    for (let i = 0; i < count; i++) entries[i].line.classList.remove('youtify-past-lyric');
    pastLyricsState = null;
  }

  function updatePastLyrics() {
    const mini = $('playerEmbedLyricsContent');
    const pane = opened ? $('fullLyricsContent') : mini?.hasAttribute('data-dev-big-lyrics') && mini.getClientRects().length ? mini : null;
    if (!pane) { clearPastLyrics(); return false; }
    const am = pane.querySelector('am-lyrics');
    const root = am ? am.shadowRoot : pane;
    const track = queue[currentTrackIndex];
    const data = am ? am.lyrics : lyricsManager?.parsedLines;
    const synced = am ? !am.cachedIsUnsynced && !am.isLoading : lyricsManager?.hasSyncedLyrics();
    if (!hidePastLyrics || !root || !track || !synced || !data?.length ||
        (am && lyricsManager?.amTrackKey && lyricsManager.amTrackKey !== lyricsManager.getLyricsTrackId(track))) {
      clearPastLyrics();
      return false;
    }
    // The native renderer replaces its line cache on redraw. The fallback
    // renderer supplies a revision for each new set of rows.
    const revision = am ? am.cachedLineArray : pane.dataset.lyricsRevision;
    const ended = !!audio.ended;
    if (!pastLyricsState || pastLyricsState.root !== root || pastLyricsState.data !== data ||
        pastLyricsState.revision !== revision || pastLyricsState.track !== track || pastLyricsState.ended !== ended) {
      clearPastLyrics();
      am?.toggleAttribute('data-yl-hide-past', true);
      const lines = root.querySelectorAll(am ? '.lyrics-line[id^="lyrics-line-"]' : '.lyrics-line[data-index]');
      if (!lines.length) return false;
      let lastEndMs = 0;
      const entries = Array.from(lines, line => {
        const index = Number(am ? line.id.slice('lyrics-line-'.length) : line.dataset.index);
        const lyric = data[index];
        const start = Number(lyric?.startMs ?? lyric?.timestamp);
        const explicitEnd = Number(lyric?.endMs ?? lyric?.endtime ??
          (Number(lyric?.durMs) > 0 ? start + Number(lyric.durMs) : NaN));
        let endMs = Number.isFinite(explicitEnd) && explicitEnd > start ? explicitEnd : NaN;
        if (!Number.isFinite(endMs)) {
          for (let j = index + 1; j < data.length; j++) {
            const next = Number(data[j]?.startMs ?? data[j]?.timestamp);
            if (Number.isFinite(next) && next > start) { endMs = next; break; }
          }
        }
        if (Number.isFinite(endMs)) lastEndMs = Math.max(lastEndMs, endMs);
        let at = Infinity;
        if (Number.isFinite(start) && start >= 0) {
          if (ended) at = start;
          else if (Number.isFinite(endMs)) at = Math.max(start, endMs + 80);
        }
        return { line, at };
      }).sort((a, b) => a.at - b.at);
      pastLyricsState = { am, root, data, revision, track, ended, entries, lastEndMs, count: 0 };
    }
    if (am && !root.getElementById('youtify-hide-past-lyrics-style')) {
      const sheet = document.createElement('style');
      sheet.id = 'youtify-hide-past-lyrics-style';
      sheet.textContent = `:host([data-yl-fullscreen][data-yl-hide-past]) .lyrics-line.youtify-past-lyric {
        opacity: 0 !important;
        pointer-events: auto !important;
        transition: opacity .24s ease;
      }
      :host([data-yl-fullscreen][data-yl-hide-past]) .lyrics-line.youtify-past-lyric:focus-visible {
        opacity: 1 !important;
      }
      @media (hover: hover) {
        :host([data-yl-fullscreen][data-yl-hide-past]) .lyrics-line.youtify-past-lyric:hover:not(:focus-visible) {
          opacity: var(--full-lyrics-past-hover-opacity, 1) !important;
        }
      }`;
      root.appendChild(sheet);
    }

    const playedMs = Math.max(0,
      (Number(lyricsManager?.getLyricsPlaybackSeconds?.()) || 0) * 1000
      - (Number(lyricsManager?.amOffsetMs) || 0));
    const state = pastLyricsState;
    const { entries } = state;
    // Touch only rows crossing a fade boundary, including on backwards seeks.
    while (state.count < entries.length && entries[state.count].at !== Infinity && entries[state.count].at <= playedMs) {
      entries[state.count++].line.classList.add('youtify-past-lyric');
    }
    while (state.count > 0 && entries[state.count - 1].at > playedMs) {
      entries[--state.count].line.classList.remove('youtify-past-lyric');
    }
    return state.count === entries.length && (ended || state.lastEndMs <= playedMs - 320);
  }

  function setHidePastLyrics(enabled) {
    hidePastLyrics = !!enabled;
    $('fullLyricsPlayer')?.toggleAttribute('data-hide-past-lyrics', hidePastLyrics);
    $('playerEmbedLyricsContent')?.toggleAttribute('data-hide-past-lyrics', hidePastLyrics);
    try { localStorage.setItem('youtify_fullscreen_hide_past_lyrics', hidePastLyrics ? '1' : '0'); } catch {}
    if (!hidePastLyrics) clearPastLyrics();
    if (opened) syncEndingInfo(); else updatePastLyrics();
  }

  function renderQueue() {
    const panel = $('fullLyricsQueuePanel');
    const list = $('fullLyricsQueueList');
    if (!opened || !list || panel?.hidden) return;

    const queued = userQueue.map((track, index) => ({ track, index, queued: true }));
    let upcoming = [];
    if (queue.length && !isShuffle && repeatMode !== 'one') {
      const current = uqReturnIndex >= 0 ? uqReturnIndex : currentTrackIndex;
      const count = repeatMode === 'all' && current >= 0 ? queue.length : queue.length - current - 1;
      upcoming = Array.from({ length: count }, (_, offset) => {
        const index = (current + offset + 1) % queue.length;
        return { track: queue[index], index };
      });
    } else if (queue.length && (repeatMode === 'one' || !queued.length)) {
      const index = PlayerController.getNextIndex();
      if (queue[index]) upcoming = [{ track: queue[index], index, automatic: true }];
    }

    // Compare displayed fields directly. Imported album art can be megabytes
    // of base64, and serializing it made even an unchanged queue expensive.
    const repeatingCurrent = repeatMode === 'one';
    const groups = [queued, upcoming].map(rows => rows.map(({ track, index, automatic }) =>
      [index, automatic, track.uid, track.title, track.artist, track.albumArt, track.duration]));
    if (queueSnapshot?.repeatingCurrent === repeatingCurrent && groups.every((group, g) => {
      const previous = queueSnapshot.groups[g];
      return group.length === previous.length && group.every((row, i) =>
        row.every((value, j) => value === previous[i][j]));
    })) {
      resumeQueueRender?.();
      return;
    }
    queueSnapshot = { groups, repeatingCurrent };
    if (queueRenderFrame != null) cancelAnimationFrame(queueRenderFrame);
    queueRenderFrame = null;
    resumeQueueRender = null;

    function* addRows(rows, heading) {
      if (!rows.length) return;
      const caption = document.createElement('p');
      caption.textContent = heading;
      yield caption;
      for (const { track, index, queued: isQueued, automatic } of rows) {
        const button = document.createElement('button');
        button.type = 'button';
        const cover = document.createElement('span');
        cover.className = 'full-lyrics-queue-art';
        cover.setAttribute('aria-hidden', 'true');
        if (track.albumArt) {
          const art = document.createElement('img');
          art.alt = '';
          art.loading = 'lazy';
          art.src = track.albumArt;
          art.onerror = () => art.remove();
          cover.append(art);
        }
        const label = document.createElement('span');
        const title = document.createElement('strong');
        title.textContent = track.title || 'Unknown track';
        const artist = document.createElement('small');
        artist.textContent = track.artist || '';
        label.append(title, artist);
        button.append(cover, label);
        if (Number(track.duration) > 0) {
          const length = document.createElement('time');
          length.textContent = formatTime(Number(track.duration));
          button.append(length);
        }
        button.onclick = () => {
          panel.focus({ preventScroll: true });
          if (isQueued) uqPlayAt(index);
          else if (automatic && repeatMode !== 'one') nextTrack(0, false);
          else playTrackAtIndex(0, audio, index);
        };
        yield button;
      }
    }

    function* queueNodes() {
      // Repeat One repeats the current song before consuming the manual queue.
      if (repeatingCurrent) yield* addRows(upcoming, 'Repeat one');
      yield* addRows(queued, 'Queued tracks');
      if (!repeatingCurrent) yield* addRows(upcoming, queued.length ? 'After the queue' : 'Coming up');
      if (!queued.length && !upcoming.length) {
        const empty = document.createElement('p');
        empty.textContent = 'Nothing queued';
        yield empty;
      }
    }

    const rows = queueNodes();
    let first = true;
    const appendChunk = () => {
      queueRenderFrame = null;
      if (!opened || panel?.hidden) return;
      const fragment = document.createDocumentFragment();
      // Build the visible rows before the first paint and yield between
      // batches so a long list does not interrupt playback or scrolling.
      for (let i = 0; i < 32; i++) {
        const row = rows.next();
        if (row.done) { resumeQueueRender = null; break; }
        fragment.append(row.value);
      }
      if (first) list.replaceChildren(fragment);
      else list.append(fragment);
      first = false;
      resumeQueueRender?.();
    };
    resumeQueueRender = () => {
      if (queueRenderFrame == null && opened && !panel?.hidden) {
        queueRenderFrame = requestAnimationFrame(appendChunk);
      }
    };
    appendChunk();
  }

  function toggleQueue(force) {
    const panel = $('fullLyricsQueuePanel');
    const lyrics = $('fullLyricsContent');
    if (!panel) return false;
    automaticEndingQueue = false;
    const show = force ?? panel.hidden;
    panel.hidden = !show;
    panel.inert = !show;
    panel.setAttribute('aria-hidden', String(!show));
    if (lyrics) {
      lyrics.hidden = show;
      lyrics.inert = show;
      lyrics.setAttribute('aria-hidden', String(show));
    }
    const info = $('fullLyricsEndingInfo');
    if (info) {
      info.toggleAttribute('hidden', show);
      info.inert = show;
    }
    const button = $('fullLyricsQueueButton');
    button?.setAttribute('aria-expanded', String(show));
    button?.setAttribute('aria-pressed', String(show));
    $('fullLyricsShowLyrics')?.setAttribute('aria-pressed', String(!show));
    if (show) renderQueue();
    else if (opened) {
      if (lyricsManager?.amEl?.parentElement === lyrics) lyricsManager.handleTimeUpdate();
      syncEndingInfo();
      recenter();
    }
    return show;
  }

  function setLayout(layout) {
    if (!['classic', 'minimal', 'immersive', 'compact'].includes(layout)) layout = 'classic';
    const overlay = $('fullLyricsPlayer');
    if (!overlay) return;
    const positions = overlay.dataset.layout === layout ? [] : captureLayoutMotion();
    overlay.dataset.layout = layout;
    try { localStorage.setItem('youtify_fullscreen_layout', layout); } catch {}
    if (opened) recenter();
    animateLayoutMotion(positions);
  }

  function setPlayerSide(side) {
    const overlay = $('fullLyricsPlayer');
    if (!overlay) return;
    const right = side === 'right';
    const positions = overlay.dataset.playerSide === (right ? 'right' : 'left') ? [] : captureLayoutMotion();
    overlay.dataset.playerSide = right ? 'right' : 'left';
    const swap = $('fullLyricsSwapSide');
    if (swap) {
      swap.title = right ? 'Move player to the left' : 'Move player to the right';
      swap.setAttribute('aria-label', swap.title);
    }
    try { localStorage.setItem('youtify_fullscreen_player_side', overlay.dataset.playerSide); } catch {}
    if (opened) recenter();
    animateLayoutMotion(positions);
  }

  function recenter() {
    const pane = $('fullLyricsContent');
    if (!opened || !pane?.clientHeight) return;
    pane.style.setProperty('--full-lyrics-edge-space', pane.clientHeight / 2 + 'px');
    if (lyricsManager?.amActive) {
      lyricsManager.placeAm();
      updatePastLyrics();
      if (!lyricsManager.amEl?.isUserScrolling && Date.now() >= Number(pane.dataset.followAfter || 0)) {
        lyricsManager.jumpAmToCurrentLine(false, true);
      }
      return;
    }
    centerFallbackLyrics(pane, 'instant');
  }

  function centerFallbackLyrics(pane, behavior) {
    if (!opened || !pane.clientHeight || Number(pane.dataset.followAfter) > Date.now() ||
        pane.querySelector('.lyrics-find')?.value) return;
    const line = pane.querySelector('.lyrics-line.active');
    if (line) {
      const top = Utils.centeredLyricsTop(pane, line);
      if (Math.abs(pane.scrollTop - top) > 1) pane.scrollTo({ top, behavior });
    }
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }

  function syncTrackInfo() {
    const track = queue?.[currentTrackIndex];
    const img = $('playerImg');

    if (!opened) return;
    if (sourcePicker && sourcePicker.track !== track) closeSourcePicker();
    syncSettingsLyrics();
    const artwork = track?.albumArt || (track && img?.style.display !== 'none' && img?.getAttribute('src')) || '';
    const cover = $('fullLyricsArt');
    if (artwork && cover?.getAttribute('src') !== artwork) {
      cover.onload = () => animateMotion(cover, [{ opacity: 0 }, { opacity: 1 }]);
      cover.setAttribute('src', artwork);
    }
    if (!artwork && cover?.hasAttribute('src')) cover.removeAttribute('src');
    cover?.setAttribute('alt', artwork ? `${track.title} album art` : '');

    for (const [id, text] of [['fullLyricsTitle', track?.title || 'No track playing'],
      ['fullLyricsArtist', track?.artist || 'Select a track to play']]) {
      const node = $(id);
      if (node && node.textContent !== text) {
        node.textContent = text;
        animateMotion(node, revealFrames);
      }
    }
    if ($('fullLyricsQueuePanel')?.hidden === false) renderQueue();
    syncEndingInfo();
  }

  function syncEndingInfo() {
    if (!opened) return;
    const track = queue[currentTrackIndex];
    const lyricsEnded = hidePastLyrics && updatePastLyrics();
    const position = lyricsManager?.getLyricsPlaybackSeconds?.() ?? audio.currentTime;
    const remaining = audio.duration - position;
    const shortOutro = lyricsEnded && !!lyricsManager?.amFade &&
      Number.isFinite(audio.duration) && audio.duration > 0 && remaining <= 4;
    if (!lyricsEnded || track !== endingQueueTrack) {
      const restoreLyrics = automaticEndingQueue;
      automaticEndingQueue = false;
      endingQueueTrack = null;
      if (restoreLyrics) toggleQueue(false);
    }
    if (lyricsEnded && !shortOutro && track && endingQueueTrack !== track) {
      // Remember this outro so the Lyrics button can override the automatic view.
      endingQueueTrack = track;
      if ($('fullLyricsQueuePanel')?.hidden) {
        toggleQueue(true);
        automaticEndingQueue = true;
      }
    }
    const info = $('fullLyricsEndingInfo');
    if (!info || info.hidden) return;
    const nextIndex = track && !shortOutro && !audio.ended && remaining > 0 && remaining <= 10
      ? PlayerController.getNextIndex() : -1;
    const next = nextIndex === currentTrackIndex ? null : queue[nextIndex];
    const card = $('fullLyricsNextTrack');
    const credits = $('fullLyricsCredits');
    const setText = (id, value) => {
      const node = $(id);
      if (node.textContent === value) return;
      node.textContent = value;
      node.title = value;
    };
    card.toggleAttribute('hidden', !next);
    credits.inert = !!next;
    if (next) {
      credits.hidden = true;
      setText('fullLyricsNextTitle', next.title || 'Unknown track');
      setText('fullLyricsNextArtist', next.artist || '');
      const art = $('fullLyricsNextArt');
      const artwork = next.albumArt || '';
      if (artwork !== (art.getAttribute('src') || '')) {
        art.hidden = !artwork;
        if (artwork) art.src = artwork;
        else art.removeAttribute('src');
      }
      return;
    }

    const pane = $('fullLyricsContent');
    const am = pane.querySelector('am-lyrics');
    const loadedAm = am?.lyrics?.length && !am.isLoading ? am : null;
    const fallback = pane.querySelector('.lyrics-source-label');
    const saved = fallback && track ? lyricsManager?.cache?.get(lyricsManager.getLyricsTrackId(track))?.amData : null;
    const attribution = loadedAm ? Utils.amLyricsCredits(loadedAm) : saved;
    const source = String(attribution?.source || fallback?.textContent || '').trim();
    const writers = String(attribution?.songwriters || '').trim();
    const provider = Utils.lyricsProviderLabel(attribution, source, loadedAm?.__youtifyHybrid);
    credits.toggleAttribute('hidden', !source && !writers);
    $('fullLyricsSourceRow').toggleAttribute('hidden', !source);
    $('fullLyricsWritersRow').toggleAttribute('hidden', !writers);
    setText('fullLyricsLyricsSource', provider);
    setText('fullLyricsSongwriters', writers);
    const switchSource = $('fullLyricsSwitchSource');
    switchSource.toggleAttribute('hidden', !loadedAm || !source);
    switchSource.disabled = !!lyricsManager?.isFetching;
  }

  function syncPlayback() {
    if (!opened) return;
    const duration = Number.isFinite(audio?.duration) ? audio.duration : 0;
    const progress = $('fullLyricsProgress');
    const rawPreview = progress?.dataset.previewSeconds;
    const preview = rawPreview === undefined ? NaN : Number(rawPreview);
    const liveCurrent = Number.isFinite(audio?.currentTime) ? audio.currentTime : 0;
    const current = Math.max(0, Math.min(duration,
      Number.isFinite(preview) ? preview : liveCurrent));
    const percent = duration > 0 ? Math.min(100, Math.max(0, current / duration * 100)) : 0;
    const currentText = formatTime(current), durationText = formatTime(duration);
    const setTextIfChanged = (id, value) => {
      const node = $(id);
      if (node && node.textContent !== value) node.textContent = value;
    };
    const setAttributeIfChanged = (node, name, value) => {
      if (node.getAttribute(name) !== value) node.setAttribute(name, value);
    };
    setTextIfChanged('fullLyricsCurrentTime', currentText);
    setTextIfChanged('fullLyricsDuration', durationText);
    if (progress) {
      setAttributeIfChanged(progress, 'aria-valuemax', String(Math.round(duration)));
      setAttributeIfChanged(progress, 'aria-valuenow', String(Math.min(Math.round(duration), Math.round(current))));
      setAttributeIfChanged(progress, 'aria-valuetext', currentText + ' of ' + durationText);
    }
    const fill = $('fullLyricsProgressFill');
    const width = `${percent}%`;
    if (fill && fill.style.width !== width) fill.style.width = width;

    const playing = isPlaying1 || isPlaying2;
    const button = $('fullLyricsPlayBtn');
    const label = playing ? 'Pause' : 'Play';
    if (button && button.getAttribute('aria-label') !== label) {
      button.title = label;
      button.setAttribute('aria-label', label);
      const icon = $('fullLyricsPlayIcon');
      if (icon) icon.innerHTML = playing
        ? '<rect x="6.4" y="5.3" width="4.3" height="13.4" rx="1.8"></rect><rect x="13.3" y="5.3" width="4.3" height="13.4" rx="1.8"></rect>'
        : '<path d="M8.5 6.4c0-.9 1-1.4 1.8-.9l8 5.2a1.5 1.5 0 0 1 0 2.6l-8 5.2c-.8.5-1.8 0-1.8-.9z"></path>';
    }
    syncEndingInfo();
  }

  function mirrorLyrics() {
    const source = $('lyricsContent');
    const target = $('fullLyricsContent');
    if (!opened || !source || !target) return;
    if (lyricsManager?.amActive) {
      lyricsManager.placeAm();
      syncEndingInfo();
      return;
    }
    clearPastLyrics();
    mirrorLyricsContent(source, target);
    syncEndingInfo();
    centerFallbackLyrics(target, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  }

  function open() {
    const overlay = $('fullLyricsPlayer');
    if (!overlay || opened) return;

    opened = true;
    overlay.inert = false;
    overlay.style.display = '';
    // Commit the hidden state so the first opening can transition as well.
    void overlay.offsetWidth;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('full-lyrics-open');
    syncTrackInfo();
    syncPlayback();
    if ($('fullLyricsShuffle')) syncFullLyricsModes();
    if (lyricsManager) {
      lyricsManager.isOpen = true;
      const track = queue?.[currentTrackIndex];
      if (track) {
        lyricsManager.onTrackChange();
      } else {
        lyricsManager.showEmpty();
      }
    }

    mirrorLyrics();
    recenter();
    overlay.focus?.({ preventScroll: true });
  }

  function close() {
    const overlay = $('fullLyricsPlayer');
    if (!overlay || !opened) return;
    opened = false;
    closeSourcePicker();
    $('fullLyricsSettingsDialog')?.close();
    overlay.inert = true;
    for (const animation of motionAnimations.values()) animation.cancel();
    motionAnimations.clear();
    endingQueueTrack = null;
    clearPastLyrics();
    toggleQueue(false);
    overlay.classList.remove('open', 'full-lyrics-toolbar-near');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('full-lyrics-open');
    if (document.body.classList.contains('yc-chat-open')) window.YoutifyChat?.refreshVisible();
    $('playerImg')?.focus({ preventScroll: true });

    // If the normal lyrics panel is not open and the desktop embedded player
    // is not using lyrics, release the manager's live state so the existing
    // Lyrics button still toggles normally after this view is closed.
    if (lyricsManager &&
        !document.getElementById('lyricsPanel')?.classList.contains('open') &&
        !(typeof PlayerEmbed !== 'undefined' && PlayerEmbed.isEmbedActive())) {
      lyricsManager.isOpen = false;
    }
  }

  function seek(event) {
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const bar = $('fullLyricsProgress');
    if (!bar) return;
    PlayerController.seekTo(event);
    syncPlayback();
  }

  return {
    open, close, mirrorLyrics, syncTrackInfo, syncPlayback, seek, toggleQueue, renderQueue, setLayout, setPlayerSide, recenter, syncEndingInfo,
    setHidePastLyrics, updatePastLyrics,
    isOpen: () => opened,
    openSourcePicker, closeSourcePicker, openSettings, syncSettingsLyrics
  };
})();

// Native shared-element transition between the Big Lyrics app layout's
// mini player and fullscreen lyrics. Active automatically in that layout
// when browser support and visibility conditions allow it.
const BigLyricsMorph = (() => {
  const ROOT_CLASS = 'youtify-big-lyrics-view-transition';
  let active = null;
  let revision = 0;

  const $ = id => document.getElementById(id);

  // Each browser snapshot uses the ACTUAL miniature / fullscreen element.
  // No copied sliders, text nodes, or hand-authored geometry animations.
  const pairs = [
    ['youtify-vt-art', '#player #playerImg', '#fullLyricsPlayer #fullLyricsArt'],
    ['youtify-vt-title', '#player #playerTitle', '#fullLyricsPlayer #fullLyricsTitle'],
    ['youtify-vt-artist', '#player #playerArtist', '#fullLyricsPlayer #fullLyricsArtist'],
    ['youtify-vt-progress', '#player .progress-section', '#fullLyricsPlayer .full-lyrics-progress-row'],
    ['youtify-vt-transport', '#player .player-controls', '#fullLyricsPlayer .full-lyrics-buttons'],
    ['youtify-vt-mute', '#player #volumebutton', '#fullLyricsPlayer #fullLyricsMute'],
    ['youtify-vt-volume', '#player .player-right .volume-slider', '#fullLyricsPlayer #fullLyricsVolume'],
    ['youtify-vt-lyrics', '#player #playerEmbedLyricsContent', '#fullLyricsPlayer #fullLyricsContent']
  ];

  function supported() {
    return document.body.classList.contains('big-lyrics-layout') &&
      !document.body.classList.contains('performance-mode') &&
      window.innerWidth > 860 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      typeof document.startViewTransition === 'function' &&
      $('fullLyricsPlayer')?.dataset.layout !== 'minimal';
  }

  function miniLyricsVisible() {
    const embed = $('playerEmbed');
    const stage = $('playerEmbedStage');
    const lyrics = $('playerEmbedLyricsContent');
    if (!embed || !lyrics || stage?.classList.contains('flipped') ||
        stage?.classList.contains('show-queue')) return false;
    const rect = embed.getBoundingClientRect();
    const style = getComputedStyle(embed);
    if (style.display === 'none' || style.visibility === 'hidden' ||
        rect.width < 100 || rect.height < 70 ||
        rect.bottom < 70 || rect.top > window.innerHeight - 70 ||
        rect.left > window.innerWidth - 50 || rect.right < 50) return false;
    const am = lyricsManager?.amEl;
    const rendered = lyricsManager?.amActive && am?.parentElement === lyrics
      ? am.shadowRoot : lyrics;
    return !!rendered?.querySelector('.lyrics-line:not(.lyrics-footer)');
  }

  function visible(node) {
    if (!node) return false;
    const rect = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    return style.display !== 'none' && style.visibility !== 'hidden' &&
      rect.width > 2 && rect.height > 2 &&
      rect.right > 0 && rect.bottom > 0 &&
      rect.left < window.innerWidth && rect.top < window.innerHeight;
  }

  function selectPairs(opening) {
    return pairs.map(([name, miniSelector, fullSelector]) => {
      const mini = document.querySelector(miniSelector);
      const full = document.querySelector(fullSelector);
      return { name, oldNode: opening ? mini : full, newNode: opening ? full : mini };
    }).filter(pair => visible(pair.oldNode));
  }

  function cleanup(state) {
    if (!state || state.cleaned) return;
    state.cleaned = true;
    for (const [node, priorName] of state.priorStyles) {
      node.style.viewTransitionName = priorName;
    }
    if (active === state) {
      active = null;
      document.documentElement.classList.remove(ROOT_CLASS);
    }
  }

  function cancel() {
    if (!active) return;
    const state = active;
    ++revision;
    active = null;
    // The update callback checks revision before changing the page.
    try { state.transition?.skipTransition(); } catch {}
    cleanup(state);
    document.documentElement.classList.remove(ROOT_CLASS);
  }

  function changeNormally(opening) {
    if (opening) {
      if (!FullLyricsPlayer.isOpen()) FullLyricsPlayer.open();
    } else {
      if (FullLyricsPlayer.isOpen()) FullLyricsPlayer.close();
      if (lyricsManager?.amActive &&
          document.body.classList.contains('big-lyrics-layout')) {
        lyricsManager.placeAm();
      }
    }
  }

  function navigate(opening) {
    cancel();
    if (opening === FullLyricsPlayer.isOpen()) return;

    if (!supported() || (opening && !miniLyricsVisible())) {
      changeNormally(opening);
      return;
    }
    // On exit, the original mini panel will reappear after closing; there
    // are no cached destinations that can become stale during playback.
    const selected = selectPairs(opening);
    if (!selected.some(pair => pair.name === 'youtify-vt-art') ||
        !selected.some(pair => pair.name === 'youtify-vt-transport') ||
        !selected.some(pair => pair.name === 'youtify-vt-lyrics')) {
      changeNormally(opening);
      return;
    }

    const state = { revision: ++revision, cleaned: false, priorStyles: new Map(), transition: null };
    const name = (node, value) => {
      if (!node) return;
      if (!state.priorStyles.has(node)) state.priorStyles.set(node, node.style.viewTransitionName);
      node.style.viewTransitionName = value;
    };

    try {
      for (const pair of selected) name(pair.oldNode, pair.name);
      document.documentElement.classList.add(ROOT_CLASS);
      active = state;
      state.transition = document.startViewTransition(() => {
        if (state.revision !== revision) return;
        for (const pair of selected) name(pair.oldNode, 'none');
        // View Transition callbacks run while rendering is suspended:
        // never await requestAnimationFrame here (it cannot run yet).
        changeNormally(opening);
        for (const pair of selected) {
          if (visible(pair.newNode)) name(pair.newNode, pair.name);
        }
      });
      state.transition.finished.then(() => cleanup(state), () => cleanup(state));
    } catch (error) {
      console.warn('Big Lyrics browser transition unavailable:', error);
      cleanup(state);
      changeNormally(opening);
    }
  }

  const open = () => navigate(true);
  const close = () => navigate(false);

  window.addEventListener('resize', cancel);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancel();
  });
  document.addEventListener('DOMContentLoaded', () => {
    for (const id of ['fullLyricsSwapSide', 'fullLyricsQueueButton', 'fullLyricsShowLyrics']) {
      $(id)?.addEventListener('click', cancel, true);
    }
    $('fullLyricsSettingsOptions')?.addEventListener('change', cancel, true);
    $('audioPlayer')?.addEventListener('loadstart', cancel);
    $('audioPlayer2')?.addEventListener('loadstart', cancel);
  });

  return { open, close };
})();

function openFullLyricsPlayer() {
  BigLyricsMorph.open();
}

function closeFullLyricsPlayer() {
  BigLyricsMorph.close();
}

function seekFullLyricsProgress(event) {
  FullLyricsPlayer.seek(event);
}

document.addEventListener('DOMContentLoaded', () => {
  // Auto-hide the fullscreen action toolbar until the pointer approaches it.
  const fullLyricsOverlay = document.getElementById('fullLyricsPlayer');
  const fullLyricsToolbar = fullLyricsOverlay?.querySelector('.full-lyrics-topbar');
  if (fullLyricsOverlay && fullLyricsToolbar) {
    const hoverEnabled = window.matchMedia('(hover: hover) and (pointer: fine)');
    fullLyricsOverlay.addEventListener('pointermove', event => {
      if (!hoverEnabled.matches || event.pointerType === 'touch') return;
      const rect = fullLyricsToolbar.getBoundingClientRect();
      const distance = 85;
      const isNear = event.clientX >= rect.left - distance &&
        event.clientX <= rect.right + distance &&
        event.clientY >= rect.top - distance &&
        event.clientY <= rect.bottom + distance;
      fullLyricsOverlay.classList.add('full-lyrics-pointer-active');
      fullLyricsOverlay.classList.toggle('full-lyrics-toolbar-near', isNear);
    });
    fullLyricsOverlay.addEventListener('pointerleave', () => {
      fullLyricsOverlay.classList.remove('full-lyrics-toolbar-near');
    });
    fullLyricsOverlay.addEventListener('keydown', event => {
      if (event.key === 'Tab') fullLyricsOverlay.classList.remove('full-lyrics-pointer-active');
    });
    fullLyricsOverlay.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch') {
        fullLyricsOverlay.classList.remove('full-lyrics-pointer-active');
        fullLyricsOverlay.classList.add('full-lyrics-toolbar-near');
      }
    });
  }
  let hidePastPreference = false;
  try { hidePastPreference = localStorage.getItem('youtify_fullscreen_hide_past_lyrics') === '1'; } catch {}
  FullLyricsPlayer.setHidePastLyrics(hidePastPreference);

  const queueButton = document.getElementById('fullLyricsQueueButton');
  if (queueButton) queueButton.onclick = () => FullLyricsPlayer.toggleQueue();
  const showLyrics = document.getElementById('fullLyricsShowLyrics');
  if (showLyrics) showLyrics.onclick = () => FullLyricsPlayer.toggleQueue(false);
  let layout, playerSide;
  try {
    layout = localStorage.getItem('youtify_fullscreen_layout');
    playerSide = localStorage.getItem('youtify_fullscreen_player_side');
  } catch {}
  FullLyricsPlayer.setLayout(layout);
  FullLyricsPlayer.setPlayerSide(playerSide);
  document.getElementById('fullLyricsSwapSide')?.addEventListener('click', () => {
    FullLyricsPlayer.setPlayerSide(fullLyricsOverlay.dataset.playerSide === 'right' ? 'left' : 'right');
  });
  const pane = document.getElementById('fullLyricsContent');
  if (pane) {
    // An active line can finish while the pointer is still where the user clicked.
    // Re-enable hover previews when the user actually moves the pointer.
    pane.addEventListener('click', event => {
      if (event.detail > 0 && event.composedPath().some(node => node.classList?.contains('lyrics-line'))) {
        pane.setAttribute('data-lyric-pointer-seek', '');
      }
    }, true);
    const restoreLyricHover = () => pane.removeAttribute('data-lyric-pointer-seek');
    pane.addEventListener('pointermove', restoreLyricHover, { passive: true });
    pane.addEventListener('pointerleave', restoreLyricHover);
  }
  if (pane && typeof ResizeObserver !== 'undefined') new ResizeObserver(FullLyricsPlayer.recenter).observe(pane);
  else window.addEventListener('resize', FullLyricsPlayer.recenter);

  const nextArt = document.getElementById('fullLyricsNextArt');
  nextArt?.addEventListener('error', () => { nextArt.hidden = true; });
  document.getElementById('fullLyricsSwitchSource')?.addEventListener('click', FullLyricsPlayer.openSourcePicker);
  document.getElementById('fullLyricsSourceClose')?.addEventListener('click', FullLyricsPlayer.closeSourcePicker);
  const sourcePicker = document.getElementById('fullLyricsSourcePicker');
  sourcePicker?.addEventListener('close', () => {
    if (!sourcePicker.open) FullLyricsPlayer.closeSourcePicker();
  });

  const settingsDialog = document.getElementById('fullLyricsSettingsDialog');
  document.getElementById('fullLyricsSettingsButton')?.addEventListener('click', FullLyricsPlayer.openSettings);
  document.getElementById('miniBigLyricsSource')?.addEventListener('click', () => { settingsDialog?.close(); FullLyricsPlayer.openSourcePicker(); });
  document.getElementById('fullLyricsSettingsClose')?.addEventListener('click', () => settingsDialog?.close());
  const settingsOptions = document.getElementById('fullLyricsSettingsOptions');
  settingsDialog?.querySelector('.full-lyrics-settings-links')?.addEventListener('click', event => {
    const link = event.target.closest('a');
    const heading = link && document.getElementById(link.hash.slice(1));
    if (!heading) return;
    event.preventDefault();
    heading.focus({ preventScroll: true });
    const offset = heading.parentElement.getBoundingClientRect().top - settingsOptions.getBoundingClientRect().top;
    const inset = parseFloat(getComputedStyle(settingsOptions).paddingTop);
    settingsOptions.scrollTo({ top: settingsOptions.scrollTop + offset - inset });
  });
  settingsOptions?.addEventListener('change', ({ target: input }) => {
    switch (input.name) {
      case 'layout': FullLyricsPlayer.setLayout(input.value); break;
      case 'karaoke': lyricsManager?.setKaraokeEnabled(input.checked); break;
      case 'hidePast': FullLyricsPlayer.setHidePastLyrics(input.checked); break;
      case 'motion': LyricsBackdrop.setMotion(input.checked); break;
      case 'spacing': lyricsManager?.setSpacing(Number(input.value)); break;
      case 'focus': lyricsManager?.toggleFocus(); break;
    }
  });
  settingsOptions?.addEventListener('click', event => {
    const button = event.target.closest('[data-am-action]');
    if (!button || button.disabled || !lyricsManager) return;
    lyricsManager.onAmBarAction(button.dataset.amAction, event);
  });

  const cover = document.getElementById('fullLyricsArt');
  cover?.addEventListener('load', () => cover.removeAttribute('data-unavailable'));
  cover?.addEventListener('error', () => cover.setAttribute('data-unavailable', ''));
  document.getElementById('fullLyricsProgress')?.addEventListener('keydown', event => {
    const targets = { ArrowLeft: audio.currentTime - 5, ArrowDown: audio.currentTime - 5,
      ArrowRight: audio.currentTime + 5, ArrowUp: audio.currentTime + 5, Home: 0, End: audio.duration };
    const time = targets[event.key];
    if (!Number.isFinite(time)) return;
    event.preventDefault();
    event.stopPropagation();
    PlayerController.seekSeconds(time);
    FullLyricsPlayer.syncPlayback();
  });
  const playerImg = document.getElementById('playerImg');
  if (playerImg) {
    playerImg.setAttribute('role', 'button');
    playerImg.setAttribute('tabindex', '0');
    playerImg.setAttribute('title', 'Open lyrics');
    playerImg.addEventListener('click', openFullLyricsPlayer);
    playerImg.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFullLyricsPlayer();
      }
    });
  }

  for (const player of [audio, audio2]) {
    for (const event of ['timeupdate', 'loadedmetadata', 'play', 'pause', 'durationchange', 'seeked', 'ended']) {
      player.addEventListener(event, () => {
        if (player !== audio) return;
        FullLyricsPlayer.syncPlayback();
      });
    }
  }

  const source = document.getElementById('lyricsContent');
  if (source) {
    new MutationObserver(() => FullLyricsPlayer.mirrorLyrics()).observe(source, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  FullLyricsPlayer.syncTrackInfo();
  FullLyricsPlayer.syncPlayback();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && FullLyricsPlayer.isOpen() && !document.getElementById('fullLyricsSourcePicker')?.open) {
    if (e.defaultPrevented || document.getElementById('fullLyricsSettingsDialog')?.open) return;
    e.preventDefault();
    const queueButton = document.getElementById('fullLyricsQueueButton');
    if (queueButton?.getAttribute('aria-expanded') === 'true') {
      FullLyricsPlayer.toggleQueue(false);
      queueButton.focus();
    } else {
      closeFullLyricsPlayer();
    }
  }
});

// ============================================================================
// EMBEDDED PLAYER LYRICS / EQ SWAP (desktop empty-space panel)
// ============================================================================
// On desktop widths the empty space under the player controls hosts a
// two-sided embedded card: lyrics on one face, EQ on the other, swapped
// with a flip animation. On narrower layouts (embed hidden by CSS) the
// lyrics/EQ buttons fall back to the original slide-out panels untouched.
const PlayerEmbed = (function () {
  const embedEl = document.getElementById('playerEmbed');
  const stage = document.getElementById('playerEmbedStage');
  const embedLyrics = document.getElementById('playerEmbedLyricsContent');
  const realLyrics = document.getElementById('lyricsContent');
  const miniSettings = document.getElementById('miniBigLyricsSettings');
  const miniResume = document.getElementById('miniBigLyricsResume');
  function resumeMiniLyrics() {
    if (!embedLyrics) return;
    delete embedLyrics.dataset.followAfter;
    if (miniResume) miniResume.hidden = true;
    const el = lyricsManager?.amEl;
    if (el?.parentElement === embedLyrics) {
      el.autoScroll = true;
      lyricsManager._miniNativeTarget = null;
      clearTimeout(el.userScrollTimeoutId);
      if (typeof el.setUserScrolling === 'function') el.setUserScrolling(false);
      else { el.isUserScrolling = false; el.shadowRoot?.querySelector('.lyrics-container')?.classList.remove('user-scrolling'); }
      lyricsManager.jumpAmToCurrentLine(true);
    } else {
      const line = embedLyrics.querySelector('.lyrics-line.active');
      if (line) embedLyrics.scrollTo({top:Utils.centeredLyricsTop(embedLyrics,line,embedLyrics.hasAttribute('data-dev-big-lyrics') && !lyricsManager?.karaokeEnabled),behavior:'smooth'});
    }
  }
  function pauseMiniFollow(event) {
    if (!embedLyrics?.hasAttribute('data-dev-big-lyrics')) return;
    if (event.type === 'wheel' && event.ctrlKey) return;
    const el = lyricsManager?.amEl;
    embedLyrics.dataset.followAfter = String(Number.MAX_SAFE_INTEGER);
    if (miniResume) miniResume.hidden = false;
    if (el?.parentElement === embedLyrics && !el.cachedIsUnsynced) {
      if (el.autoScroll !== false) el.cancelLineScrollAnimation?.();
      el.pendingLayoutOffsets?.clear();
      clearTimeout(el.userScrollTimeoutId);
      el.userScrollTimeoutId = undefined;
      el.autoScroll = false;
      if (typeof el.setUserScrolling === 'function') el.setUserScrolling(true);
      else el.isUserScrolling = true;
    }
  }
  miniSettings?.addEventListener('click', () => FullLyricsPlayer.openSettings());
  miniResume?.addEventListener('click', resumeMiniLyrics);
  embedLyrics?.addEventListener('wheel', event => {
    if (!embedLyrics.hasAttribute('data-dev-big-lyrics') || event.ctrlKey) return;
    pauseMiniFollow(event);
    const el = lyricsManager?.amEl;
    const container = el?.parentElement === embedLyrics && el.shadowRoot?.querySelector('.lyrics-container');
    if (!container || container.scrollHeight <= container.clientHeight) return;
    // Route the wheel to the actual shadow-DOM scroller instead of letting
    // the fullscreen spring or the outer panel consume the wheel event.
    event.preventDefault();
    event.stopPropagation();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container.clientHeight : 1;
    container.scrollTop += event.deltaY * unit;
  }, {capture:true,passive:false});
  embedLyrics?.addEventListener('touchmove', pauseMiniFollow, {capture:true,passive:true});
  embedLyrics?.addEventListener('keydown', event => { if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(event.key)) pauseMiniFollow(event); });

  function isEmbedActive() {
    return !!embedEl && getComputedStyle(embedEl).display !== 'none';
  }

  // Reuse the single shared renderer; change its presentation rather than
  // mounting or fetching a second copy of the lyrics.
  if (embedLyrics && typeof ResizeObserver === 'function') {
    let previous = false, previousSize = '';
    let frame = 0;
    const resizeLyrics = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const w = embedLyrics.clientWidth, h = embedLyrics.clientHeight;
        if (!w || !h) return;
        // Normalize against a reference viewport. Browser zoom changes all CSS
        // pixel dimensions together, whereas dragging changes the panel's share.
        const viewW = document.documentElement.clientWidth || innerWidth;
        const viewH = document.documentElement.clientHeight || innerHeight;
        const scale = Math.max(.1, Math.min(viewW / 1366, viewH / 768));
        const custom = document.getElementById('app')?.hasAttribute('data-free-layout');
        const panel = embedEl.getBoundingClientRect();
        const refW = panel.width / scale, refH = panel.height / scale;
        const large = !!custom && (previous ? refW >= 340 && refH >= 270 : refW >= 360 && refH >= 300);
        const size = w + 'x' + h + ':' + scale;
        if (large === previous && (!large || size === previousSize)) return;
        const changed = large !== previous;
        previous = large; previousSize = size;
        embedLyrics.toggleAttribute('data-dev-big-lyrics', large);
        if (miniSettings) miniSettings.hidden = !large;
        if (!large && changed) resumeMiniLyrics();
        stage?.toggleAttribute('data-dev-flat-lyrics', large && !stage.classList.contains('flipped'));
        if (large) {
          embedLyrics.style.setProperty('--full-lyrics-size', Math.max(22 * scale, Math.min(40 * scale, w * .068, h * .105)) + 'px');
          embedLyrics.style.setProperty('--full-lyrics-start-space', Math.min(h * .08, 24 * scale) + 'px');
          embedLyrics.style.setProperty('--full-lyrics-edge-space', Math.round(h * .64) + 'px');
          embedLyrics.style.setProperty('--full-lyrics-unit', Math.max(.5, Math.min(2, scale)) + 'px');
        } else {
          for (const prop of ['--full-lyrics-size','--full-lyrics-start-space','--full-lyrics-edge-space','--full-lyrics-unit']) embedLyrics.style.removeProperty(prop);
        }
        const manager = lyricsManager;
        if (manager?.amEl?.parentElement === embedLyrics) {
          manager.styleAmForHost(embedLyrics);
          if (changed) manager.applyAmFocus();
          manager.refreshAmBar();
          if (changed && Number(embedLyrics.dataset.followAfter || 0) <= Date.now()) manager.jumpAmToCurrentLine(false, true);
        } else if (!manager?.amActive) {
          const active = embedLyrics.querySelector('.lyrics-line.active');
          if (active && Number(embedLyrics.dataset.followAfter || 0) <= Date.now()) {
            embedLyrics.scrollTop = Utils.centeredLyricsTop(embedLyrics, active, large && !manager?.karaokeEnabled);
          }
        }
      });
    };
    // The outer card is the sizing authority. Observing the animated lyrics
    // content itself can feed its own style updates back into the observer.
    new ResizeObserver(resizeLyrics).observe(embedEl);
    window.addEventListener('resize', resizeLyrics);
    new MutationObserver(resizeLyrics).observe(document.getElementById('app'), {attributes:true, attributeFilter:['data-free-layout']});
  }

  // --- Live lyrics mirroring -------------------------------------------
  if (embedLyrics && realLyrics) {
    const mirrorLyrics = () => { if (lyricsManager?.amActive) { lyricsManager.placeAm(); return; } mirrorLyricsContent(realLyrics, embedLyrics); };
    mirrorLyrics();
    new MutationObserver(mirrorLyrics).observe(realLyrics, {
      childList: true, subtree: true, characterData: true,
    });
  }

  // --- EQ / speed / gain sliders: embed drives the real controls -------
  const linkPairs = [
    ['bassSlider', 'bassSliderEmbed', 'bassValueEmbed', v => v],
    ['midSlider', 'midSliderEmbed', 'midValueEmbed', v => v],
    ['trebleSlider', 'trebleSliderEmbed', 'trebleValueEmbed', v => v],
    ['speedSlider', 'speedSliderEmbed', 'speedValueEmbed', v => v],
    ['gainSlider', 'gainSliderEmbed', 'gainValueEmbed', v => `${v}%`],
  ];
  linkPairs.forEach(([realId, embedId, valueId, fmt]) => {
    const real = document.getElementById(realId);
    const embed = document.getElementById(embedId);
    const val = document.getElementById(valueId);
    if (!real || !embed) return;

    // Reflect the real slider's current value into the embedded one.
    const pullFromReal = () => {
      embed.value = real.value;
      if (val) val.textContent = fmt(real.value);
    };
    pullFromReal();
    real.addEventListener('input', pullFromReal);

    // Dragging the embedded slider drives the real slider (and its
    // existing oninput handler, so bass/mid/treble/speed/gain actually
    // apply) by dispatching a real input event on it.
    embed.addEventListener('input', () => {
      real.value = embed.value;
      real.dispatchEvent(new Event('input', { bubbles: true }));
      if (val) val.textContent = fmt(embed.value);
    });
  });

  let currentFace = 'lyrics';
  function showFace(face) {
    if (!stage) return;
    currentFace = face;
    document.getElementById('lyricsToggleBtn')?.classList.toggle('active', face === 'lyrics');
    document.getElementById('effectsToggleBtn')?.classList.toggle('active', face === 'eq');
    document.getElementById('uqBtn')?.classList.toggle('active', face === 'queue');
    stage.classList.toggle('flipped', face === 'eq');
    stage.classList.toggle('show-queue', face === 'queue');
    stage.toggleAttribute('data-dev-flat-lyrics', face !== 'eq' && embedLyrics?.hasAttribute('data-dev-big-lyrics'));
    if (face === 'queue' && typeof uqRender === 'function') uqRender();
    if (face === 'lyrics' && lyricsManager?.amEl?.parentElement === embedLyrics) {
      lyricsManager.handleTimeUpdate(true);
      lyricsManager.jumpAmToCurrentLine(false, true);
    }
  }
  // Clicking Queue again goes back to lyrics.
  function toggleQueue() { showFace(currentFace === 'queue' ? 'lyrics' : 'queue'); }

  return { isEmbedActive, showFace, toggleQueue };
})();

function fetchCurrentTrackLyrics() {
  if (!lyricsManager) return;
  const track = queue[currentTrackIndex];
  if (!track) { toast('No track playing'); return; }
  // Explicit user action: this is exactly the "actually wants lyrics right
  // now" signal, so arm the manager and go straight to the API regardless
  // of whatever passive auto-fetch state isOpen is currently in.
  lyricsManager.isOpen = true;
  lyricsManager.fetchLyrics(track, true);
}

function handleLyricsButtonClick() {
  if (PlayerEmbed.isEmbedActive()) {
    // Desktop: never open the slide-out panel or shift the layout.
    // Keep the lyrics manager permanently "live" so fetching/highlighting
    // keeps working, and just flip the embed to its lyrics face.
    if (lyricsManager && !lyricsManager.isOpen) {
      lyricsManager.isOpen = true;
      const track = queue[currentTrackIndex];
      if (track) lyricsManager.onTrackChange(); else lyricsManager.showEmpty();
    }
    document.getElementById('lyricsToggleBtn')?.classList.add('active');
    PlayerEmbed.showFace('lyrics');
  } else {
    const classes = document.body.classList;
    if (classes.contains('yc-chat-open') && !classes.contains('yc-classic-chat')) {
      window.YoutifyChat.close();
      if (document.getElementById('lyricsPanel')?.classList.contains('open')) return;
    }
    toggleLyrics();
  }
}

function handleEffectsButtonClick() {
  if (PlayerEmbed.isEmbedActive()) {
    if (!audioContext) AudioEngine.init();
    PlayerEmbed.showFace('eq');
  } else {
    AudioEngine.toggleEffects();
  }
}


document.addEventListener('DOMContentLoaded', () => {
  ['playerImg', 'playerTitle', 'playerArtist'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    new MutationObserver(() => FullLyricsPlayer.syncTrackInfo()).observe(el, {
      attributes: true,
      childList: true,
      characterData: true
    });
  });
});

// Layout copies share the player model. Only visible lyric copies need a playback clock.
const layoutLyricsViews = new Map();
let layoutLyricsFrame = 0;
function tickLayoutLyrics(time) {
  for (const state of layoutLyricsViews.values()) {
    if (time - state.checked >= 150) {
      state.view.syncLyrics();
      state.checked = time;
    } else if (!audio.paused) {
      state.view.syncWordTiming();
    }
  }
  layoutLyricsFrame = layoutLyricsViews.size ? requestAnimationFrame(tickLayoutLyrics) : 0;
}

function syncLayoutEQ(name, value) {
  for (const input of document.querySelectorAll('[data-layout-eq="' + name + '"]')) {
    input.value = value;
    input.nextElementSibling.value = input.value + (name === 'gain' ? '%' : name === 'speed' ? '×' : name === 'crossfade' ? 's' : ' dB');
  }
}

function syncLayoutVolume(panel) {
  const slider = panel.querySelector('input');
  if (!slider) return;
  slider.value = Math.round(currentVolume * 100);
  const button = panel.querySelector('button');
  button.title = isMuted ? 'Unmute' : 'Mute';
  button.setAttribute('aria-label', button.title);
  button.setAttribute('aria-pressed', String(isMuted));
}

function createLayoutWidget(panel, type) {
  const button = (label, action) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    if (action) el.addEventListener('click', action);
    return el;
  };
  const iconButton = (id, action) => {
    const source = document.getElementById(id);
    const el = button(source.title, action || (() => source.click()));
    el.title = source.title;
    el.setAttribute('aria-label', source.title);
    el.replaceChildren(source.querySelector('svg').cloneNode(true));
    return el;
  };
  const header = title => {
    const row = document.createElement('header');
    const heading = document.createElement('h3');
    heading.textContent = title;
    row.append(heading);
    panel.append(row);
    return row;
  };
  const shortcuts = { lyricsButton:'lyricsToggleBtn', eqButton:'effectsToggleBtn', queueButton:'uqBtn' };
  if (shortcuts[type]) {
    const source = document.getElementById(shortcuts[type]);
    const control = iconButton(source.id);
    panel.append(control);
    const sync = () => {
      control.setAttribute('aria-pressed', String(source.classList.contains('active')));
      const badge = source.querySelector('.uq-toggle-badge');
      if (badge?.classList.contains('show')) control.setAttribute('aria-label', 'Up Next, ' + badge.textContent + ' queued');
      else control.setAttribute('aria-label', source.title);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(source, {attributes:true, attributeFilter:['class'], childList:true, subtree:true});
    return { dispose() { observer.disconnect(); } };
  } else if (type === 'volume') {
    const slider = document.createElement('input');
    slider.type = 'range'; slider.min = 0; slider.max = 100;
    slider.setAttribute('aria-label', 'Volume');
    slider.oninput = () => PlayerController.applyVolume(slider.valueAsNumber / 100);
    panel.append(iconButton('volumebutton'), slider);
    syncLayoutVolume(panel);
  } else if (type === 'eq') {
    header('Equalizer');
    const values = { ...eqSettings, gain: Math.round(eqSettings.gain * 100), speed:playbackSpeed, crossfade:crossfadeDuration };
    for (const name of ['bass','mid','treble','speed','crossfade','gain']) {
      const source = document.getElementById(name + 'Slider');
      const row = document.createElement('label');
      const label = document.createElement('span');
      label.textContent = name[0].toUpperCase() + name.slice(1);
      const slider = document.createElement('input');
      slider.type = 'range'; slider.min = source.min; slider.max = source.max;
      slider.step = source.step || '1'; slider.dataset.layoutEq = name;
      slider.oninput = () => {
        source.value = slider.value;
        source.dispatchEvent(new Event('input', {bubbles:true}));
      };
      row.append(label, slider, document.createElement('output')); panel.append(row);
      syncLayoutEQ(name, values[name]);
    }
  } else if (type === 'queue') {
    header('Up Next').append(button('Clear', uqClear));
    const list = document.createElement('div');
    list.className = 'uq-embed-list';
    list.innerHTML = uqItemsHTML();
    panel.append(list);
  } else if (type === 'lyrics') {
    // These mini toolbar actions use the same public player handlers in every view.
    const toolbar = document.querySelector('#playerEmbedLyricsFace .mini-lyrics-header').cloneNode(true);
    toolbar.querySelector('#miniBigLyricsSettings').remove();
    panel.append(toolbar);
    const content = document.createElement('div');
    content.className = 'widget-lyrics';
    const resume = button('Resume sync');
    resume.className = 'widget-resume';
    panel.append(content, resume);
    const view = createSecondaryLyricsView(window, content, resume);
    view.setMessage('Loading lyrics…');
    let disposed = false, ready = false, visible = false;
    const state = {view, checked:-Infinity};
    const updateClock = () => {
      if (disposed || !ready) return;
      if (visible) {
        state.checked = -Infinity;
        layoutLyricsViews.set(panel, state);
        if (!layoutLyricsFrame) layoutLyricsFrame = requestAnimationFrame(tickLayoutLyrics);
      } else {
        layoutLyricsViews.delete(panel);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateClock();
    });
    observer.observe(panel);
    loadAmLyrics().then(() => {
      if (disposed) return;
      if (lyricsManager && !lyricsManager.isOpen) {
        lyricsManager.isOpen = true;
        if (queue[currentTrackIndex]) lyricsManager.onTrackChange();
      }
      ready = true; updateClock();
    }).catch(() => { if (!disposed) view.setMessage('Could not load lyrics'); });
    return { dispose() {
      disposed = true;
      observer.disconnect();
      layoutLyricsViews.delete(panel);
      if (!layoutLyricsViews.size) { cancelAnimationFrame(layoutLyricsFrame); layoutLyricsFrame = 0; }
      view.dispose();
    }};
  }
  return { dispose() {} };
}

function createSecondaryLyricsView(win,list,resume) {
  let pipPresentationKey = '';
  let pipKaraoke = null;
  let pipGeneration = 0;
  let pipAm = null;
  let pipTrackKey = null;
  let pipSourceRef = null;
  let pipSynced = false;
  let pipLastTime = NaN;
  let pipWordClock = {};

  function getPipSnapshot() {
    const manager = typeof lyricsManager !== 'undefined' ? lyricsManager : null;
    const track = typeof queue !== 'undefined' ? queue?.[currentTrackIndex] : null;
    const key = manager && track ? manager.getLyricsTrackId(track) : null;
    if (!key || !manager || (manager.amActive && manager.amTrackKey && manager.amTrackKey !== key)) {
      return { key: key || '', source: null, loading: !!manager?.isFetching };
    }
    const live = manager.amActive && manager.amTrackKey === key && manager.amEl?.lyrics?.length ? manager.amEl : null;
    const saved = manager.cache?.get(key)?.amData;
    const raw = live?.lyrics || (manager.currentSource === 'amlyrics' && manager.parsedLines?.length ? saved?.lines : null);
    return { key, source: raw || manager.parsedLines || null, raw: !!raw,
      synced: !!manager.hasSyncedLyrics(), loading: !!manager.isFetching,
      provider: live?.lyricsSource || saved?.source || manager.currentSource || 'Saved',
      writers: live?.songwriters || saved?.songwriters || '', duration: Number(track.duration) || Number(audio.duration) || 0 };
  }

  function stylePipAm(el, force = false) {
    const manager = lyricsManager;
    if (!list) return;
    const w = list.clientWidth, h = list.clientHeight;
    const scale = manager?.amFontScale || 1, spacing = manager?.amSpacing || 1;
    const karaoke = !!manager?.karaokeEnabled;
    const key = [w,h,scale,spacing,karaoke,!!manager?.amFocus,!!manager?.amFade].join(':');
    if (!force && key === pipPresentationKey) return;
    const changed = key !== pipPresentationKey;
    pipPresentationKey = key;
    el.toggleAttribute('data-yl-fullscreen',true);
    el.toggleAttribute('data-yl-mini-big',true);
    el.toggleAttribute('data-yl-focus',!!manager?.amFocus);
    el.toggleAttribute('data-yl-fade',!!manager?.amFade);
    el.fontFamily = 'inherit';
    const base = Math.max(22,Math.min(40,w*.068,h*.105));
    const size = (base*scale)+'px';
    const gap = Math.max(12,Math.min(26,win.innerHeight*.025))*spacing+'px';
    const vars = {
      '--full-lyrics-ink':'var(--pip-ink)', '--full-lyrics-size':base+'px',
      '--full-lyrics-unit':'1px', '--full-lyrics-start-space':Math.min(h*.08,24)+'px',
      '--full-lyrics-edge-space':Math.round(h*.64)+'px',
      '--lyplus-font-size-base':size, '--am-lyrics-compact-font-size':size, '--am-lyrics-wide-font-size':size,
      '--am-lyrics-line-spacing':gap,'--am-lyrics-compact-line-spacing':gap,'--am-lyrics-wide-line-spacing':gap,
      '--am-lyrics-inline-padding':'0px',
      '--am-lyrics-highlight-color':'var(--pip-ink)','--lyplus-text-primary':'var(--pip-ink)',
      '--lyplus-text-secondary':'color-mix(in srgb,var(--pip-ink) 68%,transparent)',
      '--word-inactive-color':'color-mix(in srgb,var(--pip-ink) 68%,transparent)',
      '--word-wipe-color':'var(--pip-ink)','--am-lyrics-highlight-surface':'transparent',
      '--lyrics-scroll-padding-top':'50%'
    };
    for (const [name,value] of Object.entries(vars)) el.style.setProperty(name,value);
    if (el.shadowRoot) {
      manager.hideAmChrome(el);
      if (karaoke && !pipKaraoke) pipKaraoke = new YoutifyKaraoke(el);
      if (!karaoke && pipKaraoke) { pipKaraoke.dispose(); pipKaraoke = null; }
    }
    if ((changed || force) && el.isConnected) retargetPipLine(el);
  }

  // Keep am-lyrics' own scroll spring; use the same anchors as the mini pane.
  function installPipScroll(el) {
    if (typeof el.animateScrollYouLy !== 'function') return;
    const animate = el.animateScrollYouLy.bind(el);
    el.animateScrollYouLy = (offset,force,duration,line) => {
      const c = el.lyricsContainer || el.shadowRoot?.querySelector('.lyrics-container');
      if (!c?.clientHeight || !line || line.classList.contains('lyrics-footer') ||
          el.footerElement?.classList.contains('active') || el.isUserScrolling || !el.autoScroll) {
        el.pendingLayoutOffsets?.clear();
        return;
      }
      const target = lyricsManager.getFullscreenAmScrollTop(c, line, el);
      return animate(-target,force,duration,line);
    };
  }

  function retargetPipLine(el) {
    if (!el?.isConnected || !el.autoScroll || el.isUserScrolling || el.cachedIsUnsynced) return;
    win.requestAnimationFrame(() => {
      if (pipAm !== el || !el.autoScroll || el.isUserScrolling) return;
      el.cancelLineScrollAnimation?.();
      const line = el.currentPrimaryActiveLine || el.shadowRoot?.querySelector('.lyrics-line.active:not(.lyrics-footer)');
      if (line) el.scrollToActiveLineYouLy?.(line,true);
    });
  }

  function setPipMessage(message) {
    if (!list) return;
    let empty = list.querySelector('.pip-empty');
    if (!empty) { empty = list.ownerDocument.createElement('div'); empty.className = 'pip-empty'; list.replaceChildren(empty); }
    if (empty.textContent !== message) empty.textContent = message;
  }

  function disposePipAm() {
    ++pipGeneration;
    pipKaraoke?.dispose(); pipKaraoke = null;
    pipPresentationKey = '';
    pipAm?.fetchAbortController?.abort();
    pipAm?.remove();
    pipAm = null;
    pipLastTime = NaN;
    pipWordClock = {};
    resume?.classList.remove('show');
  }

  function syncWordTiming() {
    const el = pipAm;
    const manager = typeof lyricsManager !== 'undefined' ? lyricsManager : null;
    if (!el || !manager || !pipSynced) return;
    const t = Math.max(0,Math.round(manager.getLyricsPlaybackSeconds()*1000-(Number(manager.amOffsetMs)||0)));
    if (!Number.isFinite(t)) return;
    if (t !== pipLastTime) {
      pipLastTime = t;
      el.currentTime = t;
      pipKaraoke?.update(t,!audio.paused && !audio.seeking);
    }
    manager.syncAmWordTiming(t, false, el, pipWordClock);
  }

  async function mountPipAm(snapshot) {
    const manager = lyricsManager;
    disposePipAm();
    const generation = pipGeneration;
    const stale = () => pipGeneration !== generation;
    try {
      const data = manager.toAmDisplayData({
        source: snapshot.synced ? 'saved-amlyrics' : 'saved-amlyrics-text',
        duration: snapshot.duration,
        ...(snapshot.raw ? { amData: { version:1, lines:snapshot.source, unsynced:!snapshot.synced, source:snapshot.provider, songwriters:snapshot.writers } } : { parsedLines:snapshot.source })
      });
      if (!data.lines.length) { setPipMessage('No lyrics available'); return; }
      const el = win.document.createElement('am-lyrics');
      // Override before connection: the popout never requests lyrics or alternatives.
      el.fetchLyrics = () => Promise.resolve();
      el.noAutoAlternates = true;
      el.autoScroll = true;
      el.interpolate = true;
      el.noBlur = true;
      el.fontFamily = 'inherit';
      el.highlightColor = '#ffffff';
      el.isLoading = false;
      el.lyrics = data.lines;
      el.lyricsSource = snapshot.provider;
      el.songwriters = snapshot.writers;
      el.cachedIsUnsynced = data.unsynced;
      el.availableSources = [{ lines:data.lines,source:snapshot.provider,songwriters:snapshot.writers }];
      el.currentSourceIndex = 0;
      el.hasFetchedAllProviders = true;
      el.showRomanization = data.lines.some(line => line.romanizedText || line.text?.some(word => word.romanizedText));
      el.showTranslation = data.lines.some(line => line.translation);
      stylePipAm(el);
      el.addEventListener('line-click', event => {
        if (stale() || el.cachedIsUnsynced) return;
        const clicked = event.composedPath?.().find(node => node?.classList?.contains('lyrics-line'));
        const time = Number(event.detail?.timestamp ?? clicked?.dataset?.startTime);
        if (!Number.isFinite(time) || time < 0) return;
        const seconds = Math.max(0,(time+(Number(manager.amOffsetMs)||0))/1000);
        audio.currentTime = Number.isFinite(audio.duration) ? Math.min(seconds,audio.duration) : seconds;
        resumePipFollow();
        syncWordTiming();
      });
      pipAm = el;
      installPipScroll(el);
      list.replaceChildren(el);
      syncWordTiming();
      await el.onLyricsLoaded();
      await el.updateComplete;
      if (stale()) return;
      stylePipAm(el,true);
      syncWordTiming();
    } catch (error) {
      if (!stale()) { disposePipAm(); setPipMessage('Could not display lyrics'); console.warn('[Lyrics popout]',error); }
    }
  }

  function syncLyrics() {
    const snapshot = getPipSnapshot();
    if (snapshot.key !== pipTrackKey || snapshot.source !== pipSourceRef || snapshot.synced !== pipSynced) {
      pipTrackKey = snapshot.key; pipSourceRef = snapshot.source; pipSynced = snapshot.synced;
      if (snapshot.source?.length) void mountPipAm(snapshot);
      else { disposePipAm(); setPipMessage(snapshot.loading ? 'Loading lyrics…' : 'No lyrics available'); }
    } else if (!pipAm && !snapshot.source?.length) {
      setPipMessage(snapshot.loading ? 'Loading lyrics…' : 'No lyrics available');
    }
    if (pipAm) stylePipAm(pipAm);
    syncWordTiming();
  }

  function resumePipFollow() {
    const el = pipAm;
    if (!el) return;
    el.autoScroll = true;
    win.clearTimeout(el.userScrollTimeoutId);
    el.userScrollTimeoutId = undefined;
    el.setUserScrolling(false);
    retargetPipLine(el);
    resume?.classList.remove('show');
  }

  function bindBrowsing() {
    const pause = event => {
      const el = pipAm;
      if (!el || !pipSynced || event.ctrlKey) return;
      if (el.autoScroll) el.cancelLineScrollAnimation?.();
      el.pendingLayoutOffsets?.clear();
      win.clearTimeout(el.userScrollTimeoutId);
      el.userScrollTimeoutId = undefined;
      el.autoScroll = false;
      el.setUserScrolling(true);
      resume.classList.add('show');
    };
    list.addEventListener('wheel',pause,{passive:true});
    list.addEventListener('touchmove',pause,{passive:true});
    resume.addEventListener('click',resumePipFollow);
  }

  bindBrowsing();
  return { syncLyrics, syncWordTiming, setMessage: setPipMessage, dispose: disposePipAm,
    resize() { if (pipAm) stylePipAm(pipAm,true); } };
}

const LyricsPopout = (function () {
  let pipWindow = null;
  let lyricsView = null;
  let pipReady = false;
  let trackObserver = null;
  let themeObserver = null;
  let backdropObserver = null;
  let backdropStream = null;

  // The theme CSS variables Youtify itself keys off of (see [data-theme="..."]
  // blocks near the top of the stylesheet). We read these live off the real
  // page so the popout always matches whatever theme/font is active — instead
  // of hardcoding one look.
  const THEME_VARS = [
    '--bg-primary', '--bg-secondary', '--bg-tertiary', '--bg-hover', '--bg-card',
    '--bg-elevated', '--text-primary', '--text-secondary', '--text-muted',
    '--accent', '--accent-hover', '--accent-secondary', '--border', '--border-hover',
    '--shadow', '--shadow-glow', '--radius-sm', '--radius-md', '--radius-lg',
    '--radius-xl', '--transition', '--layout-ink', '--layout-muted', '--layout-edge',
    '--layout-inset-surface', '--layout-hover', '--layout-active', '--layout-fill', '--layout-backdrop-tint', '--layout-track'
  ];

  function currentThemeCSS() {
    const cs = getComputedStyle(document.getElementById('playerEmbedLyricsContent') || document.body);
    const lines = THEME_VARS.map(v => {
      let val = cs.getPropertyValue(v).trim();
      if (v === '--shadow-glow') {
        const nums = val.match(/[\d.]+/g);
        if (nums) val = nums.slice(0, 3).join(',');
      }
      return `  ${v}: ${val};`;
    });
    return `:root {\n${lines.join('\n')}\n--pip-font: ${cs.fontFamily};\n}`;
  }

  const PIP_STYLES = `
    @import url('https://fonts.googleapis.com/css2?family=Margarine&display=swap');
    :root { --pip-ink:var(--layout-ink,var(--text-primary,#faf9fe)); --pip-muted:var(--layout-muted,var(--text-secondary,#c5c8d3)); }
    * { box-sizing:border-box; }
    html,body { margin:0; width:100%; height:100%; overflow:hidden; }
    body { display:flex; flex-direction:column; isolation:isolate; position:relative;
      background:radial-gradient(ellipse at 24% 75%,#253543,#10161f 72%); color:var(--pip-ink);
      font-family:var(--pip-font,'Margarine',system-ui,sans-serif); }
    .pip-backdrop { position:absolute; inset:-12%; z-index:-3; pointer-events:none;
      background:center/cover no-repeat; filter:blur(36px) saturate(1.3) brightness(.73); }
    #pipBackdropVideo { position:absolute; inset:0; z-index:-2; width:100%; height:100%;
      object-fit:cover; filter:saturate(2.5) brightness(.65); opacity:0; pointer-events:none; }
    #pipBackdropVideo.shown { opacity:1; }
    body::before { content:''; position:absolute; inset:0; z-index:-1; pointer-events:none;
      background:linear-gradient(var(--layout-backdrop-tint,transparent),var(--layout-backdrop-tint,transparent)),
      linear-gradient(105deg,#10101522,#0b11183d 52%,#09121e4a); }
    .pip-header { display:flex; align-items:center; gap:8px; padding:12px 13px 8px; flex:none; min-width:0; }
    .pip-art { width:34px; height:34px; flex:none; border-radius:7px;
      background:var(--layout-inset-surface,#ffffff16) center/cover no-repeat; }
    .pip-meta { min-width:0; flex:1; }
    .pip-title,.pip-artist { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .pip-title { font-size:13px; font-weight:700; line-height:1.3; }
    .pip-artist { font-size:11px; color:var(--pip-muted); margin-top:2px; }
    .pip-header-action { flex:none; padding:4px 8px; color:var(--pip-ink);
      background:var(--layout-inset-surface,#ffffff0d); border:1px solid var(--layout-edge,#ffffff26);
      border-radius:20px; cursor:pointer; font:inherit; font-size:11px; }
    .pip-header-action:hover,.pip-header-action[aria-expanded="true"] { background:var(--layout-hover,#ffffff16); }
    .pip-body { position:relative; flex:1; min-height:0; display:flex; flex-direction:column; }
    .pip-list-mode { position:relative; flex:1; min-height:0; overflow:hidden; padding-inline:8px; }
    .pip-list-mode > am-lyrics { width:100%; height:100%; display:block; background:transparent; font-family:inherit; }
    .pip-empty { position:absolute; inset:0; display:grid; place-content:center; padding:20px;
      color:var(--pip-muted); font-size:13px; text-align:center; }
    .pip-resume { display:none; position:absolute; z-index:3; bottom:85px; left:50%; transform:translateX(-50%);
      padding:5px 10px; border-radius:20px; background:var(--bg-secondary,#20232c); color:var(--pip-ink);
      border:1px solid var(--layout-edge,#ffffff26); font:inherit; font-size:11px; cursor:pointer; white-space:nowrap; }
    .pip-resume.show { display:block; }
    body.pip-hide-controls .pip-resume { bottom:14px; }
    .pip-controls-wrap { flex:none; padding:3px 15px 10px; }
    body.pip-hide-controls .pip-controls-wrap { display:none; }
    .pip-seek-row { display:flex; align-items:center; gap:7px; margin-bottom:5px; }
    .pip-seek-time { min-width:28px; font-size:10px; color:var(--pip-muted); font-variant-numeric:tabular-nums; }
    .pip-seek-duration { text-align:right; }
    .pip-seek-bar { flex:1; height:14px; display:flex; align-items:center; cursor:pointer; touch-action:none; }
    .pip-seek-track { position:relative; width:100%; height:3px; border-radius:5px; background:var(--layout-track,#ffffff35); }
    .pip-seek-fill { position:absolute; inset:0 auto 0 0; width:0%; border-radius:inherit; background:var(--layout-fill,#fff); }
    .pip-seek-thumb { position:absolute; top:50%; left:0; width:9px; height:9px; border-radius:50%; background:var(--layout-fill,#fff); transform:translate(-50%,-50%); opacity:0; }
    .pip-seek-bar:is(:hover,.dragging) .pip-seek-thumb { opacity:1; }
    .pip-controls { display:flex; justify-content:center; align-items:center; gap:clamp(5px,4vw,18px); }
    .pip-ctrl-btn { display:grid; place-items:center; width:30px; height:30px; flex:none; border:0;
      border-radius:50%; color:var(--pip-muted); background:transparent; cursor:pointer; }
    .pip-ctrl-btn:hover { color:var(--pip-ink); background:var(--layout-hover,#ffffff16); }
    .pip-ctrl-btn[aria-pressed="true"] { color:var(--accent,var(--pip-ink)); }
    .pip-ctrl-btn.play-pause { background:var(--layout-fill,#fff); color:var(--bg-primary,#222); width:36px; height:36px; }
    button:focus-visible { outline:2px solid var(--pip-ink); outline-offset:2px; }
    body.pip-compact .pip-header { padding:8px 10px; }
    body.pip-compact .pip-art { width:28px; height:28px; }
    body.pip-compact .pip-title { font-size:11px; }
    body.pip-compact .pip-artist { font-size:10px; }
    body.pip-compact .pip-controls-wrap { padding:2px 8px 5px; }
  `;

  const ICONS = {
    shuffle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>`,
    prev: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="19 20 9 12 19 4 19 20"></polygon><rect x="5" y="4" width="2" height="16"></rect></svg>`,
    next: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 4 15 12 5 20 5 4"></polygon><rect x="17" y="4" width="2" height="16"></rect></svg>`,
    play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    pause: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`,
    repeat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">   <polyline points="17 1 21 5 17 9"></polyline>   <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>   <polyline points="7 23 3 19 7 15"></polyline>   <path d="M21 13v2a4 4 0 0 1-4 4H3"></path> <text x="12" y="14" font-size="8" fill="currentColor" stroke="none" text-anchor="middle">1</text></svg>`,
  };

  function buildDocument(win) {
    const themeStyle = win.document.createElement('style');
    themeStyle.id = 'pip-theme-vars';
    themeStyle.textContent = currentThemeCSS();
    win.document.head.appendChild(themeStyle);

    const style = win.document.createElement('style');
    style.textContent = PIP_STYLES;
    win.document.head.appendChild(style);

    win.document.title = 'Youtify Lyrics';
    win.document.body.classList.add('pip-hide-controls');
    win.document.body.innerHTML = `
      <div class="pip-backdrop" id="pipBackdrop"></div>
      <video id="pipBackdropVideo" muted autoplay playsinline aria-hidden="true"></video>
      <div class="pip-header">
        <div class="pip-art" id="pipArt"></div>
        <div class="pip-meta">
          <div class="pip-title" id="pipTitle">No track playing</div>
          <div class="pip-artist" id="pipArtist"></div>
        </div>
        <button class="pip-header-action" id="pipToggleControls" type="button" aria-label="Show playback controls" title="Show playback controls" aria-expanded="false" aria-controls="pipPlaybackControls">Controls</button>
      </div>
      <div class="pip-body">
        <div class="pip-list-mode" id="pipLyrics"><div class="pip-empty">No lyrics loaded for this track</div></div>
        <button class="pip-resume" id="pipResume" type="button">↓ Resume sync</button>
        <div class="pip-controls-wrap" id="pipPlaybackControls">
          <div class="pip-seek-row">
            <span class="pip-seek-time" id="pipSeekCurrent">0:00</span>
            <div class="pip-seek-bar" id="pipSeekBar">
              <div class="pip-seek-track">
                <div class="pip-seek-fill" id="pipSeekFill"></div>
                <div class="pip-seek-thumb" id="pipSeekThumb"></div>
              </div>
            </div>
            <span class="pip-seek-time pip-seek-duration" id="pipSeekDuration">0:00</span>
          </div>
          <div class="pip-controls">
            <button class="pip-ctrl-btn" id="pipShuffleBtn" title="Shuffle">${ICONS.shuffle}</button>
            <button class="pip-ctrl-btn" id="pipPrevBtn" title="Previous track">${ICONS.prev}</button>
            <button class="pip-ctrl-btn play-pause" id="pipPlayBtn" title="Play/Pause">${ICONS.play}</button>
            <button class="pip-ctrl-btn" id="pipNextBtn" title="Next track">${ICONS.next}</button>
            <button class="pip-ctrl-btn" id="pipRepeatBtn" title="Repeat">${ICONS.repeat}</button>
          </div>
        </div>
      </div>
    `;

    const controlsToggle = win.document.getElementById('pipToggleControls');
    controlsToggle.addEventListener('click', () => {
      const hidden = win.document.body.classList.toggle('pip-hide-controls');
      controlsToggle.setAttribute('aria-expanded', String(!hidden));
      controlsToggle.setAttribute('aria-label', hidden ? 'Show playback controls' : 'Hide playback controls');
      controlsToggle.title = hidden ? 'Show playback controls' : 'Hide playback controls';
      updateLayoutMode();
    });
    win.document.getElementById('pipPrevBtn').addEventListener('click', () => {
      if (typeof previousTrack === 'function') previousTrack();
    });
    win.document.getElementById('pipNextBtn').addEventListener('click', () => {
      if (typeof nextTrack === 'function') nextTrack(0, false);
    });
    win.document.getElementById('pipPlayBtn').addEventListener('click', () => {
      if (typeof togglePlay === 'function') togglePlay();
    });
    win.document.getElementById('pipRepeatBtn').addEventListener('click', toggleRepeat);
    win.document.getElementById('pipShuffleBtn').addEventListener('click', toggleShuffle);

    // Seek bar: click-to-seek and drag-to-scrub.
    const seekBar = win.document.getElementById('pipSeekBar');
    let dragging = false;

    function ratioFromEvent(e) {
      const rect = seekBar.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      return Math.max(0, Math.min(1, x / rect.width));
    }
    function applySeek(ratio) {
      if (typeof audio === 'undefined' || !audio || !Number.isFinite(audio.duration)) return;
      audio.currentTime = ratio * audio.duration;
      syncSeekBar();
    }

    seekBar.addEventListener('pointerdown', (e) => {
      dragging = true;
      seekBar.classList.add('dragging');
      applySeek(ratioFromEvent(e));
    });
    win.addEventListener('pointermove', (e) => {
      if (dragging) applySeek(ratioFromEvent(e));
    });
    win.addEventListener('pointerup', () => {
      dragging = false;
      seekBar.classList.remove('dragging');
    });
  }

  function syncSeekBar() {
    if (!pipWindow) return;
    const fill = pipWindow.document.getElementById('pipSeekFill');
    const thumb = pipWindow.document.getElementById('pipSeekThumb');
    const cur = pipWindow.document.getElementById('pipSeekCurrent');
    const dur = pipWindow.document.getElementById('pipSeekDuration');
    if (!fill || typeof audio === 'undefined' || !audio) return;

    const duration = audio.duration;
    const ratio = (Number.isFinite(duration) && duration > 0) ? (audio.currentTime / duration) : 0;
    const pct = Math.max(0, Math.min(100, ratio * 100));
    fill.style.width = pct + '%';
    if (thumb) thumb.style.left = pct + '%';
    const elapsed = formatPipTime(audio.currentTime), total = formatPipTime(duration);
    if (cur && cur.textContent !== elapsed) cur.textContent = elapsed;
    if (dur && dur.textContent !== total) dur.textContent = total;
  }

  function formatPipTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }

  const COMPACT_WIDTH = 300;
  const COMPACT_HEIGHT = 260;

  function updateLayoutMode() {
    if (!pipWindow) return;
    const compact = pipWindow.innerWidth < COMPACT_WIDTH || pipWindow.innerHeight < COMPACT_HEIGHT;
    pipWindow.document.body.classList.toggle('pip-compact', compact);
    lyricsView?.resize();
  }

  function syncPlaybackControls() {
    const doc = pipWindow?.document;
    if (!doc) return;
    const play = doc.getElementById('pipPlayBtn');
    const label = audio.paused ? 'Play' : 'Pause';
    if (play.title !== label) {
      play.title = label;
      play.innerHTML = audio.paused ? ICONS.play : ICONS.pause;
    }
    const shuffle = doc.getElementById('pipShuffleBtn');
    const pressed = String(isShuffle);
    if (shuffle.getAttribute('aria-pressed') !== pressed) shuffle.setAttribute('aria-pressed', pressed);
    const repeat = doc.getElementById('pipRepeatBtn');
    if (repeat.dataset.mode !== repeatMode) {
      repeat.dataset.mode = repeatMode;
      repeat.title = 'Repeat ' + repeatMode;
      repeat.setAttribute('aria-pressed', String(repeatMode !== 'off'));
      const one = repeat.querySelector('text');
      if (one) one.style.display = repeatMode === 'one' ? '' : 'none';
    }
  }

  function syncTheme() {
    if (!pipWindow) return;
    const themeStyle = pipWindow.document.getElementById('pip-theme-vars');
    if (themeStyle) themeStyle.textContent = currentThemeCSS();
    lyricsView?.resize();
  }

  function syncTrackInfo() {
    if (!pipWindow) return;
    const title = document.getElementById('playerTitle')?.textContent || 'No track playing';
    const artist = document.getElementById('playerArtist')?.textContent || '';
    const img = document.getElementById('playerImg');

    const pt = pipWindow.document.getElementById('pipTitle');
    const pa = pipWindow.document.getElementById('pipArtist');
    const part = pipWindow.document.getElementById('pipArt');
    if (pt) pt.textContent = title;
    if (pa) pa.textContent = artist;
    if (part) {
      part.style.backgroundImage = (img && img.src && img.style.display !== 'none')
        ? 'url(' + JSON.stringify(img.src) + ')' : 'none';
    }
    const backdrop = pipWindow.document.getElementById('pipBackdrop');
    if (backdrop) {
      const artwork = img && img.src && img.style.display !== 'none' ? img.src : '';
      if (backdrop.dataset.art !== artwork) {
        backdrop.dataset.art = artwork;
        backdrop.style.backgroundImage = artwork ? 'url(' + JSON.stringify(artwork) + ')' : 'none';
      }
    }
  }

  function syncPipBackdrop() {
    const video = pipWindow?.document.getElementById('pipBackdropVideo');
    const canvas = document.getElementById('bigLyricsLayoutCanvas');
    if (!video || !canvas) return;
    if (!canvas.hasAttribute('data-ready') || !canvas.captureStream) {
      video.classList.remove('shown');
      video.srcObject = null;
      backdropStream?.getTracks().forEach(track => track.stop());
      backdropStream = null;
      return;
    }
    if (!backdropStream) {
      try {
        backdropStream = canvas.captureStream(15);
        video.srcObject = backdropStream;
        video.play().catch(() => {});
      } catch { return; } // cross-origin artwork or unavailable capture: same app image fallback
    }
    if (video.readyState >= 2) video.classList.add('shown');
  }

  function loadPipAm(win) {
    if (win.customElements.get('am-lyrics')) return Promise.resolve();
    return new Promise((resolve,reject) => {
      const script = win.document.createElement('script');
      script.type = 'module';
      script.src = AM_LYRICS_URL;
      let timeout;
      const finish = error => {
        clearTimeout(timeout);
        script.onerror = null;
        if (error) reject(error); else resolve();
      };
      timeout = setTimeout(() => finish(new Error('am-lyrics load timed out')), 10000);
      script.onerror = () => finish(new Error('am-lyrics module could not load'));
      win.customElements.whenDefined('am-lyrics').then(() => finish());
      win.document.head.appendChild(script);
    });
  }

  async function open() {
    if (pipWindow) { pipWindow.focus(); return true; }

    if (!('documentPictureInPicture' in window)) {
      toast('Pop-out lyrics needs a Chromium browser (Chrome/Edge)');
      return false;
    }

    pipWindow = await documentPictureInPicture.requestWindow({ width: 380, height: 540 });
    buildDocument(pipWindow);
    lyricsView = createSecondaryLyricsView(pipWindow, pipWindow.document.getElementById('pipLyrics'), pipWindow.document.getElementById('pipResume'));
    syncTrackInfo();
    syncPipBackdrop();
    const canvas = document.getElementById('bigLyricsLayoutCanvas');
    pipWindow.document.getElementById('pipBackdropVideo').addEventListener('loadeddata', syncPipBackdrop);
    if (canvas) {
      backdropObserver = new MutationObserver(syncPipBackdrop);
      backdropObserver.observe(canvas,{attributes:true,attributeFilter:['data-ready']});
    }
    lyricsView.setMessage('Loading lyrics renderer…');
    const openingWindow = pipWindow;
    pipReady = false;
    loadPipAm(openingWindow).then(() => {
      if (pipWindow !== openingWindow) return;
      pipReady = true; lyricsView.syncLyrics();
    }).catch(error => {
      if (pipWindow !== openingWindow) return;
      lyricsView.setMessage('Could not load am-lyrics'); console.warn('[Lyrics popout]',error);
    });
    syncPlaybackControls();
    syncSeekBar();
    updateLayoutMode();

    pipWindow.addEventListener('resize', updateLayoutMode);

    trackObserver = new MutationObserver(syncTrackInfo);
    ['playerTitle', 'playerArtist', 'playerImg'].forEach(id => {
      const el = document.getElementById(id);
      if (el) trackObserver.observe(el, { attributes: true, childList: true, characterData: true, subtree: true });
    });

    themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style'] });

    let pipFrameId = 0;
    let lastLyricsTick = 0;
    const frame = timestamp => {
      if (!pipWindow) return;
      if (timestamp - lastLyricsTick > 150) {
        lastLyricsTick = timestamp;
        if (pipReady) lyricsView.syncLyrics();
        syncPlaybackControls();
      } else {
        if (pipReady) lyricsView.syncWordTiming();
      }
      syncSeekBar();
      pipFrameId = pipWindow.requestAnimationFrame(frame);
    };
    pipFrameId = pipWindow.requestAnimationFrame(frame);

    pipWindow.addEventListener('pagehide', () => {
      lyricsView.dispose(); lyricsView = null;
      backdropObserver?.disconnect(); backdropObserver = null;
      backdropStream?.getTracks().forEach(track => track.stop()); backdropStream = null;
      trackObserver?.disconnect();
      themeObserver?.disconnect();
      pipWindow.cancelAnimationFrame(pipFrameId);
      pipWindow.removeEventListener('resize', updateLayoutMode);
      trackObserver = null;
      themeObserver = null;
      pipReady = false;
      pipWindow = null;
      document.querySelectorAll('.lyrics-popout-btn').forEach(btn => { btn.style.display = ''; });
    }, { once: true });

    if (typeof lyricsManager !== 'undefined' && lyricsManager) {
      lyricsManager.isOpen = true;
      const track = (typeof queue !== 'undefined') ? queue?.[currentTrackIndex] : null;
      if (track && !lyricsManager.parsedLines?.length && !lyricsManager.isFetching) {
        lyricsManager.fetchLyrics(track);
      }
    }
    return true;
  }

  return { open };
})();

async function openLyricsPopout() {
  try {
    if (await LyricsPopout.open()) {
      document.querySelectorAll('.lyrics-popout-btn').forEach(btn => { btn.style.display = 'none'; });
    }
  } catch (e) {
    console.error('Could not open lyrics popout:', e);
    toast('Could not open the lyrics popout');
  }
}

console.log(`🎵 Youtify Music Player (Version: ${version}) initialized!`);
console.log('Shortcuts: Press / for help, L for lyrics, E for effects');
document.addEventListener("DOMContentLoaded", (event) => {
  handleLyricsButtonClick();
});

/* ===================== chat.js ===================== */
(function () {
'use strict';
/* ==========================================================================
   YOUTIFY CHAT  —  logic
   public room + DMs + presence + profile pictures + remote command receiver
   ========================================================================== */

const CFG  = window.YOUTIFY_CHAT_CONFIG || {};
/* The app lets people rename it (Settings > title), so never hard-code "Youtify"
   when prefixing the unread count — that would wipe their custom name. */
const BASE_TITLE = (document.title || "Youtify").replace(/^\(\d+\)\s*/, "");
const ROOT = window.YOUTIFY_CHAT_ROOT || "youtify";
const BOOT = Date.now();

const $ = (id) => document.getElementById(id);

/* image limits */
const PFP_DIM       = 256;          // profile pictures are square, 256x256
const PFP_MAX_BYTES = 60 * 1024;    // ~60KB
const IMG_MAX_DIM   = 1024;         // chat pictures (was 1280)
const IMG_MAX_BYTES = 180 * 1024;   // was 320KB — images live in the database, keep them lean
const RAW_MAX_BYTES = 25 * 1024 * 1024; // refuse absurd source files up front

/* Animated GIFs can't go through the canvas — drawing one to a canvas only ever
   captures frame 1, which is exactly why GIFs used to arrive frozen. They get
   passed through byte-for-byte instead, so the ceiling has to be a lot tighter:
   nothing shrinks them on the way in. */
/* GIFs pass through uncompressed, so the cap is the only lever. 71 GIFs at up
   to 2MB each were two-thirds of the whole database. */
const GIF_MAX_BYTES     = 1024 * 1024;       // animated GIFs in chat (was 2MB)
const PFP_GIF_MAX_BYTES = 256 * 1024;        // animated avatars — everyone loads these

const state = {
  ready: false,
  uid: null,
  name: null,
  authUid: null,       // Firebase Auth uid once logged in — null while on the gate
  pfp: (function(){ try { return localStorage.getItem("yc_pfp") || null; } catch(e){ return null; } })(), // own profile picture
  view: "room",
  lastView: "room",
  openThread: null,        // { uid, name }
  people: {},              // uid -> presence
  profiles: {},            // uid -> { name, bio, pfp, ts }
  lastSeen: {},            // uid -> ts, lets offline people show when they were last around
  threads: {},             // otherUid -> thread index entry
  groups: {},              // groupId -> group info (name, owner, members, last)
  stats: {},               // uid -> shared listening summary
  bio: (function(){ try { return localStorage.getItem("yc_bio") || ""; } catch(e){ return ""; } })(),
  openProfile: null,       // uid whose profile is on screen
  profileFrom: "people",   // where the profile view was opened from
  unsubThread: null,
  unsubReads: null,
  unsubTyping: null,
  typing: {},              // uid -> { name, ts } for the scope you're looking at
  typingScope: null,
  threadReads: {},         // uid -> ts of the newest message they've read
  seenCommands: new Set(),
  muted: false,
  kicked: false,
  unread: 0,
  unreadRoom: 0,
  unreadNews: 0,
  unreadDms: 0,
  sending: false,
  version: version
};

/* ---------- tiny helpers ---------- */
function shortTime(ts) {
  if (!ts) return "";
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function dayLabel(ts) {
  const d = new Date(ts), now = new Date();
  const same = (a, b) => a.toDateString() === b.toDateString();
  if (same(d, now)) return "Today";
  const y = new Date(now); y.setDate(y.getDate() - 1);
  if (same(d, y)) return "Yesterday";
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}
function initials(name) {
  return (name || "?").trim().slice(0, 1).toUpperCase() || "?";
}
function say(msg) {
  if (typeof window.toast === "function") { try { try { toast(msg); return; } catch (s) { } window.toast(msg); return; } catch (e) {} }
  console.log("[chat]", msg);
}
function status(left, right, cls) {
  const l = $("ycStatusLeft"), r = $("ycStatusRight");
  if (l) { l.textContent = left; l.className = cls || ""; }
  if (r) r.textContent = right || "";
}
/* A group chat is a thread whose "other person" is the group id (g_...). That is
   what lets groups reuse the DM code for replies, edits, reactions, pictures,
   paging, caching, typing and receipts. */
function isGroupId(id) { return typeof id === "string" && id.startsWith("g_"); }
function threadId(a, b) {
  if (isGroupId(b)) return b;
  if (isGroupId(a)) return a;
  return [a, b].sort().join("_");
}
/* where each kind of thread keeps its data */
function msgsPath(tid)   { return isGroupId(tid) ? `${ROOT}/groups/${tid}/msgs`   : `${ROOT}/dm/${tid}`; }
function metaPath(tid)   { return isGroupId(tid) ? `${ROOT}/groups/${tid}/meta`   : `${ROOT}/dmMeta/${tid}`; }
function readsPath(tid)  { return isGroupId(tid) ? `${ROOT}/groups/${tid}/reads`  : `${ROOT}/reads/${tid}`; }
function typingPath(sc)  { return isGroupId(sc)  ? `${ROOT}/groups/${sc}/typing`  : `${ROOT}/typing/${sc}`; }

function localUid() {
  let u = localStorage.getItem("yc_uid");
  if (!u) { u = "u" + Math.random().toString(36).slice(2, 10); localStorage.setItem("yc_uid", u); }
  return u;
}
function nowPlaying() {
  const t = $("playerTitle"), a = $("playerArtist"), au = $("audioPlayer");
  const title = t ? t.textContent.trim() : "";
  if (!title || title === "No track playing") return null;
  const artist = a ? a.textContent.trim() : "";
  const firstArt = artist.split(',')[0];
  return title + (artist && artist !== "Select a track to play" ? " by " + firstArt : "");
}

/* ---------- profile picture lookup ---------- */
function pfpFor(uid) {
  if (uid === state.uid) return state.pfp || null;
  const prof = state.profiles[uid];
  if (prof && prof.pfp) return prof.pfp;
  const pres = state.people[uid];
  if (pres && pres.pfp) return pres.pfp;
  return null;
}
function nameFor(uid, fallback) {
  if (isGroupId(uid)) {
    const g = state.groups && state.groups[uid];
    return (g && g.name) || fallback || "Group chat";
  }
  const p = state.people[uid] || state.profiles[uid];
  if (p && p.name) return p.name;
  const t = state.threads && state.threads[uid];
  if (t && t.name) return t.name;
  return fallback || uid;
}

/* Anyone who used the app before profile pictures existed has no /profiles
   entry, so they'd vanish from People while still showing up in DMs. Scrape
   every place a uid+name pair can appear and merge them. */
function knownPeople() {
  const out = {};
  const put = (uid, name, extra) => {
    if (!uid || uid === state.uid) return;
    const cur = out[uid] || (out[uid] = { uid, name: null, lastSeen: 0 });
    if (!cur.name && name) cur.name = name;
    if (extra && extra > cur.lastSeen) cur.lastSeen = extra;
  };

  Object.values(state.people   || {}).forEach((p) => p && put(p.uid, p.name, p.lastSeen));
  Object.values(state.profiles || {}).forEach((p) => p && put(p.uid, p.name, p.ts));
  Object.entries(state.lastSeen || {}).forEach(([uid, ts]) => put(uid, null, Number(ts) || 0));
  // legacy source #1: anyone you've ever had a DM with
  Object.entries(state.threads || {}).forEach(([uid, t]) => t && put(uid, t.name, t.lastTs));
  // legacy source #2: anyone who has posted in the room recently
  (lastRoomMsgs || []).forEach((m) => { if (m && !m.system) put(m.uid, m.name, m.ts); });
  Object.values(state.stats || {}).forEach((st) => st && put(st.uid, st.name, 0));

  return out;
}

/* builds an avatar element: picture if there is one, otherwise the initial */
function avatarEl(uid, name, size) {
  const el = document.createElement("span");
  el.className = "yc-av" + (size ? " " + size : "");
  const src = pfpFor(uid);
  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = name || "";
    img.loading = "lazy";
    img.onerror = () => { el.innerHTML = ""; el.textContent = initials(name); };
    el.appendChild(img);
  } else {
    el.textContent = initials(name);
  }
  return el;
}
function paintAvatarInto(id, uid, name) {
  const host = $(id);
  if (!host) return;
  host.innerHTML = "";
  const src = pfpFor(uid);
  if (src) {
    const img = document.createElement("img");
    img.src = src; img.alt = name || "";
    img.onerror = () => { host.innerHTML = ""; host.textContent = initials(name); };
    host.appendChild(img);
  } else {
    host.textContent = initials(name);
  }
}
function refreshOwnAvatars() {
  paintAvatarInto("ycMeAv", state.uid, state.name);
  paintAvatarInto("ycMeBigAv", state.uid, state.name);
  paintAvatarInto("ycGateAv", state.uid, state.name || ($("ycNameInput") && $("ycNameInput").value));
  const btn = $("ycMeBtn");
  if (btn) btn.style.display = state.name ? "" : "none";
}

/* ---------- image handling (the part that used to be flaky) ---------- */
function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("couldn't read that file"));
    reader.onabort = () => reject(new Error("reading was cancelled"));
    reader.readAsDataURL(file);
  });
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload  = () => resolve(img);
    img.onerror = () => reject(new Error("that file isn't a readable image"));
    img.decoding = "async";
    img.src = src;
  });
}
function approxBytes(dataUrl) {
  const i = dataUrl.indexOf(",");
  return Math.round((dataUrl.length - i - 1) * 0.75);
}

function readFileAsArrayBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("couldn't read that file"));
    reader.readAsArrayBuffer(file);
  });
}

function fmtSize(b) {
  if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1).replace(/\.0$/, "") + "MB";
  return Math.max(1, Math.round(b / 1024)) + "KB";
}

function looksLikeGif(bytes) {
  // "GIF87a" / "GIF89a"
  return bytes.length > 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46;
}

/* More than one Graphic Control Extension block (0x21 0xF9 0x04) means more than
   one frame. Static GIFs still go through the normal compressor. */
function isAnimatedGif(bytes) {
  let frames = 0;
  for (let i = 0; i < bytes.length - 3; i++) {
    if (bytes[i] === 0x21 && bytes[i + 1] === 0xF9 && bytes[i + 2] === 0x04) {
      if (++frames > 1) return true;
    }
  }
  return false;
}

function canvasHasAlpha(ctx, w, h) {
  const data = ctx.getImageData(0, 0, w, h).data;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 255) return true;
  }
  return false;
}

async function shrinkImage(file, { maxDim, maxBytes, square = false }) {
  if (!file) throw new Error("no file");
  if (!/^image\//i.test(file.type || "")) throw new Error("that's not an image");
  if (file.size > RAW_MAX_BYTES) throw new Error("that picture is way too big");

  const dataUrl = await readFileAsDataURL(file);
  const img = await loadImage(dataUrl);
  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  if (!sw || !sh) throw new Error("that image is empty");

  let scale = 1;
  let quality = 0.82;

  for (let pass = 0; pass < 6; pass++) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";

    if (square) {
      const side = Math.round(maxDim * scale);
      canvas.width = canvas.height = side;
      const crop = Math.min(sw, sh);                 // centre-crop to a square
      ctx.drawImage(img, (sw - crop) / 2, (sh - crop) / 2, crop, crop, 0, 0, side, side);
    } else {
      const limit = maxDim * scale;
      const ratio = Math.min(1, limit / Math.max(sw, sh));
      canvas.width  = Math.max(1, Math.round(sw * ratio));
      canvas.height = Math.max(1, Math.round(sh * ratio));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }

    // jpeg for opaque images, webp (keeps alpha) when there's any transparency
    const hasAlpha = canvasHasAlpha(ctx, canvas.width, canvas.height);
    const mime = hasAlpha ? "image/webp" : "image/jpeg";

    let out = canvas.toDataURL(mime, quality);
    // if the browser can't do webp it silently returns png, which ignores quality
    const lossy = out.startsWith("data:" + mime);

    while (lossy && approxBytes(out) > maxBytes && quality > 0.4) {
      quality -= 0.12;
      out = canvas.toDataURL(mime, quality);
    }
    if (approxBytes(out) <= maxBytes) return out;

    scale *= 0.72;      // still too heavy — shrink the canvas and go again
    quality = 0.75;
  }
  throw new Error("couldn't get that picture small enough");
}

/* Front door for every picture. Animated GIFs are handed through untouched so
   they keep moving; everything else (including static GIFs) gets compressed. */
async function prepareImage(file, { maxDim, maxBytes, square = false, gifMaxBytes }) {
  if (!file) throw new Error("no file");
  if (!/^image\//i.test(file.type || "")) throw new Error("that's not an image");
  if (file.size > RAW_MAX_BYTES) throw new Error("that picture is way too big");

  const maybeGif = /gif/i.test(file.type || "") || /\.gif$/i.test(file.name || "");
  if (maybeGif) {
    const bytes = new Uint8Array(await readFileAsArrayBuffer(file));
    if (looksLikeGif(bytes) && isAnimatedGif(bytes)) {
      if (file.size > gifMaxBytes) {
        throw new Error(`that GIF is ${fmtSize(file.size)} — animated ones can't be shrunk, so keep it under ${fmtSize(gifMaxBytes)}`);
      }
      return { dataUrl: await readFileAsDataURL(file), gif: true };
    }
  }
  return { dataUrl: await shrinkImage(file, { maxDim, maxBytes, square }), gif: false };
}

/* ---------- config guard ---------- */
function configLooksFake() {
  return !CFG.databaseURL || String(CFG.databaseURL).includes("PASTE");
}

/* ---------- boot ---------- */
let db, dbfns, auth, authfns;

async function boot() {
  if (configLooksFake()) {
    status("not set up", "", "bad");
    showGateSetupNotice();
    return;
  }
  try {
    const appMod  = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js");
    const dbMod   = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js");
    const authMod = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js");
    dbfns = dbMod;
    authfns = authMod;
    const app = appMod.initializeApp(CFG, "youtify-chat");
    db = dbMod.getDatabase(app);
    auth = authMod.getAuth(app);
    try { ThemeSync.attach(app); } catch (e) { console.error("[theme-sync]", e); }
  } catch (err) {
    console.error("[chat] firebase load failed", err);
    status("offline — couldn't load Firebase", "", "bad");
    return;
  }

  state.uid  = localUid();
  state.name = localStorage.getItem("yc_name");

  // command receiver + announcements run whether or not you've picked a name
  listenCommands();
  listenAnnouncement();
  listenProfiles();

  refreshOwnAvatars();

  status("signing in…", "", "");
  authfns.onAuthStateChanged(auth, (user) => {
    state.authUid = user ? user.uid : null;
    if (!user) endSessionLocal();
    if (user && state.name) {
      // either a fresh login/signup, or Firebase quietly restoring a
      // session it remembered from last time — either way we're good.
      ensureSession();
    } else {
      // no linked account yet: brand new visitor, or someone who used
      // Youtify before this update and needs to lock in a password.
      showGate(defaultGateMode());
    }
  });

  state.ready = true;
}

function defaultGateMode() { return state.name ? "secure" : "signup"; }

function showGateSetupNotice() {
  markLoaded();
  showView("gate");
  const note = $("ycGateNote");
  if (note) {
    note.innerHTML = "Chat isn't configured yet. Paste your Firebase config into the <b>YOUTIFY_CHAT_CONFIG</b> block near the bottom of this file.";
  }
  const gi = $("ycNameInput"); if (gi) gi.disabled = true;
  const pi = $("ycPassInput"); if (pi) pi.disabled = true;
  const p2 = $("ycPass2Input"); if (p2) p2.disabled = true;
  const sb = $("ycGateSubmit"); if (sb) sb.disabled = true;
}

/* ---------- moderation ----------
   Mute used to be a one-off command that only set a variable, so refreshing the
   page cleared it. It lives in the database now and is re-read on every load. */
function applyMuted(on) {
  const changed = state.muted !== on;
  state.muted = !!on;
  if (state.muted) { try { stopTyping(); } catch (e) {} }
  const blocked = state.muted || state.kicked;

  const i = $("ycInput");
  if (i) {
    i.disabled = blocked;
    if (blocked) { i.value = ""; i.placeholder = state.kicked ? "You've been removed…" : "You've been muted…"; }
    else i.placeholder = state.view === "thread" ? ("message " + (state.openThread?.name || "")) : "message the room…";
  }
  const pb = $("ycPictureBtn"); if (pb) pb.disabled = blocked;
  const shb = $("ycShareBtn"); if (shb) shb.disabled = blocked;
  const eb = $("ycEmojiBtn");    if (eb) eb.disabled = blocked;
  const sb = $("ycSendBtn");    if (sb) sb.disabled = blocked;

  if (changed) say(state.muted ? "You've been muted in chat." : "You can chat again.");
}

function applyBanned(on) {
  const changed = state.kicked !== !!on;
  state.kicked = !!on;
  if (state.kicked) {
    try { if (meRef) dbfns.remove(meRef); } catch (e) {}
    close();
  }
  applyMuted(state.muted);          // re-evaluate the composer either way
  if (changed) say(state.kicked ? "You've been removed from the chat." : "You're allowed back in.");
}

function listenModeration() {
  const { ref, onValue } = dbfns;
  return onValue(ref(db, `${ROOT}/moderation/${state.uid}`), (snap) => {
    const m = snap.val() || {};
    if (isAdmin()) { applyBanned(false); applyMuted(false); return; }
    applyBanned(!!m.banned);
    applyMuted(!!m.muted);
  });
}

/* ---------- session / presence ---------- */
let meRef = null;
let connectedNow = false;
let reconnectTimer = null;
let profileHydrated = false;

/* startSession() attaches a pile of listeners and intervals and used to have no
   way back out. Logging out and in again in the same tab stacked a second copy
   of every one of them — double heartbeats, double renders. */
let sessionStarted = false;
const sessionTeardown = [];
function trackSession(x) { if (x) sessionTeardown.push(x); return x; }
function trackInterval(id) { sessionTeardown.push(() => clearInterval(id)); return id; }
function trackTimeout(id)  { sessionTeardown.push(() => clearTimeout(id));  return id; }

function ensureSession() {
  if (sessionStarted || !state.authUid || !state.name || !db) return;
  sessionStarted = true;
  startSession();
}

function endSessionLocal() {
  if (!sessionStarted) return;
  sessionStarted = false;
  try { if (jam.id && jam.host) endJam(); else if (jam.id) leaveJam(); } catch (e) {}
  try { stopTyping(); } catch (e) {}
  try { if (meRef) dbfns.remove(meRef); } catch (e) {}
  while (sessionTeardown.length) {
    const fn = sessionTeardown.pop();
    try { fn(); } catch (e) {}
  }
  meRef = null;
  profileHydrated = false;
  state.people = {}; state.profiles = {}; state.threads = {};
  state.stats = {}; state.lastSeen = {}; state.typing = {};
  state.people = {}; state.threads = {}; state.groups = {};
  lastRoomMsgs = null; lastThreadMsgs = null; lastNewsMsgs = null;
}

function startSession() {
  const { ref, set, onValue, onDisconnect, update } = dbfns;

  meRef = ref(db, `${ROOT}/presence/${state.uid}`);

  const lastSeenRef = ref(db, `${ROOT}/lastSeen/${state.uid}`);

  trackSession(onValue(ref(db, ".info/connected"), (snap) => {
    if (snap.val() !== true) {
      status("reconnecting…", "", "bad");
      /* Wait a moment before covering the chat — Firebase blips offline for a
         fraction of a second all the time, and flashing a full-screen overlay
         for each one would be worse than the drop itself. */
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(() => {
        if (!connectedNow) setLoading(true, chatLoaded ? "reconnecting…" : "connecting…");
      }, 1500);
      connectedNow = false;
      return;
    }
    connectedNow = true;
    clearTimeout(reconnectTimer);
    // back online: drop the overlay once we've shown real data at least once
    if (chatLoaded) setLoading(false);
    if (state.kicked) return;        // a banned tab must not re-announce itself
    onDisconnect(meRef).remove();
    // stamped by the server when this tab drops, so "last seen" stays honest
    // even if the browser is killed without warning
    try { onDisconnect(lastSeenRef).set(dbfns.serverTimestamp()); } catch (e) {}
    set(lastSeenRef, Date.now()).catch(() => {});
    set(meRef, {
      uid: state.uid,
      name: state.name || "unnamed",
      joined: Date.now(),
      lastSeen: Date.now(),
      track: nowPlaying() || null,
      agent: (navigator.userAgent || "").slice(0, 120),
      version: state.version || null,
      hasPfp: !!state.pfp
    }).catch((err) => console.error("[chat] presence write failed", err));
    status("connected", "as " + state.name, "ok");
  }));

  publishProfile();

  // heartbeat + now-playing report
  let beats = 0;
  let lastTrack;
  trackInterval(setInterval(() => {
    if (state.kicked || !meRef) return;
    const t = nowPlaying() || null;
    const due = (++beats % 4 === 0);
    if (t === lastTrack && !due) return;
    lastTrack = t;
    update(meRef, { lastSeen: Date.now(), track: t, name: state.name || "unnamed" }).catch(() => {});
    if (due) set(lastSeenRef, Date.now()).catch(() => {});
  }, 15000));

  // when the host hits play/pause/seek/skip, push it out without waiting for the loop
  // Crossfade swaps which of the two <audio> elements is the live one, so listen on both
  // and only react to the active one. Otherwise play/pause/seek/speed stop publishing after
  // the first crossfade, and the fading-out/in element's events publish mid-fade.
  ["play", "pause", "seeked", "ended", "loadedmetadata", "ratechange"].forEach((ev) => {
    ["audioPlayer", "audioPlayer2"].forEach((id) => {
      const a = document.getElementById(id);
      if (!a) return;
      a.addEventListener(ev, (e) => {
        const p = P();
        if (p && p.isActiveElement && !p.isActiveElement(e.target)) return;
        if (jam.id && jam.host && !jam.applying) publishJam(true);
      });
    });
  });
  // the crossfade finishing is the moment the host's track actually changes
  document.addEventListener("youtify:crossfade-swapped", () => {
    if (jam.id && jam.host && !jam.applying) publishJam(true);
  });

  window.addEventListener("beforeunload", () => {
    try { if (meRef) dbfns.remove(meRef); } catch (e) {}
    try { if (jam.id && jam.host) dbfns.remove(dbfns.ref(db, `${ROOT}/jams/${jam.id}`)); } catch (e) {}
    try { stopTyping(); } catch (e) {}
  });

  trackSession(listenModeration());
  trackSession(initAdmin());
  trackSession(listenJams());
  startJamLoop();
  trackSession(listenPresence());
  trackSession(listenLastSeen());
  trackSession(listenRoom());
  trackSession(listenNews());
  trackSession(listenThreads());
  trackSession(listenGroups());
  trackSession(listenStats());
  if (!chatLoaded) setLoading(true, "loading chat…");

  hydrateProfile().then(pullFullStats);
  pullKeys();
  refreshOwnAvatars();

  // stats live in IndexedDB and load async, so give them a beat before the first push
  trackTimeout(setTimeout(() => publishStats(true), 4000));
  trackInterval(setInterval(() => publishStats(false), 60000));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { stopTyping(); return; }
    publishStats(false);
    markVisibleRead();
  });
  window.addEventListener("focus", markVisibleRead);

  showView("room");
}

/* profiles live in their own node so message payloads stay tiny */
function publishProfile() {
  if (!db || !state.name) return Promise.resolve();
  // On a new device this would otherwise fire before hydrateProfile() has read
  // the server, wiping your picture and bio with this device's blank ones.
  if (!profileHydrated) return Promise.resolve();
  const { ref, set } = dbfns;
  return set(ref(db, `${ROOT}/profiles/${state.uid}`), {
    uid: state.uid,
    name: state.name,
    bio: (state.bio || "").slice(0, 160),
    handle: state.handle || null,
    pfp: state.pfp || null,
    ts: Date.now()
  }).catch((err) => {
    console.error("[chat] profile write failed", err);
    say("Couldn't save your profile picture — try a smaller one.");
  });
}

/* The server owns your profile now; localStorage is only a cache so the avatar
   isn't blank for a second on reload. Pulling it down on login is what makes a
   second device show your picture and bio instead of nothing. */
async function hydrateProfile() {
  if (!db || !state.uid) return;
  try {
    const snap = await dbfns.get(dbfns.ref(db, `${ROOT}/profiles/${state.uid}`));
    const rec = snap && snap.val();
    if (rec) {
      if (rec.name) { state.name = rec.name; try { localStorage.setItem("yc_name", rec.name); } catch (e) {} }
      state.pfp = rec.pfp || null;
      state.bio = rec.bio || "";
      state.handle = rec.handle || null;
      try {
        if (state.pfp) localStorage.setItem("yc_pfp", state.pfp);
        else localStorage.removeItem("yc_pfp");
        localStorage.setItem("yc_bio", state.bio);
      } catch (e) {}
      profileHydrated = true;
      refreshOwnAvatars();
      if (state.view === "me") { const b = $("ycMeBio"); if (b) { b.value = state.bio; paintBioCount(); } }
    } else {
      // first time on the server — push whatever this device has
      profileHydrated = true;
      await publishProfile();
    }
  } catch (err) {
    console.error("[chat] couldn't load your profile", err);
  }
}

function listenProfiles() {
  const { ref, onChildAdded, onChildChanged, onChildRemoved } = dbfns;
  const r = ref(db, `${ROOT}/profiles`);
  const upd = (snap) => {
    const v = snap.val() || {};
    const old = state.profiles[snap.key];
    state.profiles[snap.key] = v;
    if (!old || old.name !== v.name || old.pfp !== v.pfp || old.handle !== v.handle || old.bio !== v.bio) {
      bumpPeople();
      schedule("repaint", repaint);
    }
  };
  onChildAdded(r, upd);
  onChildChanged(r, upd);
  onChildRemoved(r, (snap) => { delete state.profiles[snap.key]; bumpPeople(); schedule("repaint", repaint); });
}

function listenLastSeen() {
  const { ref, onValue } = dbfns;
  return onValue(ref(db, `${ROOT}/lastSeen`), (snap) => {
    state.lastSeen = snap.val() || {};
    if (state.view === "people") schedule("people", renderPeople);
  });
}

let presSig = "", presNames = "";
function listenPresence() {
  const { ref, onValue } = dbfns;
  presSig = ""; presNames = "";
  return onValue(ref(db, `${ROOT}/presence`), (snap) => {
    state.people = snap.val() || {};
    const list = Object.values(state.people).filter(Boolean);

    const names = list.map((p) => (p.uid || "") + "|" + (p.name || "")).sort().join("\n");
    if (names !== presNames) { presNames = names; bumpCandidates(); }

    const sig = list.map((p) => (p.uid || "") + "|" + (p.name || "") + "|" + (p.track || "")).sort().join("\n");
    if (sig === presSig) return;
    presSig = sig;

    const others = Object.keys(state.people).filter((k) => k !== state.uid).length;
    const c = $("ycOnlineCount"); if (c) c.textContent = others ? String(others) : "";
    if (state.view === "people") schedule("people", renderPeople);
    if (threadsAreVisible()) schedule("dms", renderThreads);
    if (state.view === "thread" && state.openThread) refreshThreadHead();
  });
}

/* redraw whatever is currently on screen (used when profiles change) */
function repaint() {
  refreshOwnAvatars();
  renderThreads();
  if (state.view === "people") renderPeople();
  else if (state.view === "thread") { refreshThreadHead(); if (lastThreadMsgs) renderMessages($("ycThreadScroll"), lastThreadMsgs, "No messages yet — say hi."); }
  else if (state.view === "room" && lastRoomMsgs) renderMessages($("ycRoomScroll"), lastRoomMsgs, "No messages yet. Say something 👀");
  else if (state.view === "announce" && lastNewsMsgs) renderMessages($("ycNewsScroll"), lastNewsMsgs, "No announcements yet.");
  if (state.view === "profile" && state.openProfile) renderProfile(state.openProfile);
}

/* ---------- public room ---------- */
let lastRoomMsgs = null, lastThreadMsgs = null, lastNewsMsgs = null;

/* coalesce bursts of updates into one paint per frame */
const _sched = {};
function schedule(name, fn) {
  if (_sched[name]) return;
  _sched[name] = requestAnimationFrame(() => {
    _sched[name] = 0;
    try { fn(); } catch (e) { console.error("[chat] render failed", e); }
  });
}

const ROOM_LIMIT = 100;

function listenRoom() {
  const { ref, query, limitToLast, onChildAdded, onChildChanged, onChildRemoved } = dbfns;
  const q = query(ref(db, `${ROOT}/room`), limitToLast(ROOM_LIMIT));
  const map = new Map();

  const rebuild = () => {
    lastRoomMsgs = [...map.values()].sort((a, b) => (a.ts || 0) - (b.ts || 0));
    markLoaded();
    renderMessages($("ycRoomScroll"), lastRoomMsgs, "No messages yet. Say something 👀");
    if (canSee("room")) markRoomRead(); else recountUnread();
    if (state.view === "people") renderPeople();
  };
  const kick = () => schedule("room", rebuild);

  const put = (snap) => {
    const m = { key: snap.key, ...snap.val() };
    map.set(snap.key, m);
    maybeNotify(m, "room");
    kick();
  };

  const offs = [
    onChildAdded(q, put),
    onChildChanged(q, put),
    onChildRemoved(q, (s) => { map.delete(s.key); kick(); })
  ];
  // empty room never fires a child event, so make sure the loader still clears
  const t = setTimeout(kick, 1200);

  return () => { clearTimeout(t); offs.forEach((f) => { try { f(); } catch (e) {} }); };
}

/* ---------- announcement channel ----------
   Read-only for everyone in the app. Posts are written by the control panel to
   <ROOT>/news, so the database rules should only let the admin write there. */
const NEWS_LIMIT = 100;

/* Styled from here (ID selectors) so the channel looks right no matter which
   stylesheet build the page ends up loading. */
(function injectNewsStyle() {
  if (document.getElementById("ycNewsStyle")) return;
  const st = document.createElement("style");
  st.id = "ycNewsStyle";
  st.textContent = `
#ycViewNews .yc-news-intro {
  display: flex; align-items: center; gap: 8px; flex-shrink: 0;
  padding: 11px 16px; font-size: 13px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
#ycViewNews .yc-news-intro b { font-size: 14px; font-weight: 700; }
#ycViewNews .yc-news-intro span { margin-left: auto; font-size: 11px; opacity: .55; }
#ycNewsScroll { gap: 10px; padding: 14px; }
#ycNewsScroll .yc-msg.system { align-self: stretch; width: 100%; max-width: 100%; }
#ycNewsScroll .yc-msg.system .yc-msg-col { width: 100%; align-items: stretch; gap: 0; }
#ycNewsScroll .yc-news-meta {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  margin: 0 2px 6px; font-size: 12px;
}
#ycNewsScroll .yc-news-meta b { color: var(--accent, #1db954); font-weight: 700; }
#ycNewsScroll .yc-news-meta .when { opacity: .5; font-size: 11px; }
#ycNewsScroll .yc-msg.system .yc-msg-bubble,
#ycNewsScroll .yc-msg.system.announce .yc-msg-bubble {
  box-sizing: border-box; width: 100%;
  text-align: center; font-size: 14px; line-height: 1.5;
  color: var(--text-primary, #fff);
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-top: 3px solid var(--accent, #1db954);
  border-radius: 12px; padding: 12px 16px;
  white-space: pre-wrap; overflow-wrap: anywhere;
}`;
  st.textContent += "\n";
  document.head.appendChild(st);
})();
const NEWS_UNREAD_WINDOW = 7 * 24 * 60 * 60 * 1000;   // don't badge a new account with ancient history

function listenNews() {
  const { ref, query, limitToLast, onChildAdded, onChildChanged, onChildRemoved } = dbfns;
  const q = query(ref(db, `${ROOT}/news`), limitToLast(NEWS_LIMIT));
  const map = new Map();

  const rebuild = () => {
    lastNewsMsgs = [...map.values()].sort((a, b) => (a.ts || 0) - (b.ts || 0));
    renderMessages($("ycNewsScroll"), lastNewsMsgs, "No announcements yet.");
    if (canSee("announce")) markNewsRead(); else recountUnread();
  };
  const kick = () => schedule("news", rebuild);

  const put = (snap) => {
    const m = { key: snap.key, ...snap.val(), system: true, kind: "announce" };
    map.set(snap.key, m);
    maybeNotify(m, "announce");
    kick();
  };

  const offs = [
    onChildAdded(q, put),
    onChildChanged(q, put),
    onChildRemoved(q, (s) => { map.delete(s.key); kick(); })
  ];
  const t = setTimeout(kick, 1200);   // an empty channel never fires a child event

  return () => { clearTimeout(t); offs.forEach((f) => { try { f(); } catch (e) {} }); };
}

/* ---------- DM threads ---------- */
function listenThreads() {
  const { ref, onValue } = dbfns;
  return onValue(ref(db, `${ROOT}/dmIndex/${state.uid}`), (snap) => {
    const prevThreads = state.threads || {};
    state.threads = snap.val() || {};
    bumpPeople();
    // a DM in a thread you're not looking at still deserves an alert
    Object.entries(state.threads).forEach(([uid, t]) => {
      if (!t || t.lastFrom === state.uid) return;
      const before = prevThreads[uid];
      if (before && (before.lastTs || 0) >= (t.lastTs || 0)) return;
      maybeNotify(
        { uid, key: uid + ":" + t.lastTs, name: t.name || nameFor(uid), text: t.lastText, ts: t.lastTs },
        "dm", uid
      );
    });
    recountUnread();
    renderThreads();
    if (state.view === "people") renderPeople();
  });
}

function readKey(other) { return `yc_read_${threadId(state.uid, other)}`; }
const ROOM_READ_KEY = "yc_read_room";
const NEWS_READ_KEY = "yc_read_news";

function readStamp(key) { return Number(localStorage.getItem(key) || 0); }
/* Only ever move a read marker forwards, so an out-of-order update can't
   un-read something you already saw. */
function bumpRead(key, ts) {
  const next = Math.max(readStamp(key), Number(ts) || 0);
  try { localStorage.setItem(key, String(next)); } catch (e) {}
}

function panelIsOpen() {
  const p = $("ycPanel");
  return !!p && p.classList.contains("open") && !document.body?.classList.contains("full-lyrics-open");
}
/* A message only counts as read if it was actually on screen: panel open,
   tab in the foreground, and the right view showing. */
function canSee(view) {
  return panelIsOpen() && !document.hidden && state.view === view;
}

/* ============================ LISTENING JAMS ============================
   One person hosts; everyone else follows. The host publishes what it's playing
   plus the position and the wall-clock time it was true, so guests can work out
   where playback *should* be right now rather than where it was when the
   message was sent. Guests only nudge themselves when drift gets audible. */
const JAM_DRIFT     = 0.45;    // seconds of slop we tolerate before correcting
const JAM_HEARTBEAT = 4000;    // host re-publishes at least this often
const JAM_STALE     = 20000;   // a jam with no heartbeat this long is dead

const jam = {
  id: null,          // jam you're in
  host: false,
  data: null,        // the jam node
  unsub: null,
  unsubList: null,
  list: {},          // all open jams, for the "join" prompt
  applying: false,   // guard so our own seeks don't look like host input
  wantId: null,      // track we're waiting on a download for
  lastSent: null,
  savedSpeed: null,  // guest's own speed before the jam took over; restored on leave
  dismissed: new Set() // jam "id:createdAt" keys you've declined or left — stops the invite from nagging you
};

/* identifies one specific invite (not just the host) so a new jam from the
   same person later isn't dismissed just because the old one was */
function jamKey(j) { return `${j.id}:${j.createdAt || 0}`; }

function dismissJam(j) {
  jam.dismissed.add(jamKey(j));
  paintJam();
}

function visibleOpenJams() {
  return openJams().filter((j) => !jam.dismissed.has(jamKey(j)));
}

function P() { return window.YoutifyPlayer || null; }

/* Both sides stamp/compare times, so use the database's clock instead of each
   machine's own. A guest whose PC clock is a second off would otherwise sit a
   second out of sync forever. Falls back to local time until the offset arrives. */
let jamClockOffset = 0, jamClockUnsub = null;
function startJamClock() {
  if (jamClockUnsub || !db || !dbfns) return;
  try {
    jamClockUnsub = dbfns.onValue(dbfns.ref(db, ".info/serverTimeOffset"), (snap) => {
      const v = Number(snap.val());
      if (isFinite(v)) jamClockOffset = v;
    });
  } catch (e) {}
}
function jamNow() { return Date.now() + jamClockOffset; }

/* ---------- host side ---------- */
function jamSnapshot() {
  const p = P();
  const np = p && p.nowPlaying();
  if (!np) return null;
  return {
    key: np.key || null,
    id: np.id || null,
    title: np.title,
    artist: np.artist,
    duration: np.duration,
    position: np.position,
    playing: np.playing,
    rate: np.rate || 1,
    at: jamNow()
  };
}

function jamStateChanged(a, b) {
  if (!a || !b) return true;
  if (a.key !== b.key || a.playing !== b.playing) return true;
  if ((a.rate || 1) !== (b.rate || 1)) return true;   // host changed speed
  // a jump the listener would actually notice: compare against where the last
  // message said we'd be by now (at the host's speed), not the raw old position
  const elapsed = Math.max(0, ((a.at || 0) - (b.at || 0)) / 1000);
  const expected = (b.position || 0) + (b.playing ? elapsed * (b.rate || 1) : 0);
  return Math.abs((a.position || 0) - expected) > 1.5;
}

async function publishJam(force) {
  if (!jam.id || !jam.host || !db) return;
  const snap = jamSnapshot();
  if (!snap) return;
  if (!force && !jamStateChanged(snap, jam.lastSent) &&
      jamNow() - ((jam.lastSent && jam.lastSent.at) || 0) < JAM_HEARTBEAT) return;
  jam.lastSent = snap;
  try { await dbfns.update(dbfns.ref(db, `${ROOT}/jams/${jam.id}`), { now: snap, beat: jamNow() }); }
  catch (err) { console.error("[jam] publish failed", err); }
}

async function startJam(inviteUid) {
  if (!state.name || !db) { say("Log in to chat first to start a jam."); return; }
  if (jam.id) { say("You're already in a jam."); return; }
  const id = state.uid;                       // one jam per person, keeps it simple
  startJamClock();
  const now = jamSnapshot();
  const invite = inviteUid || null;            // set only when started from a DM — makes it private
  try {
    await dbfns.set(dbfns.ref(db, `${ROOT}/jams/${id}`), {
      id, host: state.uid, hostName: state.name,
      createdAt: Date.now(), beat: jamNow(),
      now: now || null,
      invite,
      members: { [state.uid]: { name: state.name, ts: Date.now() } }
    });
    try { dbfns.onDisconnect(dbfns.ref(db, `${ROOT}/jams/${id}`)).remove(); } catch (e) {}
    jam.id = id; jam.host = true; jam.lastSent = null;
    watchJam(id);
    say(invite ? `Private jam started — just for ${nameFor(invite)}.` : "Jam started — people can join from the chat panel.");
    if (!now) say("Nothing's playing yet — press play and they'll follow along.");
  } catch (err) {
    console.error("[jam] start failed", err);
    say("Couldn't start a jam.");
  }
}

async function endJam() {
  if (!jam.id || !jam.host) return;
  const id = jam.id;
  leaveJamLocal();
  try { await dbfns.remove(dbfns.ref(db, `${ROOT}/jams/${id}`)); } catch (e) {}
  say("Jam ended.");
}

/* ---------- guest side ---------- */
async function joinJam(id) {
  if (!id || !db || !state.name) return;
  if (jam.id === id) return;
  startJamClock();
  if (jam.id) await leaveJam();
  jam.id = id; jam.host = false; jam.wantId = null;
  try {
    await dbfns.set(dbfns.ref(db, `${ROOT}/jams/${id}/members/${state.uid}`),
                    { name: state.name, ts: Date.now() });
    try { dbfns.onDisconnect(dbfns.ref(db, `${ROOT}/jams/${id}/members/${state.uid}`)).remove(); } catch (e) {}
  } catch (err) { console.error("[jam] join failed", err); }
  watchJam(id);
  say("Listening along.");
}

function leaveJamLocal() {
  if (jam.savedSpeed != null) {
    const back = jam.savedSpeed; jam.savedSpeed = null;
    try { const p = P(); if (p) p.setSpeed(back); } catch (e) {}
  }
  if (jam.unsub) { try { jam.unsub(); } catch (e) {} }
  jam.unsub = null; jam.id = null; jam.host = false;
  jam.data = null; jam.wantId = null; jam.lastSent = null;
  paintJam();
}

async function leaveJam() {
  const id = jam.id;
  if (!id) return;
  const wasHost = jam.host;
  const createdAt = jam.data && jam.data.createdAt; // grab before leaveJamLocal() clears jam.data
  leaveJamLocal();
  if (wasHost) { try { await dbfns.remove(dbfns.ref(db, `${ROOT}/jams/${id}`)); } catch (e) {} }
  else {
    try { await dbfns.remove(dbfns.ref(db, `${ROOT}/jams/${id}/members/${state.uid}`)); } catch (e) {}
    // don't immediately re-prompt to rejoin the same invite you just left
    jam.dismissed.add(`${id}:${createdAt || 0}`);
  }
  say("Left the jam.");
}

function watchJam(id) {
  if (jam.unsub) { try { jam.unsub(); } catch (e) {} }
  jam.unsub = dbfns.onValue(dbfns.ref(db, `${ROOT}/jams/${id}`), (snap) => {
    const v = snap.val();
    if (!v) { if (jam.id === id) { leaveJamLocal(); say("The jam ended."); } return; }
    jam.data = v;
    paintJam();
    if (!jam.host) followJam(v);
  });
}

/* Where should playback be right now, given when the host said what it said? */
function jamTargetPosition(now) {
  const base = Number(now.position) || 0;
  if (!now.playing) return base;
  const rate = Number(now.rate) || 1;   // media advances `rate` seconds per real second
  const t = jamNow();
  return base + Math.max(0, (t - (Number(now.at) || t)) / 1000) * rate;
}

async function followJam(v) {
  const p = P();
  const now = v && v.now;
  if (!p || !now || jam.applying) return;

  if (!now.key) return;

  // Match the host's speed (remember ours so we can give it back on leave).
  // Without this a 1.2x host runs away from a 1x guest and the guest's drift
  // correction keeps seeking, which sounds like constant skipping.
  const hostRate = Number(now.rate) || 1;
  if (Math.abs(p.speed() - hostRate) > 0.001) {
    if (jam.savedSpeed == null) jam.savedSpeed = p.speed();
    p.setSpeed(hostRate);
  }

  const idx = p.findIndexByKey(now.key);
  if (idx === -1) {
    // Missing it. YouTube tracks can be pulled in; a local file nobody else has
    // simply isn't available, and we say so rather than spinning on "getting
    // the track" forever.
    if (jam.wantId !== now.key) {
      jam.wantId = now.key;
      const ok = now.id ? p.fetchById(now.id, now.title, now.artist) : false;
      say(ok ? "Getting " + (now.title || "the track") + "…"
             : "You don't have " + (now.title || "that track") + " — you'll be quiet until the next one.");
    }
    paintJam();
    return;
  }
  jam.wantId = null;

  const target = jamTargetPosition(now);
  const current = p.nowPlaying();
  const sameTrack = current && current.key === now.key;

  jam.applying = true;
  try {
    if (!sameTrack) {
      if (now.playing) await p.playAt(idx, target);
      else { await p.playAt(idx, target); p.pause(); }
    } else {
      if (Math.abs(p.position() - target) > JAM_DRIFT) p.seek(target);
      if (now.playing && !p.isPlaying()) p.resume();
      if (!now.playing && p.isPlaying()) p.pause();
    }
  } catch (err) {
    console.error("[jam] follow failed", err);
  } finally {
    // let the audio element settle before we trust our own readings again
    setTimeout(() => { jam.applying = false; }, 250);
  }
}

/* ---------- discovery ---------- */
function listenJams() {
  startJamClock();
  return dbfns.onValue(dbfns.ref(db, `${ROOT}/jams`), (snap) => {
    jam.list = snap.val() || {};
    paintJam();
  });
}

function openJams() {
  const now = jamNow();
  return Object.values(jam.list || {})
    .filter((j) => j && j.host && j.host !== state.uid && (now - (j.beat || j.createdAt || 0)) < JAM_STALE)
    .filter((j) => !j.invite || j.invite === state.uid); // private jams only show to the person invited
}

function jamMemberNames() {
  const m = (jam.data && jam.data.members) || {};
  return Object.entries(m).map(([uid, v]) => (uid === state.uid ? "you" : (v && v.name) || nameFor(uid)));
}

/* ---------- the bar in the chat panel ---------- */
function paintJam() {
  const bar = $("ycJam");
  if (!bar) return;
  const txt = bar.querySelector(".txt");
  const acts = bar.querySelector(".acts");
  if (!txt || !acts) return;
    const sigNow = JSON.stringify([
    jam.id, jam.host, jam.wantId,
    jam.data && [jam.data.hostName, jam.data.now && jam.data.now.title, Object.keys(jam.data.members || {}).length],
    visibleOpenJams().map((j) => [j.id, j.hostName, j.invite, j.now && j.now.title])
  ]);
  if (sigNow === jam._sig) return;
  jam._sig = sigNow;
  acts.innerHTML = "";

  const mk = (label, fn, cls) => {
    const b = document.createElement("button");
    b.textContent = label;
    if (cls) b.className = cls;
    b.onclick = (e) => { e.stopPropagation(); fn(); };
    acts.appendChild(b);
    return b;
  };

  if (jam.id && jam.data) {
    const names = jamMemberNames();
    const who = names.length > 1 ? names.length + " listening" : "waiting for people";
    const track = jam.data.now && jam.data.now.title;
    if (jam.host) {
      txt.textContent = "Hosting a jam · " + who;
      mk("End", endJam, "danger");
    } else {
      const waiting = jam.wantId
        ? (String(jam.wantId).startsWith("yt:") ? "Getting the track…" : "You don't have this one")
        : null;
      txt.textContent = (waiting || ("Listening with " + (jam.data.hostName || "someone"))) +
                        (track ? " · " + track : "");
      mk("Leave", leaveJam);
    }
    bar.classList.add("on");
    return;
  }

  const open = visibleOpenJams();
  if (open.length) {
    const j = open[0];
    const verb = j.invite ? "invited you to a jam" : "is hosting a jam";
    txt.textContent = (j.hostName || "Someone") + " " + verb +
                      (j.now && j.now.title ? " · " + j.now.title : "");
    mk("Join", () => joinJam(j.id), "accent");
    mk("Dismiss", () => dismissJam(j));
    bar.classList.add("on");
    return;
  }

  // no ambient "listen together" prompt anymore — jams are invite-only,
  // started explicitly with /jam from inside a DM
  bar.classList.remove("on");
  txt.textContent = "";
}

/* host publishes on a loop; guests re-check drift on the same loop */
function startJamLoop() {
  trackInterval(setInterval(() => {
    // repaint every tick: the idle "start a jam" state depends on what's
    // playing locally, which fires no database event at all
    paintJam();
    if (!jam.id) return;
    if (jam.host) publishJam(false);
    else if (jam.data) followJam(jam.data);
  }, 2000));
}

/* ---------- desktop notifications ----------
   Only for things actually aimed at you: a DM, or an @mention in the room. The
   room is too busy to notify on every message. Nothing fires while you're
   looking at the conversation it came from. */
const NOTIF_KEY = "yc_notifications";
function notifsOn() {
  try { return localStorage.getItem(NOTIF_KEY) === "1"; } catch (e) { return false; }
}
function notifSupported() { return typeof Notification !== "undefined"; }

async function toggleNotifs() {
  if (!notifSupported()) { say("This browser doesn't support notifications."); return; }
  if (notifsOn()) {
    try { localStorage.setItem(NOTIF_KEY, "0"); } catch (e) {}
    paintNotifSwitch();
    say("Notifications off.");
    return;
  }
  let perm = Notification.permission;
  if (perm === "default") {
    try { perm = await Notification.requestPermission(); } catch (e) { perm = "denied"; }
  }
  if (perm !== "granted") {
    say("Your browser is blocking notifications for this page.");
    paintNotifSwitch();
    return;
  }
  try { localStorage.setItem(NOTIF_KEY, "1"); } catch (e) {}
  paintNotifSwitch();
  say("Notifications on.");
}
function paintNotifSwitch() {
  const sw = $("ycNotifSwitch");
  if (!sw) return;
  const on = notifsOn() && notifSupported() && Notification.permission === "granted";
  sw.classList.toggle("on", on);
  const note = $("ycNotifNote");
  if (note) {
    note.textContent = !notifSupported() ? "Not supported in this browser."
      : Notification.permission === "denied" ? "Blocked in your browser settings."
      : "";
  }
}

/* keyed so the same message can't notify twice across re-renders */
const notified = new Set();
function notify(title, body, tag, onClick) {
  if (!notifsOn() || !notifSupported() || Notification.permission !== "granted") return;
  try {
    const n = new Notification(title, { body: String(body || "").slice(0, 140), tag, silent: false });
    n.onclick = () => {
      try { window.focus(); } catch (e) {}
      try { open(); if (onClick) onClick(); } catch (e) {}
      n.close();
    };
    setTimeout(() => { try { n.close(); } catch (e) {} }, 12000);
  } catch (e) {}
}

/* Decides whether a message deserves an alert. Deliberately quiet: nothing if
   you can already see it, nothing for your own messages, nothing for old ones. */
function maybeNotify(m, kind, threadUid) {
  if (!m || (m.system && kind !== "announce") || m.uid === state.uid) return;
  if (!sessionStarted || state.kicked) return;

  /* Mark it handled before any of the suppression checks. Otherwise a message
     you were already looking at — or one that arrived while notifications were
     off — sits unmarked and fires later as a backlog the moment something
     changes. */
  const seenKey = kind + ":" + (m.key || (threadUid + ":" + m.ts));
  if (notified.has(seenKey)) return;
  notified.add(seenKey);
  if (notified.size > 400) notified.clear();

  if ((m.ts || 0) < BOOT) return;                       // don't replay history on load
  if (Date.now() - (m.ts || 0) > 60000) return;         // nor anything stale

  /* Nudge once, the first time something would have alerted them, so the
     feature isn't buried in a settings panel nobody opens. */
  if (!notifsOn() && notifSupported() && Notification.permission !== "denied") {
    try {
      if (!localStorage.getItem("yc_notif_nudged")) {
        localStorage.setItem("yc_notif_nudged", "1");
        say("Want alerts when you're on another tab? Turn on Notifications in your profile.");
      }
    } catch (e) {}
  }

  if (kind === "announce") {
    if (canSee("announce")) return;
    notify(
      "📢 Announcement",
      plainFmt(previewText(m.text)),
      "announce:" + m.key,
      () => showView("announce")
    );
  } else if (kind === "room") {
    if (!mentionsMe(m)) return;                         // room only alerts on @you
    if (canSee("room")) return;
    notify(
      (m.name || nameFor(m.uid)) + " mentioned you",
      imageSrcOf(m) ? (m.gif ? "Sent a GIF" : "Sent a picture") : plainFmt(previewText(m.text)),
      "room:" + m.key,
      () => showView("room")
    );
  } else {
    const looking = canSee("thread") && state.openThread && state.openThread.uid === threadUid;
    if (looking) return;
    notify(
      m.name || nameFor(m.uid),
      imageSrcOf(m) ? (m.gif ? "Sent a GIF" : "Sent a picture") : plainFmt(previewText(m.text)),
      "dm:" + m.key,
      () => openThread(threadUid, nameFor(threadUid))
    );
  }
}

/* ---------- typing indicators ----------
   typing/<scope>/<uid> = { name, ts }. Writes are throttled hard, and readers
   treat anything older than TYPING_TTL as "stopped" — so a tab that dies
   mid-sentence can't leave someone typing forever. */
const TYPING_TTL    = 6000;    // how long an entry stays believable
const TYPING_REPEAT = 2500;    // don't re-announce more often than this
const TYPING_IDLE   = 3500;    // stop announcing after this long without a keystroke

let typingLastSent = 0;
let typingIdleTimer = null;
let typingTicker = null;

function typingScopeKey() {
  if (state.view === "thread" && state.openThread) return threadId(state.uid, state.openThread.uid);
  if (state.view === "room") return "room";
  return null;
}

function typingRef(scope) {
  return dbfns.ref(db, `${typingPath(scope)}/${state.uid}`);
}

function announceTyping() {
  if (!db || !state.name || state.kicked || state.muted) return;
  const scope = typingScopeKey();
  if (!scope) return;

  clearTimeout(typingIdleTimer);
  typingIdleTimer = setTimeout(() => stopTyping(), TYPING_IDLE);

  const now = Date.now();
  if (now - typingLastSent < TYPING_REPEAT) return;   // throttle the writes
  typingLastSent = now;

  const r = typingRef(scope);
  dbfns.set(r, { name: state.name, ts: now }).catch(() => {});
  try { dbfns.onDisconnect(r).remove(); } catch (e) {}
}

function stopTyping(scope) {
  clearTimeout(typingIdleTimer);
  typingIdleTimer = null;
  typingLastSent = 0;
  const key = scope || typingScopeKey();
  if (!db || !state.name || !key) return;
  dbfns.remove(typingRef(key)).catch(() => {});
}

function listenTyping(scope) {
  if (state.unsubTyping) { try { state.unsubTyping(); } catch (e) {} state.unsubTyping = null; }
  state.typing = {};
  state.typingScope = scope;
  paintTyping();
  if (!scope || !db) return;
  const { ref, onValue } = dbfns;
  state.unsubTyping = onValue(ref(db, typingPath(scope)), (snap) => {
    if (state.typingScope !== scope) return;
    state.typing = snap.val() || {};
    paintTyping();
  });
}

function typingNames() {
  const now = Date.now();
  return Object.entries(state.typing || {})
    .filter(([uid, v]) => uid !== state.uid && v && (now - (v.ts || 0) < TYPING_TTL))
    .map(([uid, v]) => nameFor(uid, v.name));
}

function paintTyping() {
  const el = $("ycTyping");
  if (!el) return;
  const names = typingNames();
  if (!names.length) { el.classList.remove("on"); el.querySelector(".who").textContent = ""; return; }

  let label;
  if (names.length === 1) label = names[0] + " is typing";
  else if (names.length === 2) label = names[0] + " and " + names[1] + " are typing";
  else label = names.length + " people are typing";

  el.querySelector(".who").textContent = label;
  el.classList.add("on");
}

/* Entries expire by time, not by an event, so nudge the label periodically. */
function startTypingTicker() {
  clearInterval(typingTicker);
  typingTicker = setInterval(() => { if (typingNames !== undefined) paintTyping(); }, 1500);
}

/* ---------- read receipts ----------
   Each side publishes the timestamp of the newest message it has actually seen
   to reads/<threadId>/<uid>. markThreadRead only fires when the message was
   genuinely on screen, so a receipt means what it says. */
const RECEIPTS_KEY = "yc_read_receipts";
function receiptsOn() {
  try { return localStorage.getItem(RECEIPTS_KEY) !== "0"; } catch (e) { return true; }
}

function publishRead(otherUid, ts) {
  if (!db || !state.name || !otherUid || !ts) return;
  if (!receiptsOn()) return;
  const { ref, set } = dbfns;
  set(ref(db, `${readsPath(threadId(state.uid, otherUid))}/${state.uid}`), ts)
    .catch((err) => console.error("[chat] read receipt failed", err));
}

function listenThreadReads(otherUid) {
  const { ref, onValue } = dbfns;
  if (state.unsubReads) { try { state.unsubReads(); } catch (e) {} state.unsubReads = null; }
  state.threadReads = {};
  state.unsubReads = onValue(ref(db, readsPath(threadId(state.uid, otherUid))), (snap) => {
    if (!state.openThread || state.openThread.uid !== otherUid) return;
    state.threadReads = snap.val() || {};
    if (lastThreadMsgs) renderMessages($("ycThreadScroll"), lastThreadMsgs, "No messages yet — say hi.");
  });
}

/* What to show under your newest message in a DM. */
function receiptFor(m) {
  if (!receiptsOn()) return null;                 // turning them off hides theirs too
  const other = state.openThread && state.openThread.uid;
  if (!other) return null;
  if (isGroupId(other)) {
    const seen = Object.entries(state.threadReads || {})
      .filter(([u, ts]) => u !== state.uid && Number(ts) >= (m.ts || 0)).length;
    return seen ? "Seen by " + seen : "Sent";
  }
  const theirs = Number((state.threadReads || {})[other] || 0);
  if (theirs && theirs >= (m.ts || 0)) return "Seen " + shortTime(theirs);
  return "Sent";
}

function toggleReceipts() {
  const on = !receiptsOn();
  try { localStorage.setItem(RECEIPTS_KEY, on ? "1" : "0"); } catch (e) {}
  paintReceiptSwitch();
  if (on) {
    // catch the other side up on everything already read
    Object.keys(allThreads()).forEach((uid) => {
      const seen = readStamp(readKey(uid));
      if (seen) publishRead(uid, seen);
    });
  } else {
    const { ref, remove } = dbfns;
    Object.keys(allThreads()).forEach((uid) => {
      remove(ref(db, `${readsPath(threadId(state.uid, uid))}/${state.uid}`)).catch(() => {});
    });
  }
  if (state.view === "thread" && lastThreadMsgs) {
    renderMessages($("ycThreadScroll"), lastThreadMsgs, "No messages yet — say hi.");
  }
  say(on ? "Read receipts on." : "Read receipts off — you won't see theirs either.");
}
function paintReceiptSwitch() {
  const sw = $("ycReceiptSwitch");
  if (sw) sw.classList.toggle("on", receiptsOn());
}

function markRoomRead() {
  if (!lastRoomMsgs || !lastRoomMsgs.length) return;
  bumpRead(ROOM_READ_KEY, lastRoomMsgs[lastRoomMsgs.length - 1].ts || 0);
  recountUnread();
}
function markNewsRead() {
  if (!lastNewsMsgs || !lastNewsMsgs.length) return;
  bumpRead(NEWS_READ_KEY, lastNewsMsgs[lastNewsMsgs.length - 1].ts || 0);
  recountUnread();
}
function markThreadRead(uid, ts) {
  if (!uid) return;
  const t = allThreads()[uid];
  // Fall back to the newest message actually loaded, not just the dmIndex
  // preview — the index can lag, which would hold the receipt back.
  const onScreen = (state.openThread && state.openThread.uid === uid && lastThreadMsgs && lastThreadMsgs.length)
    ? (lastThreadMsgs[lastThreadMsgs.length - 1].ts || 0)
    : 0;
  const stamp = ts != null ? ts : Math.max(onScreen, (t && t.lastTs) || 0);
  bumpRead(readKey(uid), stamp);
  publishRead(uid, readStamp(readKey(uid)));
  recountUnread();
}
/* Called whenever visibility changes — catches "panel was open on a thread but
   the tab was in the background". */
function markVisibleRead() {
  renderVisibleChat();
  if (canSee("room")) markRoomRead();
  else if (canSee("announce")) markNewsRead();
  else if (canSee("thread") && state.openThread) markThreadRead(state.openThread.uid);
  else recountUnread();
}

function recountUnread() {
  let dms = 0;
  Object.entries(allThreads()).forEach(([other, t]) => {
    const read = readStamp(readKey(other));
    if (t.lastFrom !== state.uid && (t.lastTs || 0) > read) dms++;
  });

  let room = 0;
  if (lastRoomMsgs && lastRoomMsgs.length) {
    const read = readStamp(ROOM_READ_KEY);
    // the room is busy by design — only an actual @mention is worth a badge
    room = lastRoomMsgs.filter((m) =>
      !m.system && m.uid !== state.uid && (m.ts || 0) > read && mentionsMe(m)
    ).length;
  }

  let news = 0;
  if (lastNewsMsgs && lastNewsMsgs.length) {
    const read = readStamp(NEWS_READ_KEY);
    const since = Date.now() - NEWS_UNREAD_WINDOW;
    news = lastNewsMsgs.filter((m) => (m.ts || 0) > read && (m.ts || 0) > since).length;
  }

  state.unreadDms = dms;
  state.unreadRoom = room;
  state.unreadNews = news;
  state.unread = dms + room + news;

  const b = $("ycDmBadge");    if (b) b.textContent = dms  ? String(dms)  : "";
  const r = $("ycRoomBadge");  if (r) r.textContent = room ? (room > 99 ? "99+" : String(room)) : "";
  const nw = $("ycNewsBadge"); if (nw) nw.textContent = news ? (news > 99 ? "99+" : String(news)) : "";
  const pip = $("ycNavPip");   if (pip) pip.textContent = state.unread ? String(state.unread) : "";

  const base = (function () {
    try { return localStorage.getItem("youtifiy_title") || BASE_TITLE; }
    catch (e) { return BASE_TITLE; }
  })();
  document.title = state.unread ? `(${state.unread}) ${base}` : base;
}

function refreshThreadHead() {
  if (!state.openThread) return;
  const uid = state.openThread.uid;
  const nm = nameFor(uid, state.openThread.name);
  $("ycThreadName").textContent = nm;
  if (isGroupId(uid)) { paintGroupHead(uid); return; }
  const p = state.people[uid];
  $("ycThreadSub").textContent = p ? (p.track || "online") : "offline";
  paintAvatarInto("ycThreadAv", uid, nm);

  const head = $("ycViewThread").querySelector(".yc-thread-head .yc-row-main");
  if (head) {
    head.style.cursor = "pointer";
    head.title = "See their profile";
    head.onclick = () => { state.profileFrom = "thread"; openProfile(uid); };
  }
  const avw = $("ycThreadAv").parentElement;
  if (avw) { avw.style.cursor = "pointer"; avw.onclick = () => { state.profileFrom = "thread"; openProfile(uid); }; }
}

/* ---------- local message cache ----------
   Messages are kept in IndexedDB and a tiny dmMeta node says what the newest
   message is. Opening a thread compares one small value instead of pulling the
   window again, so an unchanged conversation costs roughly 40 bytes instead of
   however many megabytes its last 30 messages weigh. */
const CACHE_DB = "YoutifyChatCache";
const CACHE_STORE = "dm";
const CACHE_MAX_AGE = 12 * 60 * 60 * 1000;   // refetch the window at least twice a day
let cacheDbPromise = null;

function cacheDb() {
  if (cacheDbPromise) return cacheDbPromise;
  cacheDbPromise = new Promise((resolve) => {
    try {
      const req = indexedDB.open(CACHE_DB, 1);
      req.onupgradeneeded = () => {
        const d = req.result;
        if (!d.objectStoreNames.contains(CACHE_STORE)) d.createObjectStore(CACHE_STORE, { keyPath: "tid" });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);     // no cache is fine, just slower
    } catch (e) { resolve(null); }
  });
  return cacheDbPromise;
}

async function cacheRead(tid) {
  const d = await cacheDb();
  if (!d) return null;
  return new Promise((resolve) => {
    try {
      const r = d.transaction([CACHE_STORE], "readonly").objectStore(CACHE_STORE).get(tid);
      r.onsuccess = () => resolve(r.result || null);
      r.onerror = () => resolve(null);
    } catch (e) { resolve(null); }
  });
}

async function cacheWrite(tid, msgs, rev) {
  const d = await cacheDb();
  if (!d || !msgs || !msgs.length) return;
  // no point caching megabytes of base64 — keep the text, drop the heavy bits
  const slim = msgs.slice(-400).map((m) => {
    const c = Object.assign({}, m);
    if (typeof c.image === "string" && c.image.length > 64 * 1024) { delete c.image; c.tooBig = true; }
    return c;
  });
  const newestKey = slim.reduce((mx, m) => (m.key > mx ? m.key : mx), slim[0].key);
  try {
    const tx = d.transaction([CACHE_STORE], "readwrite");
    tx.objectStore(CACHE_STORE).put({ tid, msgs: slim, newestKey, rev: rev || 0, savedAt: Date.now() });
  } catch (e) {}
}

/* Written by whoever changes a thread, so everyone else can tell at a glance
   whether their copy is current. Deliberately tiny. */
function bumpThreadMeta(tid, newestKey) {
  if (!db || !tid) return;
  try { dbfns.set(dbfns.ref(db, `${metaPath(tid)}`), { k: newestKey || "", r: Date.now() }).catch(() => {}); }
  catch (e) {}
}

/* ---------- DM pagination ---------- */
const THREAD_PAGE = 30;
let threadPage = null;

function mergeThreadPages() {
  /* Live data wins over the cached copy for the same message — otherwise an
     edit or reaction made on another device loses to the stale version we
     already had on disk. */
  const by = new Map();
  for (const m of threadPage.older) if (m && m.key) by.set(m.key, m);
  for (const m of threadPage.live)  if (m && m.key) by.set(m.key, m);
  return [...by.values()].sort((a, b) => (a.ts || 0) - (b.ts || 0));
}

function paintThreadTop() {
  const box = $("ycThreadScroll");
  if (!box || !threadPage || !canSee("thread")) return;
  let el = $("ycThreadTop");
  if (!el) {
    el = document.createElement("div");
    el.id = "ycThreadTop";
    el.className = "yc-thread-top";
  }
  if (box.firstElementChild !== el) box.insertBefore(el, box.firstElementChild);
  const label = threadPage.loading ? "loading older messages…"
              : threadPage.hasMore ? "" : "this is the start of your conversation";
  if (el.textContent !== label) el.textContent = label;
  if (el.classList.contains("end") !== !threadPage.hasMore) el.classList.toggle("end", !threadPage.hasMore);
}

async function loadOlderThread() {
  const tp = threadPage;
  if (!tp || tp.loading || !tp.hasMore) return;
  const all = mergeThreadPages();
  if (!all.length) { tp.hasMore = false; paintThreadTop(); return; }

  const { ref, query, orderByKey, endBefore, limitToLast, get } = dbfns;
  if (!orderByKey || !endBefore) { tp.hasMore = false; paintThreadTop(); return; }

  tp.loading = true;
  paintThreadTop();
  const box = $("ycThreadScroll");
  const oldestKey = all.reduce((min, m) => (m.key < min ? m.key : min), all[0].key);
  const beforeH = box ? box.scrollHeight : 0;
  const beforeTop = box ? box.scrollTop : 0;

  try {
    const snap = await get(query(ref(db, `${msgsPath(tp.tid)}`), orderByKey(), endBefore(oldestKey), limitToLast(THREAD_PAGE)));
    if (threadPage !== tp) return;                 // switched threads mid-fetch
    const val = (snap && snap.val()) || {};
    const page = Object.entries(val).map(([k, v]) => ({ key: k, ...v }));
    tp.older = page.concat(tp.older);
    if (page.length < THREAD_PAGE) tp.hasMore = false;
    lastThreadMsgs = mergeThreadPages();
    renderMessages(box, lastThreadMsgs, "No messages yet — say hi.");
    cacheThread(tp.tid, lastThreadMsgs);
    // keep the message you were looking at in the same place on screen
    if (box) box.scrollTop = beforeTop + (box.scrollHeight - beforeH);
  } catch (err) {
    console.error("[chat] couldn't load older messages", err);
  } finally {
    if (threadPage === tp) { tp.loading = false; paintThreadTop(); }
  }
}

function openThread(uid, name) {
  const { ref, query, limitToLast, onValue } = dbfns;
  // a reply/edit belongs to the conversation it was started in
  cancelCompose();
  closeMentionPop();
  stopTyping();                                   // retract it from the old thread
  state.openThread = { uid, name };
  listenTyping(threadId(state.uid, uid));
  refreshThreadHead();

  if (state.unsubThread) { try { state.unsubThread(); } catch (e) {} state.unsubThread = null; }

  /* Wipe the previous conversation immediately. Firebase takes a round trip to
     deliver the new one, and without this you sit looking at the last person's
     messages until it lands. */
  lastThreadMsgs = null;
  const box = $("ycThreadScroll");
  if (box) {
    box.innerHTML = "";
    box.dataset.rendered = "";     // so the new thread pins to the bottom
    box.scrollTop = 0;
    const load = document.createElement("div");
    load.className = "yc-empty";
    load.textContent = "loading…";
    box.appendChild(load);
  }

  listenThreadReads(uid);

  const tid = threadId(state.uid, uid);

  /* Only the newest page is kept live. Opening a thread used to pull the last
     200 messages, GIFs and all — on the heaviest thread that was tens of MB
     per open, and it's what ran the download bill into gigabytes. Older pages
     are fetched once, on demand, when you scroll up. */
  threadPage = { tid, uid, older: [], live: [], loading: false, hasMore: true };
  openThreadSynced(tid, uid);
  showView("thread");
}

/* Works out how much actually needs downloading, then attaches the listener. */
async function openThreadSynced(tid, uid) {
  const { ref, query, limitToLast, startAfter, orderByKey, onChildAdded, onChildChanged, onChildRemoved, get } = dbfns;
  const tp = threadPage;

  // 1. paint what we already have, before touching the network
  const cached = await cacheRead(tid);
  if (threadPage !== tp) return;
  if (cached && cached.msgs && cached.msgs.length) {
    tp.older = cached.msgs;
    lastThreadMsgs = mergeThreadPages();
    renderMessages($("ycThreadScroll"), lastThreadMsgs, "No messages yet — say hi.");
    paintThreadTop();
  }

  // 2. has anything changed since we cached it?
  let fresh = false;
  if (cached && cached.newestKey && startAfter && orderByKey) {
    try {
      const meta = await get(ref(db, `${metaPath(tid)}`));
      const v = meta && meta.val();
      const young = Date.now() - (cached.savedAt || 0) < CACHE_MAX_AGE;
      fresh = !!(v && v.r && v.r === cached.rev && young);
    } catch (e) { fresh = false; }
  }
  if (threadPage !== tp) return;
  tp.fresh = fresh;

  // 3. listen
  const q = fresh
    ? query(ref(db, `${msgsPath(tid)}`), orderByKey(), startAfter(cached.newestKey))
    : query(ref(db, `${msgsPath(tid)}`), limitToLast(THREAD_PAGE));

  const liveMap = new Map();

  const apply = () => {
    if (threadPage !== tp || !state.openThread || state.openThread.uid !== uid) return;
    const nextLive = [...liveMap.values()];

    if (threadPage.live.length && nextLive.length) {
      const floor = nextLive.reduce((m, x) => (x.key < m ? x.key : m), nextLive[0].key);
      const keep = new Set(nextLive.map((x) => x.key));
      const slid = threadPage.live.filter((x) => !keep.has(x.key) && x.key < floor);
      if (slid.length) threadPage.older = threadPage.older.concat(slid);
    }
    threadPage.live = nextLive;
    if (!threadPage.older.length && threadPage.live.length < THREAD_PAGE) threadPage.hasMore = false;
    lastThreadMsgs = mergeThreadPages();
    renderMessages($("ycThreadScroll"), lastThreadMsgs, "No messages yet — say hi.");
    paintThreadTop();
    const newest = lastThreadMsgs.length ? (lastThreadMsgs[lastThreadMsgs.length - 1].ts || 0) : 0;
    if (canSee("thread")) markThreadRead(uid, newest);
    else recountUnread();
    cacheThread(tid, lastThreadMsgs);
  };
  const kick = () => schedule("thread", apply);
  const put = (s) => { liveMap.set(s.key, { key: s.key, ...s.val() }); kick(); };

  const offs = [
    onChildAdded(q, put),
    onChildChanged(q, put),
    onChildRemoved(q, (s) => { liveMap.delete(s.key); kick(); })
  ];
  setTimeout(kick, 1200); // empty thread never fires a child event
  state.unsubThread = () => offs.forEach((f) => { try { f(); } catch (e) {} });
}

/* Saves the thread against whatever revision the server is currently on. */
const cacheTimers = {};
function cacheThread(tid, msgs) {
  clearTimeout(cacheTimers[tid]);
  cacheTimers[tid] = setTimeout(async () => {
    let rev = 0;
    try {
      const mv = await dbfns.get(dbfns.ref(db, `${metaPath(tid)}`));
      rev = (mv && mv.val() && mv.val().r) || 0;
    } catch (e) {}
    cacheWrite(tid, msgs, rev);
  }, 1500);
}

/* ---------- share cards (songs + themes) ----------
   A card is a normal text message: a tag, then JSON. That keeps it working with
   the existing database rules, DMs, groups, replies and reactions — nothing new
   has to be allowed server-side. Older versions just show the raw text. */
const CARD_PREFIX = "[[youtify:";
const CARD_MAX = 950;

function encodeCard(kind, data) { return CARD_PREFIX + kind + "]]" + JSON.stringify(data); }

function cardOf(m) {
  const t = m && typeof m.text === "string" ? m.text : "";
  if (!t.startsWith(CARD_PREFIX)) return null;
  const end = t.indexOf("]]");
  if (end < 0) return null;
  const kind = t.slice(CARD_PREFIX.length, end);
  let data;
  try { data = JSON.parse(t.slice(end + 2)); } catch (e) { return null; }
  if (!data || typeof data !== "object") return null;
  if (kind === "song") {
    const title = String(data.t || "").slice(0, 120).trim();
    if (!title) return null;
    const id = /^[\w-]{11}$/.test(String(data.id || "")) ? String(data.id) : null;
    return { kind, title, artist: String(data.a || "").slice(0, 80), id };
  }
  if (kind === "theme") {
    const P = window.YoutifyPlayer;
    const theme = P && P.sanitizeTheme ? P.sanitizeTheme(data) : null;
    return theme ? { kind, theme } : null;
  }
  return null;
}

/* what to show where there's no room for a card (notifications, DM list, reply quotes) */
function previewText(text) {
  const c = cardOf({ text });
  if (!c) return text;
  return c.kind === "song" ? "🎵 " + c.title : "🎨 " + c.theme.name;
}

function mk(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function renderCard(bub, card) {
  const P = window.YoutifyPlayer || {};
  const wrap = mk("div", "yc-card yc-card-" + card.kind);
  const body = mk("div", "yc-card-body");
  const btn = mk("button", "yc-card-btn");
  btn.type = "button";

  if (card.kind === "song") {
    const art = mk("div", "yc-card-art");
    if (card.id) {
      const img = document.createElement("img");
      img.src = "https://i.ytimg.com/vi/" + card.id + "/hqdefault.jpg";
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => { img.remove(); art.textContent = "🎵"; };
      art.appendChild(img);
    } else art.textContent = "🎵";
    const note = mk("div", "yc-card-note");
    body.append(mk("div", "yc-card-kind", "Song"), mk("div", "yc-card-title", card.title),
                mk("div", "yc-card-sub", card.artist || "Unknown artist"), btn, note);
    wrap.append(art, body);

    let timer = null;
    const stopPoll = () => { if (timer) { clearInterval(timer); timer = null; } };
    const poll = () => {
      if (timer) return;
      const started = Date.now();
      timer = setInterval(() => {
        if (!btn.isConnected || Date.now() - started > 5 * 60 * 1000) { stopPoll(); return; }
        paint();
      }, 1500);
    };
    const paint = () => {
      const st = P.trackStatus ? P.trackStatus(card) : "missing";
      note.textContent = "";
      btn.style.display = "";
      btn.disabled = false;
      if (st === "have") {
        stopPoll();
        btn.textContent = "▶ Play";
        btn.onclick = (e) => {
          e.stopPropagation();
          if (!(P.playShared && P.playShared(card))) say("Couldn't find that song in your library.");
        };
      } else if (st === "downloading") {
        btn.textContent = "Downloading…";
        btn.disabled = true;
        poll();
      } else if (card.id) {
        stopPoll();
        btn.textContent = "⬇ Download";
        btn.onclick = (e) => {
          e.stopPropagation();
          const ok = P.fetchById ? P.fetchById(card.id, card.title, card.artist) : false;
          if (!ok) { say("Couldn't start the download — check your API key in settings."); return; }
          paint();
        };
      } else {
        stopPoll();
        btn.style.display = "none";
        note.textContent = "Local file — it only exists on their device";
      }
    };
    paint();
  } else {
    const c = card.theme.theme;
    const prev = mk("div", "yc-theme-prev");
    prev.style.background = c[0];
    [["s1", 4], ["s2", 2], ["s3", 6], ["s4", 7]].forEach(([cls, i]) => {
      const s = document.createElement("i");
      s.className = cls;
      s.style.background = c[i];
      prev.appendChild(s);
    });
    btn.textContent = "Add & apply";
    btn.onclick = (e) => {
      e.stopPropagation();
      if (P.installTheme && P.installTheme(card.theme)) { btn.textContent = "Added ✓"; btn.disabled = true; }
    };
    body.append(mk("div", "yc-card-kind", "Theme"), mk("div", "yc-card-title", card.theme.name),
                mk("div", "yc-card-sub", "Shared theme"), btn);
    wrap.append(prev, body);
  }
  bub.appendChild(wrap);
}

/* ---------- share menu (the music-note button in the composer) ---------- */
function closeShare() { const p = $("ycSharePop"); if (p) p.classList.remove("open"); }

function shareCard(kind, data) {
  if (!data) return;
  const text = encodeCard(kind, data);
  if (text.length > CARD_MAX) { say("That one's too big to share."); return; }
  send(text);
}

function paintSharePop(pop) {
  const P = window.YoutifyPlayer || {};
  pop.textContent = "";

  const track = P.shareableTrack ? P.shareableTrack() : null;
  const songBtn = mk("button", "yc-share-item");
  songBtn.type = "button";
  const meta = mk("span", "meta");
  meta.append(mk("div", "t", track ? "Share what's playing" : "Nothing playing"),
              mk("div", "s", track ? track.title + (track.artist ? " — " + track.artist : "") : "Play a song first"));
  songBtn.append(mk("span", "ico", "🎵"), meta);
  songBtn.disabled = !track;
  songBtn.onclick = (e) => {
    e.stopPropagation();
    closeShare();
    if (!track) return;
    const data = { t: String(track.title).slice(0, 100), a: String(track.artist || "").slice(0, 70) };
    if (track.id) data.id = track.id;
    shareCard("song", data);
  };
  pop.appendChild(songBtn);

  pop.appendChild(mk("div", "yc-share-label", "Share a theme"));
  const themes = (P.listCustomThemes ? P.listCustomThemes() : [])
    .map((t) => (P.sanitizeTheme ? P.sanitizeTheme(t) : null))
    .filter(Boolean);
  if (!themes.length) {
    pop.appendChild(mk("div", "yc-share-empty", "No custom themes yet — make one in Settings"));
  }
  themes.forEach((t) => {
    const row = mk("button", "yc-share-item");
    row.type = "button";
    const dot = mk("span", "yc-share-dot");
    dot.style.background = "linear-gradient(135deg," + t.theme[0] + " 50%," + t.theme[6] + " 50%)";
    const m2 = mk("span", "meta");
    m2.append(mk("div", "t", t.name));
    row.append(dot, m2);
    row.onclick = (e) => { e.stopPropagation(); closeShare(); shareCard("theme", t); };
    pop.appendChild(row);
  });
}

/* Adds the share button + menu if the page doesn't have them yet, so an older
   app.html (or a cached one) still gets the feature from this file alone. */
function ensureShareUi() {
  if (!$("ycShareBtn")) {
    const anchor = $("ycPictureBtn") || $("ycInput");
    if (anchor && anchor.parentNode) {
      const b = document.createElement("button");
      b.className = "yc-attach";
      b.id = "ycShareBtn";
      b.title = "Share a song or theme";
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>';
      b.onclick = (e) => toggleShare(e);
      if (anchor.id === "ycPictureBtn") anchor.after(b);
      else anchor.parentNode.insertBefore(b, anchor);
    }
  }
  if (!$("ycSharePop")) {
    const pop = mk("div", "yc-share-pop");
    pop.id = "ycSharePop";
    const emoji = $("ycEmojiPop"), comp = $("ycComposer");
    if (emoji && emoji.parentNode) emoji.after(pop);
    else if (comp && comp.parentNode) comp.before(pop);
  }
}

function toggleShare() {
  const pop = $("ycSharePop");
  if (!pop) return;
  if (pop.classList.contains("open")) { closeShare(); return; }
  closeEmoji();
  paintSharePop(pop);
  pop.classList.add("open");
}

(function injectCardStyles() {
  if (document.getElementById("ycCardStyles")) return;
  const s = document.createElement("style");
  s.id = "ycCardStyles";
  s.textContent = `
.yc-msg-bubble.yc-sharecard, .yc-msg.mine .yc-msg-bubble.yc-sharecard {
  padding: 8px; width: min(290px, 100%); box-sizing: border-box;
  background: var(--bg-card, rgba(255,255,255,0.06)); color: var(--text-primary);
  border: 1px solid var(--border); font-weight: 400; white-space: normal;
  box-shadow: 0 2px 10px rgba(0,0,0,0.20);
}
.yc-card { display: flex; gap: 10px; align-items: center; }
.yc-card-art, .yc-theme-prev {
  width: 54px; height: 54px; border-radius: 10px; flex-shrink: 0; position: relative; overflow: hidden;
  background: rgba(255,255,255,0.07); display: grid; place-items: center; font-size: 22px;
  border: 1px solid rgba(255,255,255,0.12); box-sizing: border-box;
}
.yc-card-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
.yc-theme-prev { display: block; }
.yc-theme-prev i { position: absolute; display: block; border-radius: 999px; }
.yc-theme-prev .s1 { top: 8px; left: 8px; width: 26px; height: 6px; }
.yc-theme-prev .s2 { top: 19px; left: 8px; width: 36px; height: 9px; border-radius: 4px; }
.yc-theme-prev .s3 { bottom: 7px; left: 8px; width: 15px; height: 15px; }
.yc-theme-prev .s4 { bottom: 7px; left: 27px; width: 15px; height: 15px; }
.yc-card-body { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 1px; }
.yc-card-kind { font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--accent); font-weight: 700; }
.yc-card-title { font-size: 14px; font-weight: 600; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.yc-card-sub { font-size: 12px; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.yc-card-btn {
  margin-top: 6px; align-self: flex-start; border: none; border-radius: 999px; padding: 5px 13px;
  font: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer;
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-grad-2, var(--accent-secondary)) 100%);
  color: var(--accent-ink, #0a0a0f); transition: transform .15s ease, opacity .2s ease;
}
.yc-card-btn:hover:not(:disabled) { transform: translateY(-1px); }
.yc-card-btn:disabled { opacity: .55; cursor: default; }
.yc-card-note { margin-top: 5px; font-size: 11.5px; color: var(--text-muted); }
.yc-share-pop {
  display: none; position: absolute; z-index: 40; left: 12px; right: 12px; bottom: 76px;
  background: var(--bg-secondary); border: 1px solid var(--border-hover, var(--border));
  border-radius: 16px; box-shadow: 0 16px 40px rgba(0,0,0,0.55); padding: 6px;
  max-height: 300px; overflow-y: auto;
}
.yc-share-pop.open { display: block; }
.yc-share-item {
  display: flex; align-items: center; gap: 10px; width: 100%; background: transparent; border: none;
  color: var(--text-primary); font: inherit; font-size: 13.5px; text-align: left;
  padding: 8px 10px; border-radius: 10px; cursor: pointer;
}
.yc-share-item:hover:not(:disabled) { background: rgba(255,255,255,0.07); }
.yc-share-item:disabled { opacity: .5; cursor: default; }
.yc-share-item .ico, .yc-share-dot {
  width: 30px; height: 30px; border-radius: 8px; flex-shrink: 0; display: grid; place-items: center;
  background: rgba(255,255,255,0.07); font-size: 15px; border: 1px solid rgba(255,255,255,0.12); box-sizing: border-box;
}
.yc-share-item .meta { min-width: 0; flex: 1; }
.yc-share-item .t { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.yc-share-item .s { font-size: 12px; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.yc-share-label { padding: 8px 10px 4px; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--text-muted); font-weight: 700; }
.yc-share-empty { padding: 6px 10px 8px; font-size: 12.5px; color: var(--text-muted); }
`;
  document.head.appendChild(s);
})();

/* ---------- message helpers ---------- */
const LEGACY_IMG_TAG = "[ThisIsAnImage]";

/* handles both the new {kind:"image"} payloads and the old inline-tag ones */
function imageSrcOf(m) {
  if (m.image) return m.image;
  if (m.kind === "image" && m.src) return m.src;
  const t = typeof m.text === "string" ? m.text : "";
  if (t.includes(LEGACY_IMG_TAG)) {
    const src = t.split(LEGACY_IMG_TAG).join("").trim();
    return src.startsWith("data:") || /^https?:/i.test(src) ? src : null;
  }
  return null;
}

/* ---------- @mentions ---------- */
/* Two counters on purpose. candVersion invalidates the mention lookup tables and
   is bumped by presence too. peopleVersion feeds message signatures and is only
   bumped by profile/thread changes — otherwise a presence heartbeat every 15s
   would invalidate every rendered row. */
let candVersion = 0;
let peopleVersion = 0;
function bumpCandidates() { candVersion++; }
function bumpPeople() { candVersion++; peopleVersion++; }

function escapeRe(x) { return String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

/* Everyone we could plausibly mention, longest name first so "@Sam Smith"
   wins over "@Sam". */
let candCache = null, candCacheVer = -1;
function mentionCandidates() {
  if (candCache && candCacheVer === candVersion) return candCache;
  const out = [];
  const seen = new Set();
  const add = (uid, name) => {
    if (!uid || !name || seen.has(uid)) return;
    seen.add(uid);
    out.push({ uid, name: String(name) });
  };
  add(state.uid, state.name);
  Object.values(state.people   || {}).forEach((p) => p && add(p.uid, p.name));
  Object.values(state.profiles || {}).forEach((p) => p && add(p.uid, p.name));
  Object.entries(state.threads || {}).forEach(([uid, t]) => t && add(uid, t.name));
  out.sort((a, b) => b.name.length - a.name.length);
  candCache = out; candCacheVer = candVersion;
  return out;
}

/* Built once per change instead of once per message per render. */
let mentionRe = null, mentionReVer = -1;
function mentionRegex() {
  if (mentionRe && mentionReVer === candVersion) return mentionRe;
  const names = mentionCandidates().map((c) => escapeRe(c.name));
  mentionRe = new RegExp("@(" + [...names, "everyone", "here"].join("|") + ")(?![\\w])", "gi");
  mentionReVer = candVersion;
  return mentionRe;
}

let myMentionRe = null, myMentionReVer = -1, myMentionReName = null;
function myMentionRegex() {
  if (myMentionRe && myMentionReVer === candVersion && myMentionReName === state.name) return myMentionRe;
  myMentionRe = state.name
    ? new RegExp("(^|[^\\w@])@" + escapeRe(state.name) + "(?![\\w])", "i")
    : null;
  myMentionReVer = candVersion; myMentionReName = state.name;
  return myMentionRe;
}

/* Works out which uids a message actually mentions. Done at send time so the
   list is stored on the message and stays right even if someone renames. */
function findMentions(text) {
  const str = String(text || "");
  const hits = [];
  mentionCandidates().forEach((c) => {
    const re = new RegExp("(^|[^\\w@])@" + escapeRe(c.name) + "(?![\\w])", "i");
    if (re.test(str)) hits.push(c.uid);
  });
  if (/(^|[^\w@])@(everyone|here)(?![\w])/i.test(str)) hits.push("@everyone");
  return [...new Set(hits)];
}

function mentionsMe(m) {
  if (!m) return false;
  if (Array.isArray(m.mentions)) return m.mentions.includes(state.uid) || m.mentions.includes("@everyone");
  // older messages predate the mentions field, so fall back to reading the text
  const str = String(m.text || "");
  if (!str.includes("@")) return false;
  if (/(^|[^\w@])@(everyone|here)(?![\w])/i.test(str)) return true;
  const re = myMentionRegex();
  return re ? re.test(str) : false;
}

/* Splits text into mention spans and plain text. */
function paintMentions(host, text) {
  const str = String(text || "");
  const re = mentionRegex();
  re.lastIndex = 0;
  let last = 0, match;
  while ((match = re.exec(str)) !== null) {
    if (match.index > last) appendWithEmoji(host, str.slice(last, match.index));
    const span = document.createElement("span");
    const isEveryone = /^(everyone|here)$/i.test(match[1]);
    const me = state.name && (match[1].toLowerCase() === String(state.name).toLowerCase());
    span.className = "yc-mention" + ((me || isEveryone) ? " me" : "");
    span.textContent = match[0];
    host.appendChild(span);
    last = match.index + match[0].length;
  }
  if (last < str.length) appendWithEmoji(host, str.slice(last));
  return host;
}

/* ---------- universal emoji ----------
   Messages still store the plain unicode character — only the rendering swaps in
   a Twemoji SVG by URL, so nothing image-shaped ever goes into the database and
   old messages render the new way for free. Falls back to the system emoji if
   the CDN is unreachable. */
/* Pinned to 16.0.1 — 15.1.0 predates Unicode 16, so newer emoji like the
   bags-under-eyes face (1fae9) 404 there and fall through to a tofu box on
   systems without the font. Pinned rather than @latest so a CDN-side
   change can't silently alter how every message renders. */
const TWEMOJI_BASE = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@16.0.1/assets/svg/";
/* Order matters: keycaps and flags first, or the leading digit / first
   regional indicator gets eaten by a later branch. The modifier set must be a
   character class — as a plain group, "\u{1F3FB}-\u{1F3FF}" matches those
   three characters literally instead of the skin-tone range. */
const EMOJI_RUN_RE = new RegExp(
  "[0-9#*]\\uFE0F?\\u20E3" +
  "|\\p{RI}\\p{RI}" +
  "|\\p{Extended_Pictographic}[\\uFE0F\\u{1F3FB}-\\u{1F3FF}]*" +
  "(?:\\u200D\\p{Extended_Pictographic}[\\uFE0F\\u{1F3FB}-\\u{1F3FF}]*)*",
  "gu");

/* Sets an element's contents to an emoji, rendered the same way messages are.
   Cheap to call repeatedly — it no-ops when the emoji hasn't changed, which
   matters for the picker's recycled cells. */
function setEmoji(el, ch) {
  if (!el) return;
  if (el.dataset.ch === ch) return;
  el.dataset.ch = ch;
  el.textContent = "";
  appendWithEmoji(el, ch);
}

/* Twemoji's filenames aren't consistent about the variation selector: ZWJ
   sequences keep it, single characters and keycaps drop it. Rather than guess,
   hand back every plausible name and let the <img> try them in turn. */
function twemojiCandidates(ch) {
  const cps = [...ch].map((c) => c.codePointAt(0).toString(16));
  const withSel = cps.join("-");
  const noSel = cps.filter((c) => c !== "fe0f").join("-");
  const out = [];
  if (withSel) out.push(withSel);
  if (noSel && noSel !== withSel) out.push(noSel);
  return out;
}

/* Appends `text` to host, turning emoji into <img>. Everything else stays a
   plain text node, so nothing can be injected. */
function appendWithEmoji(host, text) {
  const str = String(text || "");
  if (!str) return;
  let last = 0, m;
  EMOJI_RUN_RE.lastIndex = 0;
  while ((m = EMOJI_RUN_RE.exec(str)) !== null) {
    if (m.index > last) host.appendChild(document.createTextNode(str.slice(last, m.index)));
    const ch = m[0];
    const names = twemojiCandidates(ch);
    if (names.length) {
      const img = document.createElement("img");
      img.className = "yc-twemoji";
      img.alt = ch;
      img.draggable = false;
      img.loading = "lazy";
      let at = 0;
      img.onerror = () => {
        at++;
        if (at < names.length) { img.src = TWEMOJI_BASE + names[at] + ".svg"; return; }
        /* No image exists — currently only Unicode 17 emoji, which Twemoji
           hasn't shipped yet. Fall back to the glyph, but label it so someone
           whose font also lacks it gets a name on hover instead of a blank box. */
        const span = document.createElement("span");
        span.className = "yc-emoji-fallback";
        span.textContent = ch;
        const nm = emojiName(ch);
        if (nm) span.title = nm;
        if (img.parentNode) img.parentNode.replaceChild(span, img);
      };
      img.src = TWEMOJI_BASE + names[0] + ".svg";
      host.appendChild(img);
    } else {
      host.appendChild(document.createTextNode(ch));
    }
    last = m.index + ch.length;
  }
  if (last < str.length) host.appendChild(document.createTextNode(str.slice(last)));
}

/* ---------- links in message text ---------- */
const URL_RE = /(https?:\/\/[^\s<>"']+)/gi;

/* Trailing punctuation usually belongs to the sentence, not the URL. */
function trimUrl(u) {
  let out = u;
  while (/[.,!?;:'"]$/.test(out)) out = out.slice(0, -1);
  // only drop a closing bracket if it was never opened
  while (/[)\]}]$/.test(out)) {
    const close = out[out.length - 1];
    const open = close === ")" ? "(" : close === "]" ? "[" : "{";
    if (out.split(open).length >= out.split(close).length) break;
    out = out.slice(0, -1);
  }
  return out;
}

function looksLikeImageUrl(u) {
  return /\.(gif|png|jpe?g|webp|bmp|avif)(\?|#|$)/i.test(u);
}
function looksLikeGifUrl(u) {
  return /\.gif(\?|#|$)/i.test(u) || /(^|\/\/|\.)(tenor\.com|giphy\.com)\//i.test(u);
}
/* Some hosts hand out a page URL rather than the image itself. */
function normalizeMediaUrl(u) {
  const giphy = u.match(/^https?:\/\/(?:www\.)?giphy\.com\/gifs\/(?:[\w-]*-)?([A-Za-z0-9]+)/i);
  if (giphy) return `https://media.giphy.com/media/${giphy[1]}/giphy.gif`;
  const tenor = u.match(/^https?:\/\/(?:www\.)?tenor\.com\/view\/[\w-]*-(\d+)$/i);
  if (tenor) return u + ".gif";       // tenor serves the media from the same path
  return u;
}
/* Worth *trying* to embed: a direct image, or a known gif host page. */
function embeddableUrl(text) {
  const found = String(text || "").match(URL_RE);
  if (!found) return null;
  for (const raw of found) {
    const u = trimUrl(raw);
    if (looksLikeImageUrl(u) || /(^|\/\/|\.)(tenor\.com\/view|giphy\.com\/gifs)/i.test(u)) {
      return { raw: u, src: normalizeMediaUrl(u), gif: looksLikeGifUrl(u) };
    }
  }
  return null;
}

/* Builds text with clickable links. Everything goes in via textContent, so a
   message can never inject markup. */
function linkify(host, text) {
  const str = String(text || "");
  let last = 0;
  str.replace(URL_RE, (match, _g, offset) => {
    if (offset > last) paintMentions(host, str.slice(last, offset));
    const url = trimUrl(match);
    const a = document.createElement("a");
    a.href = url;
    a.textContent = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer nofollow";
    a.onclick = (e) => e.stopPropagation();
    host.appendChild(a);
    if (url.length < match.length) host.appendChild(document.createTextNode(match.slice(url.length)));
    last = offset + match.length;
    return match;
  });
  if (last < str.length) paintMentions(host, str.slice(last));
  return host;
}

/* ---------- discord-style formatting ----------
   **bold** *italic* _italic_ __underline__ ~~strike~~ ||spoiler|| `code`
   ```code block```  -# subtext  # / ## / ### headers  > quote  >>> quote
   - lists. Same rule as linkify: everything is built from DOM nodes and
   textContent, so a message can never inject markup. */
const spokenSpoilers = new Set();   // revealed spoilers, so a re-render doesn't re-hide them

function fmtIsWs(c) { return c === undefined || /\s/.test(c); }
function fmtIsWord(c) { return c !== undefined && /\w/.test(c); }

/* A `code span` starting at i. Closing run has to be the same length. */
function fmtCodeSpan(str, i) {
  let n = 0; while (str[i + n] === "`") n++;
  let j = i + n, k;
  while ((k = str.indexOf("`", j)) !== -1) {
    let m = 0; while (str[k + m] === "`") m++;
    if (m === n) return { inner: str.slice(i + n, k), end: k + m };
    j = k + m;
  }
  return null;
}

/* length of an @mention at i, so names with _ or * in them don't get formatted */
function fmtMentionLen(str, i) {
  const rest = str.slice(i + 1).toLowerCase();
  const names = mentionCandidates().map((c) => c.name).concat(["everyone", "here"]);
  for (const n of names) {
    const low = n.toLowerCase();
    if (rest.startsWith(low) && !fmtIsWord(str[i + 1 + n.length])) return n.length + 1;
  }
  return 0;
}

/* Finds the closing delimiter for an opener whose content starts at `from`. */
function fmtFindClose(str, from, d) {
  const ch = d[0], len = d.length;
  for (let j = from; j < str.length; j++) {
    const c = str[j];
    if (c === "\\") { j++; continue; }
    if (c === "`") {
      const cs = fmtCodeSpan(str, j);
      if (cs) j = cs.end - 1; else while (str[j + 1] === "`") j++;
      continue;
    }
    if (c !== ch || !str.startsWith(d, j) || j === from) continue;
    if (d === "||") return j;
    if (fmtIsWs(str[j - 1])) continue;                      // no space before the closer
    if (ch === "*" && len === 1 && (str[j - 1] === "*" || str[j + 1] === "*")) continue;
    if (ch === "_") {
      if (len === 1 && (str[j - 1] === "_" || str[j + 1] === "_")) continue;
      if (fmtIsWord(str[j + len])) continue;                // snake_case stays snake_case
    }
    return j;
  }
  return -1;
}

/* text -> tree: {t:"text",v} | {t:"code",v} | {t:"b|i|u|s|spoiler", c:[...]} */
function fmtParse(str, pv) {
  const out = [];
  let buf = "";
  const flush = () => { if (buf) { out.push({ t: "text", v: buf }); buf = ""; } };
  const URL_AT = /https?:\/\/[^\s<>"']+/iy;
  let i = 0;
  while (i < str.length) {
    const c = str[i];

    // \* \_ \| etc. print the character as-is
    if (c === "\\" && i + 1 < str.length && "\\*_~|`>#-".includes(str[i + 1])) { buf += str[i + 1]; i += 2; continue; }

    // urls are left alone (underscores and stars inside them are theirs)
    if ((c === "h" || c === "H") && /^https?:\/\//i.test(str.slice(i, i + 8))) {
      URL_AT.lastIndex = i;
      const m = URL_AT.exec(str);
      if (m) {
        let url = m[0];
        const cut = url.search(/\|\||\*\*|~~|`/);           // closers right after a link aren't part of it
        if (cut > 0) url = url.slice(0, cut);
        buf += url; flush(); i += url.length; continue;
      }
    }

    if (c === "@") {
      const n = fmtMentionLen(str, i);
      if (n) { buf += str.substr(i, n); i += n; continue; }
    }

    if (c === "`") {
      const cs = fmtCodeSpan(str, i);
      if (cs) { flush(); out.push({ t: "code", v: cs.inner }); i = cs.end; continue; }
      let n = 0; while (str[i + n] === "`") n++;
      buf += str.slice(i, i + n); i += n; continue;
    }

    if (c === "|" && str[i + 1] === "|") {
      const j = fmtFindClose(str, i + 2, "||");
      if (j > i + 2) { flush(); out.push({ t: "spoiler", c: fmtParse(str.slice(i + 2, j), pv) }); i = j + 2; continue; }
      // previews are cut short, so an unclosed || would leak the secret: hide the rest
      if (pv && j < 0 && str.slice(i + 2).trim()) { flush(); out.push({ t: "spoiler", c: fmtParse(str.slice(i + 2), pv) }); i = str.length; continue; }
      buf += "||"; i += 2; continue;
    }

    if (c === "~" && str[i + 1] === "~") {
      const j = fmtFindClose(str, i + 2, "~~");
      if (j > i + 2 && !fmtIsWs(str[i + 2])) { flush(); out.push({ t: "s", c: fmtParse(str.slice(i + 2, j), pv) }); i = j + 2; continue; }
      buf += "~~"; i += 2; continue;
    }

    if (c === "*" || c === "_") {
      let run = 0; while (str[i + run] === c) run++;
      const okOpen = c === "*" || (!fmtIsWord(str[i - 1]) && str[i - 1] !== "_");
      let hit = false;
      if (okOpen) {
        for (const L of [3, 2, 1]) {
          if (L > run) continue;
          const d = c.repeat(L), from = i + L;
          if (fmtIsWs(str[from])) continue;                  // "2 * 3 * 4" isn't italic
          const j = fmtFindClose(str, from, d);
          if (j < 0) continue;
          let node = { t: "", c: fmtParse(str.slice(from, j), pv) };
          if (L === 1) node.t = "i";
          else if (L === 2) node.t = c === "*" ? "b" : "u";
          else node = { t: c === "*" ? "b" : "u", c: [{ t: "i", c: node.c }] };
          flush(); out.push(node); i = j + L; hit = true; break;
        }
      }
      if (!hit) { buf += str.slice(i, i + run); i += run; }
      continue;
    }

    buf += c; i++;
  }
  flush();
  return out;
}

function fmtRender(host, nodes, st) {
  nodes.forEach((n) => {
    if (n.t === "text") { if (st.pv) appendWithEmoji(host, n.v); else linkify(host, n.v); return; }
    if (n.t === "code") {
      const el = document.createElement("code");
      el.className = "yc-icode"; el.textContent = n.v;
      host.appendChild(el); return;
    }
    const el = document.createElement({ b: "strong", i: "em", s: "s" }[n.t] || "span");
    if (n.t === "u") el.className = "yc-u";
    if (n.t === "spoiler" && st.pv) el.className = "yc-spoiler pv";
    else if (n.t === "spoiler") {
      const id = st.seed + ":" + (st.n++);
      el.className = "yc-spoiler" + (spokenSpoilers.has(id) ? " on" : "");
      el.onclick = (e) => {
        e.stopPropagation();
        if (el.classList.contains("on")) return;
        el.classList.add("on"); spokenSpoilers.add(id);
      };
    }
    fmtRender(el, n.c, st);
    host.appendChild(el);
  });
}

/* line-level stuff: subtext, headers, quotes, lists */
function fmtBlocks(host, text, st) {
  const lines = String(text).split("\n");
  let needNL = false;   // an inline line was just written, so the next one needs a break first
  const inline = (s) => {
    if (needNL) host.appendChild(document.createTextNode("\n"));
    fmtRender(host, fmtParse(s), st);
    needNL = true;
  };
  const block = (cls) => {
    const el = document.createElement("div");
    el.className = cls; host.appendChild(el); needNL = false;
    return el;
  };
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    let m;
    if ((m = /^-# (.+)$/.exec(ln))) { fmtRender(block("yc-sub"), fmtParse(m[1]), st); continue; }
    if ((m = /^(#{1,3}) (.+)$/.exec(ln))) { fmtRender(block("yc-h yc-h" + m[1].length), fmtParse(m[2]), st); continue; }
    if (/^>>> ?/.test(ln)) {
      const rest = [ln.replace(/^>>> ?/, "")].concat(lines.slice(i + 1)).join("\n");
      fmtBlocks(block("yc-bq"), rest, st);
      break;
    }
    if (/^> /.test(ln)) {
      const q = [];
      let j = i;
      while (j < lines.length && /^> /.test(lines[j])) { q.push(lines[j].slice(2)); j++; }
      fmtBlocks(block("yc-bq"), q.join("\n"), st);
      i = j - 1; continue;
    }
    if ((m = /^(\s*)([-*]|\d{1,3}\.) (.+)$/.exec(ln))) {
      const el = block("yc-li lv" + Math.min(2, Math.floor(m[1].length / 2)));
      const mark = document.createElement("span");
      mark.className = "yc-li-m"; mark.textContent = /\d/.test(m[2]) ? m[2] : "•";
      const body = document.createElement("span");
      body.className = "yc-li-t";
      fmtRender(body, fmtParse(m[3]), st);
      el.appendChild(mark); el.appendChild(body);
      continue;
    }
    inline(ln);
  }
}

/* One-line version for places with no room for blocks (reply quotes, the DM
   list, the reply chip): inline formatting still shows, block markers are
   dropped, spoilers stay hidden and can't be clicked, nothing is a link. */
function fmtFlatten(text) {
  return String(text || "")
    .replace(/```(?:[\w+#.-]*\n)?([\s\S]+?)```/g, (_, c) => "`" + c.replace(/`/g, "'").trim() + "`")
    .split("\n")
    .map((l) => l.replace(/^(-# |#{1,3} |>>> ?|> |\s*[-*] |\s*\d{1,3}\. )/, ""))
    .join(" ").replace(/\s+/g, " ").trim();
}
function richPreview(host, text) {
  host.textContent = "";
  fmtRender(host, fmtParse(fmtFlatten(text), true), { seed: "pv", n: 0, pv: true });
  return host;
}

/* plain string for notifications: markers gone, spoilers blanked */
function plainFmt(text) {
  const walk = (nodes) => nodes.map((n) =>
    n.t === "text" || n.t === "code" ? n.v : n.t === "spoiler" ? "▮▮▮" : walk(n.c)).join("");
  return walk(fmtParse(fmtFlatten(text), true));
}

/* drop-in replacement for linkify() on message text */
function richText(host, text, seed) {
  const src = String(text || "");
  if (!/[*_~|`>#\\-]|\d\./.test(src)) return linkify(host, src);   // nothing to format
  const st = { seed: seed || ("t" + src.length), n: 0 };
  const fenceRe = /```(?:[\w+#.-]*\n)?([\s\S]+?)```/g;
  let last = 0, m;
  while ((m = fenceRe.exec(src)) !== null) {
    const before = src.slice(last, m.index).replace(/\n$/, "");
    if (before) fmtBlocks(host, before, st);
    const pre = document.createElement("pre");
    pre.className = "yc-code";
    const code = document.createElement("code");
    code.textContent = m[1].replace(/^\n|\n$/g, "");
    pre.appendChild(code);
    host.appendChild(pre);
    last = m.index + m[0].length;
    if (src[last] === "\n") last++;
  }
  if (last === 0) fmtBlocks(host, src, st);
  else if (last < src.length) fmtBlocks(host, src.slice(last), st);
  return host;
}

function openLightbox(src) {
  const box = $("ycLightbox"), img = $("ycLightboxImg"), dl = $("ycLightboxDl");
  if (!box || !img) return;
  img.src = src;
  if (dl) {
    dl.href = src;
    const isGif = /^data:image\/gif/i.test(src) || /\.gif(\?|#|$)/i.test(src) || /giphy\.com|tenor\.com/i.test(src);
    dl.setAttribute("download", isGif ? "youtify-image.gif" : "youtify-image.jpg");
  }
  box.classList.add("show");
}
function closeLightbox(e) {
  if (e && e.target && e.target.id === "ycLightboxImg") return;
  const box = $("ycLightbox");
  if (box) { box.classList.remove("show"); $("ycLightboxImg").src = ""; }
}

/* ---------- rendering ---------- */
function scrollToBottom(box, smooth) {
  if (!box) return;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      box.scrollTo({ top: box.scrollHeight, behavior: smooth ? "smooth" : "auto" });
    });
  });
}

function buildMessageRow(m, ctx) {
  const mine = ctx.mine, isSystem = ctx.isSystem, grouped = ctx.grouped;
  const pinged = ctx.pinged, stick = ctx.stick, box = ctx.box;
    const wrap = document.createElement("div");
    wrap.className = "yc-msg" +
      (isSystem ? " system" + (m.kind === "announce" ? " announce" : "") : (mine ? " mine" : "")) +
      (grouped ? " grouped" : "") +
      (pinged ? " pinged" : "") +
      (ctx.quiet ? " noanim" : "");
    if (m.key) wrap.dataset.key = m.key;

    const src = isSystem ? null : imageSrcOf(m);
    const card = (isSystem || src) ? null : cardOf(m);

    if (!isSystem) {
      // avatar column (only drawn on the first message of a group)
      if (grouped) {
        const slot = document.createElement("span");
        slot.className = "yc-msg-slot";
        wrap.appendChild(slot);
      } else {
        wrap.appendChild(avatarEl(m.uid, mine ? state.name : (m.name || nameFor(m.uid)), "sm"));
      }
    }

    const col = document.createElement("div");
    col.className = "yc-msg-col";

    if (isSystem && box && box.id === "ycNewsScroll") {
      const nm = document.createElement("div");
      nm.className = "yc-news-meta";
      const who = document.createElement("b");
      who.textContent = m.name || "Youtify";
      const when = document.createElement("span");
      when.className = "when";
      when.textContent = shortTime(m.ts);
      nm.append(who, when);
      col.appendChild(nm);
    }

    if (!isSystem && !grouped) {
      const meta = document.createElement("div");
      meta.className = "yc-msg-meta";
      const who = document.createElement("span");
      who.className = "yc-msg-who";
      who.textContent = mine ? "you" : (m.name || nameFor(m.uid, "someone"));
      const when = document.createElement("span");
      when.textContent = shortTime(m.ts);
      meta.append(who, when);
      if (m.edited) {
        const ed = document.createElement("span");
        ed.className = "yc-edited";
        ed.textContent = "(edited)";
        ed.title = "edited " + shortTime(m.edited);
        meta.append(ed);
      }
      col.appendChild(meta);
    }

    const bub = document.createElement("div");
    bub.className = "yc-msg-bubble" + (src ? " img" : "") + (card ? " yc-sharecard" : "") +
      (!src && !isSystem && isEmojiOnly(m.text) ? " jumbo" : "");

    if (!isSystem && m.replyTo && m.replyTo.key) {
      bub.classList.add("has-quote");
      const q = document.createElement("div");
      q.className = "yc-quote";
      q.title = "Jump to the original";
      q.onclick = (e) => { e.stopPropagation(); jumpToMessage(m.replyTo.key); };
      const bar = document.createElement("span"); bar.className = "bar";
      const body = document.createElement("span"); body.className = "body";
      const who = document.createElement("span"); who.className = "who";
      who.textContent = m.replyTo.uid === state.uid ? "you" : (m.replyTo.name || "someone");
      const txt = document.createElement("span"); txt.className = "txt";
      richPreview(txt, m.replyTo.text || "");
      body.append(who, txt);
      q.append(bar, body);
      // sits ABOVE the bubble, so the bubble only ever sizes to its own content
      bub.__quote = q;
    }

    if (src) {
      const isGif = !!m.gif || /^data:image\/gif/i.test(src);
      const img = document.createElement("img");
      img.src = src;
      img.alt = isGif ? "GIF" : "picture";
      // lazy-loading can leave an offscreen GIF paused, so don't defer those
      if (!isGif) img.loading = "lazy";
      img.title = "Click to view";
      img.onload = () => { if (stick) scrollToBottom(box); };   // image finally has height
      img.onclick = () => openLightbox(src);
      if (isGif) {
        bub.classList.add("gif");
        const tag = document.createElement("span");
        tag.className = "yc-gif-tag";
        tag.textContent = "GIF";
        bub.appendChild(tag);
      }
      img.onerror = () => { bub.classList.remove("img"); bub.textContent = "picture didn't load..."; };
      bub.appendChild(img);
      if (m.caption) {
        const cap = document.createElement("div");
        cap.style.cssText = "padding:6px 8px 3px;font-size:13.5px;line-height:1.4";
        cap.textContent = m.caption;
        bub.appendChild(cap);
      }
    } else if (card) {
      renderCard(bub, card);
    } else {
      const link = isSystem ? null : embeddableUrl(m.text);
      const bare = link && String(m.text || "").trim() === link.raw;

      if (!bare) richText(bub, m.text || "", m.key);

      if (link) {
        // Optimistic: try to show it, quietly fall back to a plain link if the
        // host won't serve it (wrong guess, hotlink block, mixed content...).
        if (bare) bub.classList.add("img", "embed-only");
        const wrap = document.createElement("div");
        wrap.className = "yc-embed" + (link.gif ? " gif" : "");

        const img = document.createElement("img");
        img.src = link.src;
        img.alt = link.gif ? "GIF" : "linked image";
        img.referrerPolicy = "no-referrer";
        if (!link.gif) img.loading = "lazy";
        img.title = "Click to view";
        img.onload = () => { if (stick) scrollToBottom(box); };
        img.onclick = (e) => { e.stopPropagation(); openLightbox(link.src); };
        img.onerror = () => {
          wrap.remove();
          bub.classList.remove("img", "embed-only");
          if (bare && !bub.childNodes.length) linkify(bub, m.text || "");
        };
        wrap.appendChild(img);

        if (link.gif) {
          const tag = document.createElement("span");
          tag.className = "yc-gif-tag";
          tag.textContent = "GIF";
          wrap.appendChild(tag);
        }
        bub.appendChild(wrap);
      }
    }

    if (bub.__quote) { col.appendChild(bub.__quote); bub.__quote = null; }
    col.appendChild(bub);

    if (!isSystem && m.reactions) {
      const rr = document.createElement("div");
      rr.className = "yc-reacts";
      Object.keys(m.reactions).forEach((emoji) => {
        const users = reactorsOf(m, emoji);
        if (!users.length) return;
        const chip = document.createElement("button");
        chip.className = "yc-react" + (users.includes(state.uid) ? " mine" : "");
        appendWithEmoji(chip, emoji);
        const n = document.createElement("span");
        n.className = "n";
        n.textContent = String(users.length);
        chip.appendChild(n);
        chip.title = users.map((u) => (u === state.uid ? "you" : nameFor(u))).join(", ");
        chip.onclick = (e) => { e.stopPropagation(); toggleReaction(m, emoji); };
        rr.appendChild(chip);
      });
      if (rr.children.length) col.appendChild(rr);
    }

    if (ctx.showReceipt && !isSystem) {
      const label = ctx.receiptLabel;
      if (label) {
        const r = document.createElement("div");
        r.className = "yc-receipt" + (/^Seen/.test(label) ? " seen" : "");
        r.textContent = label;
        col.appendChild(r);
      }
    }

    wrap.appendChild(col);

    if (!isSystem && m.key) {
      const acts = document.createElement("div");
      acts.className = "yc-msg-actions";

      const react = document.createElement("button");
      react.title = "React";
      react.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"></path><line x1="9" y1="9.5" x2="9.01" y2="9.5"></line><line x1="15" y1="9.5" x2="15.01" y2="9.5"></line></svg>';
      react.onclick = (e) => { e.stopPropagation(); openReactPicker(m, react); };
      acts.appendChild(react);

      const reply = document.createElement("button");
      reply.title = "Reply";
      reply.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"></polyline><path d="M20 18v-2a4 4 0 0 0-4-4H4"></path></svg>';
      reply.onclick = (e) => { e.stopPropagation(); startReply(m); };
      acts.appendChild(reply);

      if (mine && !src && !card) {
        const edit = document.createElement("button");
        edit.title = "Edit";
        edit.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"></path></svg>';
        edit.onclick = (e) => { e.stopPropagation(); startEdit(m); };
        acts.appendChild(edit);
      }
      wrap.appendChild(acts);
    }

    return wrap;
}

/* Everything that can change how a row looks. If this string is unchanged the
   existing DOM node is reused as-is — which is the whole point: a new message
   used to rebuild all 200 rows, re-decoding every base64 avatar. */
/* A message that is nothing but emoji (and whitespace) gets the jumbo treatment.
   Cheap test: strip every emoji-ish codepoint and see if anything is left. */
const EMOJI_ONLY_RE = /^(?:[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D\u{1F3FB}-\u{1F3FF}\s])+$/u;
function isEmojiOnly(text) {
  const t = String(text || "").trim();
  if (!t || t.length > 24) return false;
  try { return EMOJI_ONLY_RE.test(t); } catch (e) { return false; }
}

function profStamp(uid) {
  const p = state.profiles && state.profiles[uid];
  return p ? ((p.name || "") + ":" + (p.pfp ? p.pfp.length : 0)) : "";
}

function msgSignature(m, grouped, pinged, receiptLabel) {
  return [
    m.key || "", m.ts || 0, m.edited || 0, m.text || "", m.caption || "",
    m.image ? 1 : 0, m.gif ? 1 : 0, m.system ? 1 : 0, m.kind || "", m.name || "",
    m.replyTo ? (m.replyTo.key + "|" + (m.replyTo.text || "")) : "",
    m.reactions ? JSON.stringify(m.reactions) : "",
    grouped ? 1 : 0, pinged ? 1 : 0, receiptLabel || "",
    profStamp(m.uid)
  ].join("\u0001");
}

function renderMessages(box, msgs, emptyText, force) {
  if (!box) return;
  const view = { ycRoomScroll: "room", ycNewsScroll: "announce", ycThreadScroll: "thread" }[box.id];
  // Listeners still keep messages and unread counts current while the panel is
  // hidden. Paint the latest snapshot when that conversation becomes visible.
  if (view && !canSee(view)) return;

  // first paint, or the box is hidden (clientHeight 0) -> always pin to bottom
  const first = !box.dataset.rendered || box.clientHeight === 0;
  const stick = force || first ||
                (box.scrollHeight - box.scrollTop - box.clientHeight < 120);
  const keepScroll = box.scrollTop;

  if (!msgs || !msgs.length) {
    if (box.children.length === 1 && box.firstElementChild.classList.contains("yc-empty") && box.firstElementChild.textContent === emptyText) return;
    box.innerHTML = "";
    box.dataset.rendered = "1";
    box.__rows = new Map();
    const e = document.createElement("div");
    e.className = "yc-empty";
    e.textContent = emptyText;
    box.appendChild(e);
    return;
  }

  if (!box.__rows) box.__rows = new Map();
  const cache = box.__rows;

  // only the newest of your own messages carries the receipt
  const isThreadBox = box.id === "ycThreadScroll";
  let lastOwnIdx = -1;
  if (isThreadBox) msgs.forEach((m, i) => { if (!m.system && m.uid === state.uid) lastOwnIdx = i; });

  const want = [];
  // Pagination is part of this list. Leaving it out makes every existing row
  // move past it on every update, then destroys and recreates the marker.
  if (isThreadBox && threadPage) {
    paintThreadTop();
    const top = $("ycThreadTop");
    if (top) want.push(top);
  }
  const keep = new Set();
  let prev = null;

  msgs.forEach((m, idx) => {
    const day = dayLabel(m.ts);

    if (!prev || dayLabel(prev.ts) !== day) {
      const dkey = "day\u0001" + idx + "\u0001" + day;
      let d = cache.get(dkey);
      if (!d) {
        const el = document.createElement("div");
        el.className = "yc-day";
        el.textContent = day;
        d = { el, sig: day };
        cache.set(dkey, d);
      }
      want.push(d.el); keep.add(dkey);
    }

    const isSystem = !!m.system;
    const mine = m.uid === state.uid;
    const grouped = !isSystem && prev && !prev.system &&
                    prev.uid === m.uid &&
                    Math.abs((m.ts || 0) - (prev.ts || 0)) < 4 * 60 * 1000 &&
                    dayLabel(prev.ts) === day;
    const pinged = !isSystem && !mine && mentionsMe(m);
    const showReceipt = isThreadBox && idx === lastOwnIdx && !isSystem;
    const receiptLabel = showReceipt ? receiptFor(m) : null;

    const key = "msg\u0001" + (m.key || ("idx" + idx));
    const sig = msgSignature(m, grouped, pinged, receiptLabel);

    let entry = cache.get(key);
    if (!entry || entry.sig !== sig) {
      const el = buildMessageRow(m, { mine, isSystem, grouped, pinged, showReceipt, receiptLabel, stick, box, quiet: first || !!entry });
      entry = { el, sig };
      cache.set(key, entry);
    }
    want.push(entry.el); keep.add(key);
    prev = m;
  });

  cache.forEach((_, k) => { if (!keep.has(k)) cache.delete(k); });

  // Remove obsolete nodes first so replacing one row doesn't shift every row
  // after it. Keep unchanged rows (including images and the pagination marker).
  let changed = false;
  const wantedNodes = new Set(want);
  for (const child of Array.from(box.children)) {
    if (!wantedNodes.has(child)) { box.removeChild(child); changed = true; }
  }
  for (let i = 0; i < want.length; i++) {
    const cur = box.children[i];
    if (cur !== want[i]) { box.insertBefore(want[i], cur || null); changed = true; }
  }

  if (box.dataset.rendered !== "1") box.dataset.rendered = "1";
  if ((changed || force) && stick) scrollToBottom(box);
  else if (changed) box.scrollTop = keepScroll;
}

function renderVisibleChat() {
  if (!panelIsOpen() || document.hidden) return;
  if (state.view === "room" && lastRoomMsgs) renderMessages($("ycRoomScroll"), lastRoomMsgs, "No messages yet. Say something 👀");
  else if (state.view === "announce" && lastNewsMsgs) renderMessages($("ycNewsScroll"), lastNewsMsgs, "No announcements yet.");
  else if (state.view === "thread" && lastThreadMsgs) renderMessages($("ycThreadScroll"), lastThreadMsgs, "No messages yet — say hi.");
  else if (state.view === "people") renderPeople();
  if (threadsAreVisible()) renderThreads();
}

function personRow(p) {
  const row = document.createElement("div");
  row.className = "yc-row" + (p.online ? "" : " offline");
  row.title = "See their profile";
  row.onclick = () => { state.profileFrom = "people"; openProfile(p.uid); };

  const avWrap = document.createElement("span");
  avWrap.className = "yc-av-wrap";
  avWrap.appendChild(avatarEl(p.uid, p.name));
  const ring = document.createElement("span");
  ring.className = "yc-ring" + (p.online ? "" : " off");
  avWrap.appendChild(ring);

  const main = document.createElement("div");
  main.className = "yc-row-main";
  const nm = document.createElement("div");
  nm.className = "yc-row-name";
  const nmText = document.createElement("span");
  nmText.textContent = p.name;
  nm.append(nmText);

  const sub = document.createElement("div");
  sub.className = "yc-row-sub";
  if (p.online) sub.textContent = p.track || "not playing anything";
  else sub.textContent = p.lastSeen ? "last seen " + ago(p.lastSeen) : "offline";

  main.append(nm, sub);
  row.append(avWrap, main, dmIconBtn(p.uid, p.name));
  return row;
}

function renderPeople() {
  if (!canSee("people")) return;
  const box = $("ycPeopleList");
  if (!box) return;
  box.innerHTML = "";

  /* Presence only holds people connected right now — it's wiped on disconnect.
     knownPeople() merges every other place a person can be recorded, including
     the ones from before /profiles existed. */
  const known = knownPeople();

  const list = [];
  Object.values(known).forEach((k) => {
    const pres = state.people[k.uid];
    const prof = state.profiles[k.uid] || {};
    const name = (pres && pres.name) || prof.name || k.name;
    if (!name) return;                    // nothing worth showing
    list.push({
      uid: k.uid,
      name,
      online: !!pres,
      track: pres ? pres.track : null,
      lastSeen: Number(state.lastSeen[k.uid]) || k.lastSeen || 0
    });
  });

  if (!list.length) {
    const e = document.createElement("div");
    e.className = "yc-empty";
    e.style.margin = "20px auto";
    e.textContent = "Nobody else has joined yet.";
    box.appendChild(e);
    return;
  }

  const byName = (a, b) => (a.name || "").localeCompare(b.name || "");
  const online  = list.filter((p) => p.online).sort(byName);
  const offline = list.filter((p) => !p.online)
                      .sort((a, b) => (b.lastSeen - a.lastSeen) || byName(a, b));

  if (online.length) {
    box.appendChild(sectionTitle("Online — " + online.length));
    online.forEach((p) => box.appendChild(personRow(p)));
  }
  if (offline.length) {
    const t = sectionTitle("Offline — " + offline.length);
    if (online.length) t.style.marginTop = "10px";
    box.appendChild(t);
    offline.forEach((p) => box.appendChild(personRow(p)));
  }
}

const wideChat = window.matchMedia("(min-width: 861px)");
const CHAT_LAYOUT_KEY = "youtify_chat_layout";
let classicChat = false;

function persistentDmRail() {
  return !classicChat && wideChat.matches;
}

function threadsAreVisible() {
  return canSee("dms") || (persistentDmRail() && panelIsOpen() && !document.hidden && state.view !== "gate");
}

function renderThreads() {
  if (!threadsAreVisible()) return;
  const box = $("ycDmList");
  if (!box) return;
  const previousScroll = box.scrollTop;
  box.replaceChildren();

  // "new group" sits at the top of the list
  const make = document.createElement("button");
  make.type = "button";
  make.className = "yc-row";
  make.onclick = () => openNewGroup();
  const mkAv = document.createElement("span");
  mkAv.className = "yc-av-wrap";
  const mkGlyph = document.createElement("span");
  mkGlyph.className = "yc-av";
  mkGlyph.textContent = "+";
  mkAv.appendChild(mkGlyph);
  const mkMain = document.createElement("span");
  mkMain.className = "yc-row-main";
  const mkName = document.createElement("span");
  mkName.className = "yc-row-name";
  mkName.textContent = "New group chat";
  const mkSub = document.createElement("span");
  mkSub.className = "yc-row-sub";
  mkSub.textContent = "Start a chat with a few people";
  mkMain.append(mkName, mkSub);
  make.append(mkAv, mkMain);
  box.appendChild(make);

  const entries = Object.entries(allThreads())
    .map(([uid, t]) => ({ uid, ...t }))
    .sort((a, b) => (b.lastTs || 0) - (a.lastTs || 0));

  if (!entries.length) {
    const e = document.createElement("div");
    e.className = "yc-empty";
    e.innerHTML = "No DMs yet.<br>Open <b>People</b> and tap someone to start one.";
    box.appendChild(e);
    return;
  }

  entries.forEach((t) => {
    const isGroup = !!t.group;
    const online = !isGroup && !!state.people[t.uid];
    const read = Number(localStorage.getItem(readKey(t.uid)) || 0);
    const unread = t.lastFrom !== state.uid && (t.lastTs || 0) > read;
    const nmStr = nameFor(t.uid, t.name);

    const row = document.createElement("button");
    row.type = "button";
    row.className = "yc-row";
    row.dataset.threadName = nmStr.toLocaleLowerCase();
    if (state.view === "thread" && state.openThread?.uid === t.uid) row.setAttribute("aria-current", "true");
    row.onclick = () => openThread(t.uid, nmStr);

    const avWrap = document.createElement("span");
    avWrap.className = "yc-av-wrap";
    if (isGroup) {
      const g = document.createElement("span");
      g.className = "yc-av";
      g.textContent = "\u{1F465}";
      avWrap.appendChild(g);
    } else {
      avWrap.appendChild(avatarEl(t.uid, nmStr));
      const ring = document.createElement("span");
      ring.className = "yc-ring" + (online ? "" : " off");
      avWrap.appendChild(ring);
    }

    const main = document.createElement("span");
    main.className = "yc-row-main";
    const nm = document.createElement("span");
    nm.className = "yc-row-name";
    const nmText = document.createElement("span"); nmText.textContent = nmStr;
    nm.append(nmText);
    if (unread) {
      const b = document.createElement("span"); b.className = "yc-badge"; b.textContent = "new";
      nm.appendChild(b);
    }
    const sub = document.createElement("span");
    sub.className = "yc-row-sub";
    const who = t.lastFrom === state.uid ? "you: " : (isGroup && t.lastName ? t.lastName + ": " : "");
    richPreview(sub, t.lastText || "");
    if (who) sub.insertBefore(document.createTextNode(who), sub.firstChild);
    main.append(nm, sub);

    const when = document.createElement("span");
    when.className = "yc-row-time";
    when.textContent = shortTime(t.lastTs);

    row.append(avWrap, main, when);
    box.appendChild(row);
  });
  filterThreads();
  box.scrollTop = previousScroll;
}

function filterThreads() {
  const box = $("ycDmList");
  if (!box) return;
  const query = classicChat ? "" : $("ycDmSearch").value.trim().toLocaleLowerCase();
  box.querySelector(".yc-search-empty")?.remove();
  const rows = [...box.querySelectorAll("[data-thread-name]")];
  for (const row of rows) row.hidden = !row.dataset.threadName.includes(query);
  if (query && rows.length && rows.every(row => row.hidden)) {
    const empty = document.createElement("div");
    empty.className = "yc-empty yc-search-empty";
    empty.textContent = "No matching conversations";
    box.appendChild(empty);
  }
}

/* ============================ GROUP CHATS ============================
   groups/<gid>/info    { name, owner, ownerAuth, ts, members:{uid:name}, last:{text,ts,from,name} }
   groups/<gid>/msgs    messages (same shape as DMs)
   groups/<gid>/reads   read receipts      groups/<gid>/meta     cache revision
   groups/<gid>/typing  typing indicators
   userGroups/<uid>/<gid> = true            your list of groups

   Only the person who made a group can delete it. Deleting removes the whole
   groups/<gid> node, so every message (and every picture inside them) is gone
   from the database and the space is freed. */
const GROUP_NAME_MAX = 32;
const GROUP_MAX_MEMBERS = 25;
const groupUi = { gid: null, picked: new Set(), deleting: null };

(function injectGroupCss() {
  if (document.getElementById("ycGroupCss")) return;
  const s = document.createElement("style");
  s.id = "ycGroupCss";
  s.textContent = `
    .yc-grp-form{display:flex;flex-direction:column;gap:12px;padding:14px;text-align:left}
    .yc-grp-input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid var(--border,rgba(255,255,255,.15));background:rgba(255,255,255,.05);color:inherit;font:inherit;outline:none}
    .yc-grp-input:focus{border-color:var(--accent-primary,#ff6b9d)}
    .yc-grp-note{font-size:12px;color:var(--text-muted,#999);line-height:1.5}
    .yc-grp-pick{display:flex;flex-direction:column;gap:2px;max-height:46vh;overflow-y:auto}
    .yc-grp-pick-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;cursor:pointer}
    .yc-grp-pick-row:hover{background:rgba(255,255,255,.06)}
    .yc-grp-pick-row input{accent-color:var(--accent-primary,#ff6b9d);width:16px;height:16px;flex-shrink:0}
    .yc-grp-pick-row .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .yc-grp-pick-row .st{font-size:11px;color:var(--text-muted,#999)}
    .yc-grp-btn{padding:11px 14px;border-radius:10px;border:0;font:inherit;font-weight:700;cursor:pointer;background:var(--accent-primary,#ff6b9d);color:#fff}
    .yc-grp-btn.danger{background:#e5484d}
    .yc-grp-btn.ghost{background:transparent;border:1px solid var(--border,rgba(255,255,255,.2));color:inherit}
    .yc-grp-btn:disabled{opacity:.5;cursor:default}
    .yc-grp-tag{font-size:10px;font-weight:700;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.12);margin-left:6px;vertical-align:middle}
  `;
  document.head.appendChild(s);
})();

function groupEntries() {
  const out = {};
  Object.entries(state.groups || {}).forEach(([gid, g]) => {
    if (!g) return;
    const l = g.last || {};
    out[gid] = {
      uid: gid, name: g.name, group: true,
      lastText: l.text || "", lastTs: l.ts || g.ts || 0,
      lastFrom: l.from || null, lastName: l.name || ""
    };
  });
  return out;
}
/* DM index entries and groups, merged — for the list, unread badges and read markers */
function allThreads() { return Object.assign({}, groupEntries(), state.threads || {}); }

async function cacheDelete(tid) {
  const d = await cacheDb();
  if (!d) return;
  try { d.transaction([CACHE_STORE], "readwrite").objectStore(CACHE_STORE).delete(tid); } catch (e) {}
}

/* Your list of groups, plus a small live listener on each one's info node
   (name, members, newest-message preview). Message bodies are only ever
   downloaded for the group you have open. */
function listenGroups() {
  const { ref, onValue } = dbfns;
  const infoUnsubs = {};

  const watch = (gid) => onValue(ref(db, `${ROOT}/groups/${gid}/info`), (snap) => {
    const info = snap.val();
    if (!info) { groupGone(gid); return; }
    const prev = state.groups[gid];
    state.groups[gid] = info;

    const l = info.last;
    if (l && l.from && l.from !== state.uid && (!prev || !prev.last || (prev.last.ts || 0) < (l.ts || 0))) {
      maybeNotify(
        { uid: l.from, key: gid + ":" + l.ts, name: (l.name || "Someone") + " · " + info.name, text: l.text || "", ts: l.ts },
        "dm", gid
      );
    }
    recountUnread();
    renderThreads();
    if (state.openThread && state.openThread.uid === gid) refreshThreadHead();
    if (state.view === "group" && groupUi.gid === gid) renderGroupInfo();
  }, (err) => console.warn("[chat] can't read group", gid, err && err.code));

  const offList = onValue(ref(db, `${ROOT}/userGroups/${state.uid}`), (snap) => {
    const ids = Object.keys(snap.val() || {}).filter(isGroupId);
    ids.forEach((gid) => { if (!infoUnsubs[gid]) infoUnsubs[gid] = watch(gid); });
    Object.keys(infoUnsubs).forEach((gid) => {
      if (ids.includes(gid)) return;
      try { infoUnsubs[gid](); } catch (e) {}
      delete infoUnsubs[gid];
      if (state.groups[gid]) groupGone(gid);
    });
    recountUnread();
    renderThreads();
  }, (err) => console.warn("[chat] group list unavailable", err && err.code));

  return () => {
    try { offList(); } catch (e) {}
    Object.keys(infoUnsubs).forEach((gid) => { try { infoUnsubs[gid](); } catch (e) {} });
  };
}

/* The group is gone for you — deleted by its owner, or you left. Clean up locally. */
function groupGone(gid) {
  const wasOpen = state.openThread && state.openThread.uid === gid;
  const wasInfo = state.view === "group" && groupUi.gid === gid;
  delete state.groups[gid];
  try { localStorage.removeItem(readKey(gid)); } catch (e) {}
  cacheDelete(gid);
  try { dbfns.remove(dbfns.ref(db, `${ROOT}/userGroups/${state.uid}/${gid}`)).catch(() => {}); } catch (e) {}
  if (wasOpen || wasInfo) {
    showView("dms");
    if (groupUi.deleting !== gid) say("That group chat was deleted.");
  }
  recountUnread();
  if (threadsAreVisible()) renderThreads();
}

/* newest-message preview shown in everyone's list */
function touchGroup(gid, preview, ts) {
  return dbfns.update(dbfns.ref(db, `${ROOT}/groups/${gid}/info/last`), {
    text: preview, ts, from: state.uid, name: state.name
  });
}

function paintGroupHead(gid) {
  const g = state.groups[gid];
  const n = g && g.members ? Object.keys(g.members).length : 0;
  const sub = $("ycThreadSub");
  if (sub) sub.textContent = n ? (n + " members \u00B7 tap for info") : "group chat";
  const av = $("ycThreadAv");
  if (av) { av.innerHTML = ""; av.textContent = "\u{1F465}"; }
  const open = () => openGroupInfo(gid);
  const head = $("ycViewThread").querySelector(".yc-thread-head .yc-row-main");
  if (head) { head.style.cursor = "pointer"; head.title = "Group info"; head.onclick = open; }
  const avw = av && av.parentElement;
  if (avw) { avw.style.cursor = "pointer"; avw.onclick = open; }
}

/* ---------- make a group ---------- */
function openNewGroup() {
  if (!sessionStarted) { say("You need to log in to make a group."); return; }
  groupUi.picked = new Set();
  showView("newgroup");
  renderNewGroup();
}

function renderNewGroup() {
  const box = $("ycNewGroupScroll");
  if (!box) return;
  box.innerHTML = "";
  const form = document.createElement("div");
  form.className = "yc-grp-form";

  const name = document.createElement("input");
  name.id = "ycGroupName";
  name.className = "yc-grp-input";
  name.placeholder = "group name";
  name.maxLength = GROUP_NAME_MAX;
  name.autocomplete = "off";
  form.appendChild(name);

  const note = document.createElement("div");
  note.className = "yc-grp-note";
  note.textContent = "Pick who to add (up to " + (GROUP_MAX_MEMBERS - 1) + " people). You'll be the owner \u2014 only you can delete the group, which erases all of its messages for everyone.";
  form.appendChild(note);

  const list = document.createElement("div");
  list.className = "yc-grp-pick";
  const people = Object.values(knownPeople()).filter((p) => p.name);
  people.sort((a, b) => (!!state.people[b.uid] - !!state.people[a.uid]) || String(a.name).localeCompare(String(b.name)));
  if (!people.length) {
    const none = document.createElement("div");
    none.className = "yc-grp-note";
    none.textContent = "Nobody to add yet \u2014 people show up here once they've been around.";
    list.appendChild(none);
  }
  people.forEach((p) => {
    const row = document.createElement("label");
    row.className = "yc-grp-pick-row";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.onchange = () => {
      if (cb.checked) {
        if (groupUi.picked.size >= GROUP_MAX_MEMBERS - 1) { cb.checked = false; say("That's the max for a group."); return; }
        groupUi.picked.add(p.uid);
      } else groupUi.picked.delete(p.uid);
    };
    const nm = document.createElement("span");
    nm.className = "nm";
    nm.textContent = p.name;
    const st = document.createElement("span");
    st.className = "st";
    st.textContent = state.people[p.uid] ? "online" : "";
    row.append(cb, avatarEl(p.uid, p.name, "sm"), nm, st);
    list.appendChild(row);
  });
  form.appendChild(list);

  const go = document.createElement("button");
  go.id = "ycGroupCreate";
  go.className = "yc-grp-btn";
  go.textContent = "Create group";
  go.onclick = () => createGroup();
  form.appendChild(go);

  box.appendChild(form);
}

async function createGroup() {
  if (!sessionStarted || !state.authUid) { say("You need to log in to make a group."); return; }
  if (state.kicked) { say("You've been removed from the chat."); return; }
  if (state.muted)  { say("You're muted in chat."); return; }

  const nameEl = $("ycGroupName");
  const name = (nameEl ? nameEl.value : "").trim().slice(0, GROUP_NAME_MAX);
  const picked = [...groupUi.picked].slice(0, GROUP_MAX_MEMBERS - 1);
  if (!name) { say("Give the group a name."); return; }
  if (!picked.length) { say("Pick at least one person."); return; }

  const btn = $("ycGroupCreate");
  if (btn) btn.disabled = true;

  const { ref, set } = dbfns;
  const gid = "g_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const ts = Date.now();
  const known = knownPeople();
  const members = {};
  members[state.uid] = state.name;
  picked.forEach((u) => { members[u] = (known[u] && known[u].name) || nameFor(u); });

  try {
    await set(ref(db, `${ROOT}/groups/${gid}/info`), {
      name, owner: state.uid, ownerAuth: state.authUid, ts, members,
      last: { text: "Group created", ts, from: state.uid, name: state.name }
    });
  } catch (err) {
    console.error("[chat] create group failed", err);
    say("Couldn't create the group \u2014 the database rules probably don't allow groups yet.");
    if (btn) btn.disabled = false;
    return;
  }

  // put it in everyone's list (yours first, so it shows up for you right away)
  await Promise.all(Object.keys(members).map((u) =>
    set(ref(db, `${ROOT}/userGroups/${u}/${gid}`), true).catch((e) => console.warn("[chat] couldn't add", u, e && e.code))
  ));
  groupUi.picked = new Set();
  openThread(gid, name);
}

/* ---------- group info / delete / leave ---------- */
function openGroupInfo(gid) {
  groupUi.gid = gid;
  showView("group");
  renderGroupInfo();
}
function closeGroupInfo() {
  if (state.openThread && state.openThread.uid === groupUi.gid) showView("thread");
  else showView("dms");
}

function renderGroupInfo() {
  const gid = groupUi.gid;
  const g = state.groups[gid];
  const box = $("ycGroupScroll");
  if (!box) return;
  box.innerHTML = "";
  const title = $("ycGroupTitle"), sub = $("ycGroupSub");

  if (!g) {
    if (title) title.textContent = "Group";
    if (sub) sub.textContent = "";
    const e = document.createElement("div");
    e.className = "yc-empty";
    e.textContent = "This group isn't available.";
    box.appendChild(e);
    return;
  }

  const ids = Object.keys(g.members || {});
  const ownerName = (g.members && g.members[g.owner]) || nameFor(g.owner, "the owner");
  if (title) title.textContent = g.name;
  if (sub) sub.textContent = ids.length + " members \u00B7 made by " + (g.owner === state.uid ? "you" : ownerName);

  box.appendChild(sectionTitle("Members \u2014 " + ids.length));
  ids.sort((a, b) => ((b === g.owner) - (a === g.owner)) || String((g.members || {})[a]).localeCompare(String((g.members || {})[b])))
     .forEach((u) => {
    const nm = u === state.uid ? state.name : ((g.members && g.members[u]) || nameFor(u));
    const row = document.createElement("div");
    row.className = "yc-row";
    const avWrap = document.createElement("span");
    avWrap.className = "yc-av-wrap";
    avWrap.appendChild(avatarEl(u, nm));
    const main = document.createElement("div");
    main.className = "yc-row-main";
    const n = document.createElement("div");
    n.className = "yc-row-name";
    n.textContent = nm + (u === state.uid ? " (you)" : "");
    if (u === g.owner) {
      const tag = document.createElement("span");
      tag.className = "yc-grp-tag";
      tag.textContent = "owner";
      n.appendChild(tag);
    }
    main.appendChild(n);
    row.append(avWrap, main);
    if (u !== state.uid) row.onclick = () => { state.profileFrom = "thread"; openProfile(u); };
    box.appendChild(row);
  });

  const actions = document.createElement("div");
  actions.className = "yc-grp-form";
  if (g.owner === state.uid) {
    const note = document.createElement("div");
    note.className = "yc-grp-note";
    note.textContent = "Deleting the group erases every message in it for everyone and frees the space it was using. This can't be undone.";
    const del = document.createElement("button");
    del.className = "yc-grp-btn danger";
    del.textContent = "Delete group chat";
    del.onclick = () => deleteGroup(gid);
    actions.append(note, del);
  } else {
    const note = document.createElement("div");
    note.className = "yc-grp-note";
    note.textContent = "Only " + (g.owner === state.uid ? "you" : ownerName) + " can delete this group. You can leave it \u2014 the messages stay for everyone else.";
    const leave = document.createElement("button");
    leave.className = "yc-grp-btn ghost";
    leave.textContent = "Leave group";
    leave.onclick = () => leaveGroup(gid);
    actions.append(note, leave);
  }
  box.appendChild(actions);
}

async function deleteGroup(gid) {
  const g = state.groups[gid];
  if (!g || g.owner !== state.uid) { say("Only the person who made this group can delete it."); return; }
  if (!window.confirm('Delete "' + g.name + '" for everyone?\n\nEvery message in it is permanently erased. This can\'t be undone.')) return;

  const { ref, remove } = dbfns;
  const members = Object.keys(g.members || {});
  groupUi.deleting = gid;
  try {
    await remove(ref(db, `${ROOT}/groups/${gid}`));      // messages, receipts, typing, everything
  } catch (err) {
    console.error("[chat] delete group failed", err);
    groupUi.deleting = null;
    say("Couldn't delete the group \u2014 the database rules may not allow it.");
    return;
  }
  // take it out of everyone's list (anyone this misses cleans itself up when it sees the group is gone)
  await Promise.all(members.map((u) => remove(ref(db, `${ROOT}/userGroups/${u}/${gid}`)).catch(() => {})));
  groupGone(gid);
  groupUi.deleting = null;
  say("Group deleted.");
}

async function leaveGroup(gid) {
  const g = state.groups[gid];
  if (!g) return;
  if (g.owner === state.uid) { say("You made this group \u2014 delete it instead."); return; }
  if (!window.confirm('Leave "' + g.name + '"?')) return;
  const { ref, remove } = dbfns;
  groupUi.deleting = gid;                                   // silences the "was deleted" toast
  try { await remove(ref(db, `${ROOT}/groups/${gid}/info/members/${state.uid}`)); } catch (e) {}
  await remove(ref(db, `${ROOT}/userGroups/${state.uid}/${gid}`)).catch(() => {});
  groupGone(gid);
  groupUi.deleting = null;
  say("You left the group.");
}

/* ---------- loading state ---------- */
let chatLoaded = false;
function setLoading(on, label) {
  const el = $("ycLoading");
  if (!el) return;
  el.classList.toggle("on", !!on);
  const t = $("ycLoadingText");
  if (t && label) t.textContent = label;
}
/* Called once the first room snapshot lands, or as soon as we know we're
   waiting on the person rather than the network. */
function markLoaded() {
  if (chatLoaded) return;
  chatLoaded = true;
  setLoading(false);
}

/* ---------- views ---------- */
function placeDmList() {
  const dms = $("ycViewDms");
  if (!dms) return;
  const useRail = persistentDmRail();
  const parent = $(useRail ? "ycRail" : "ycBody");
  if (parent && dms.parentElement !== parent) parent.append(dms);
  dms.style.display = useRail ? (state.view === "gate" ? "none" : "flex") : (state.view === "dms" ? "flex" : "none");
}

function showView(v) {
  // Desktop already has a permanent DM list; legacy back actions return to Room.
  if (v === "dms" && persistentDmRail()) v = "room";
  // Retract typing before anything clears the scope we'd be retracting from.
  if (v !== state.view) stopTyping();

  // Leaving a DM for good? stop listening, otherwise its messages keep
  // arriving in the background and getting silently marked as read.
  if ((state.view === "thread" || state.view === "group") && v !== "thread" && v !== "profile" && v !== "group" && state.unsubThread) {
    try { state.unsubThread(); } catch (e) {}
    if (state.unsubReads) { try { state.unsubReads(); } catch (e) {} }
    state.unsubThread = null;
    state.unsubReads = null;
    state.threadReads = {};
    state.openThread = null;
    threadPage = null;
  }
  if (v !== state.view) { cancelCompose(); closeMentionPop(); closeEmoji(); }
  closeReactPicker();
  if (v !== "me" && v !== "profile") state.lastView = v;
  state.view = v;
  placeDmList();
  const map = {
    gate: "ycViewGate", room: "ycViewRoom", announce: "ycViewNews",
    thread: "ycViewThread", people: "ycViewPeople", me: "ycViewMe",
    profile: "ycViewProfile", group: "ycViewGroup", newgroup: "ycViewNewGroup"
  };
  Object.entries(map).forEach(([k, id]) => {
    const el = $(id);
    if (el) el.style.display = k === v ? "flex" : "none";
  });

  document.querySelectorAll(".yc-tab").forEach((t) => {
    const key = t.dataset.tab;
    const active = key === v || (key === "dms" && ["thread", "group", "newgroup"].includes(v)) || (key === "people" && v === "profile");
    t.classList.toggle("active", active);
    if (active) t.setAttribute("aria-current", "true");
    else t.removeAttribute("aria-current");
  });

  const comp = $("ycComposer");
  if (comp) comp.style.display = (v === "room" || v === "thread") ? "flex" : "none";
  const inp = $("ycInput");
  if (inp) inp.placeholder = v === "thread" ? ("message " + (state.openThread?.name || "")) : "message the room…";
  if (state.openThread?.name === "System") {inp.disabled = true; comp.style.display = "none";} else {inp.disabled = false; comp.style.display = (v === "room" || v === "thread") ? "flex" : "none";}

  renderVisibleChat();
  if (v === "room")   { markRoomRead(); scrollToBottom($("ycRoomScroll")); }
  if (v === "announce") { markNewsRead(); scrollToBottom($("ycNewsScroll"));  }
  // typing is scoped to whichever conversation you're looking at
  if (v === "room" || v === "thread") {
    const scope = v === "room" ? "room" : (state.openThread && threadId(state.uid, state.openThread.uid));
    if (scope && state.typingScope !== scope) listenTyping(scope);
  } else if (state.typingScope) {
    listenTyping(null);
  }
  if (v === "thread" && state.openThread && canSee("thread")) {
    markThreadRead(state.openThread.uid);
    scrollToBottom($("ycThreadScroll"));
    renderThreads();
  }
  if (v === "me") {
    refreshOwnAvatars();
    paintShareSwitch();
    paintReceiptSwitch();
    paintNotifSwitch();
    const n = $("ycMeName"); if (n) n.value = state.name || "";
    const b = $("ycMeBio"); if (b) { b.value = state.bio || ""; paintBioCount(); }
    const s = $("ycMeSub"); if (s) s.textContent = state.name ? ("@" + handleOf(state.uid)) : "";
    const hIn = $("ycMeHandle"); if (hIn) { hIn.value = state.handle || ""; paintHandleNote(); }
  }
  if (v === "gate") refreshOwnAvatars();
}

/* ---------- profile picture ---------- */
function pickAvatar() {
  // there's no account to attach it to yet, and it would just sit in
  // localStorage waiting to be inherited by whoever logs in next
  if (!sessionStarted) { say("Log in first, then you can set a picture."); return; }
  const el = $("ycAvatarInput");
  if (el) { el.value = ""; el.click(); }
}

async function handleAvatarFile(file) {
  if (!file) return;
  if (!sessionStarted) return;
  const note = $("ycMeNote") || $("ycGateNote");
  try {
    if (note) note.textContent = "resizing…";
    const { dataUrl, gif } = await prepareImage(file, {
      maxDim: PFP_DIM, maxBytes: PFP_MAX_BYTES, square: true, gifMaxBytes: PFP_GIF_MAX_BYTES
    });
    if (gif && note) note.textContent = "keeping the animation…";
    state.pfp = dataUrl;
    try { localStorage.setItem("yc_pfp", dataUrl); } catch (e) { /* quota — still works this session */ }
    refreshOwnAvatars();
    if (state.name && db) {
      await publishProfile();
      if (meRef) dbfns.update(meRef, { hasPfp: true }).catch(() => {});
      say("Profile picture updated 👀");
    }
    if (note) note.textContent = "Looking good.";
  } catch (err) {
    console.error("[chat] avatar failed", err);
    if (note) note.textContent = err.message || "couldn't use that picture";
    say(err.message || "Couldn't use that picture.");
  }
}

async function removeAvatar() {
  state.pfp = null;
  try { localStorage.removeItem("yc_pfp"); } catch (e) {}
  refreshOwnAvatars();
  if (state.name && db) {
    await publishProfile();
    if (meRef) dbfns.update(meRef, { hasPfp: false }).catch(() => {});
  }
  say("Profile picture removed.");
}

/* ---------- @handles ----------
   A display handle, separate from the uid. The uid is the key for messages, DM
   threads, receipts and moderation, so letting people change *that* would
   orphan their history and let a banned person walk away as someone new. */
const HANDLE_RE = /^[a-z0-9_.]{3,16}$/;
const UID_SHAPE = /^u[a-z0-9]{6,12}$/;   // what auto-generated uids look like

function handleOf(uid) {
  if (uid === state.uid && state.handle) return state.handle;
  const p = state.profiles && state.profiles[uid];
  return (p && p.handle) || uid;
}

function handleProblem(h) {
  if (!h) return null;
  if (!HANDLE_RE.test(h)) return "3–16 characters: letters, numbers, _ or .";
  // stop someone taking a handle that looks like another person's raw uid
  if (UID_SHAPE.test(h) && h !== state.uid) return "that looks like someone's account id — pick something else";
  return null;
}

async function claimHandle(raw) {
  const h = String(raw || "").trim().toLowerCase().replace(/^@/, "");
  if (!h || h === state.handle) return { ok: true, handle: state.handle };
  const bad = handleProblem(h);
  if (bad) return { ok: false, error: bad };

  const { ref, get: dbGet, set: dbSet, remove } = dbfns;
  const snap = await dbGet(ref(db, `${ROOT}/handles/${h}`));
  if (snap.exists() && snap.val() !== state.uid) return { ok: false, error: "that handle's taken" };

  await dbSet(ref(db, `${ROOT}/handles/${h}`), state.uid);
  // let go of the old one, but only if it was actually ours
  if (state.handle && state.handle !== h) {
    try {
      const old = await dbGet(ref(db, `${ROOT}/handles/${state.handle}`));
      if (old.val() === state.uid) await remove(ref(db, `${ROOT}/handles/${state.handle}`));
    } catch (e) {}
  }
  state.handle = h;
  return { ok: true, handle: h };
}

function paintHandleNote() {
  const inp = $("ycMeHandle"), note = $("ycHandleNote");
  if (!inp || !note) return;
  const h = inp.value.trim().toLowerCase().replace(/^@/, "");
  const bad = handleProblem(h);
  note.className = "yc-handle-note" + (bad ? " bad" : "");
  note.textContent = bad || (h ? "your profile will show @" + h : "leave blank to keep @" + state.uid);
}

async function saveProfile() {
  const hEl = $("ycMeHandle");
  if (hEl) {
    const res = await claimHandle(hEl.value);
    if (!res.ok) {
      const note = $("ycHandleNote");
      if (note) { note.className = "yc-handle-note bad"; note.textContent = res.error; }
      say(res.error);
      return;           // don't half-save the rest
    }
  }
  const el = $("ycMeName");
  const v = ((el && el.value) || "").trim().slice(0, 24);
  const bioEl = $("ycMeBio");
  if (bioEl) {
    state.bio = (bioEl.value || "").trim().slice(0, 160);
    try { localStorage.setItem("yc_bio", state.bio); } catch (e) {}
  }
  if (v && v !== state.name) {
    state.name = v;
    localStorage.setItem("yc_name", v);
    if (meRef) dbfns.update(meRef, { name: v }).catch(() => {});
    status("connected", "as " + state.name, "ok");
  }
  await publishProfile();
  refreshOwnAvatars();
  say("Profile saved.");
  showView(state.lastView);
}

/* ---------- sending pictures ---------- */
function sendPicture() {
  if (!state.ready || !state.name) return;
  if (!sessionStarted) { say("You need to log in to chat."); return; }
  if (state.kicked) { say("You've been removed from the chat."); return; }
  if (state.muted)  { say("You're muted in chat."); return; }
  const el = $("ycPictureInput");
  if (el) { el.value = ""; el.click(); }   // reset first so the same file can be picked twice
}

function setUploading(on, text) {
  state.sending = !!on;
  const bar = $("ycUploading");
  if (bar) bar.classList.toggle("on", !!on);
  const t = $("ycUploadingText");
  if (t && text) t.textContent = text;
  const b = $("ycPictureBtn"); if (b) b.disabled = !!on;
  const shb2 = $("ycShareBtn"); if (shb2) shb2.disabled = !!on;
  const s = $("ycSendBtn");    if (s) s.disabled = !!on;
}

async function handlePictureFile(file) {
  if (!file) return;
  if (state.sending) { say("Hang on, still sending the last one."); return; }
  if (!state.ready || !state.name) return;
  if (!sessionStarted) { say("You need to log in to chat."); return; }
  if (state.kicked) { say("You've been removed from the chat."); return; }
  if (state.muted)  { say("You're muted in chat."); return; }

  const target = (state.view === "thread" && state.openThread) ? { ...state.openThread } : null;

  /* Pictures used to ignore an open reply entirely: you'd hit Reply, attach an
     image, and it would post as a plain message. Snapshot it now because the
     resize/upload is async. */
  const replyTarget = (compose.mode === "reply" && compose.target) ? {
    key:  compose.target.key,
    uid:  compose.target.uid || null,
    name: compose.target.name || nameFor(compose.target.uid) || "someone",
    text: excerptOf(compose.target)
  } : null;

  setUploading(true, "resizing picture…");
  try {
    const { dataUrl: image, gif } = await prepareImage(file, {
      maxDim: IMG_MAX_DIM, maxBytes: IMG_MAX_BYTES, gifMaxBytes: GIF_MAX_BYTES
    });
    setUploading(true, gif ? "sending GIF…" : "sending picture…");

    const { ref, push, update } = dbfns;
    const payload = {
      uid: state.uid,
      name: state.name,
      kind: "image",
      image,
      gif: !!gif,
      text: "",
      ts: Date.now()
    };
    if (replyTarget) payload.replyTo = replyTarget;

    if (target) {
      const tid = threadId(state.uid, target.uid);
      const pushed = await push(ref(db, `${msgsPath(tid)}`), payload);
      bumpThreadMeta(tid, pushed && pushed.key);   // tells other clients their cache is stale
      const preview = gif ? "GIF" : "📷 Picture";
      if (isGroupId(target.uid)) {
        await touchGroup(target.uid, preview, payload.ts);
      } else {
        await update(ref(db, `${ROOT}/dmIndex/${state.uid}/${target.uid}`), {
          name: target.name, lastText: preview, lastTs: payload.ts, lastFrom: state.uid
        });
        await update(ref(db, `${ROOT}/dmIndex/${target.uid}/${state.uid}`), {
          name: state.name, lastText: preview, lastTs: payload.ts, lastFrom: state.uid
        });
      }
      markThreadRead(target.uid, payload.ts);
    } else {
      await push(ref(db, `${ROOT}/room`), payload);
    }
    if (replyTarget && compose.mode === "reply") cancelCompose();
  } catch (err) {
    console.error("[chat] picture failed", err);
    say(err && err.message ? "Picture didn't send — " + err.message : "Picture didn't send.");
  } finally {
    setUploading(false);
    const el = $("ycPictureInput"); if (el) el.value = "";
  }
}

/* ---------- reply & edit ---------- */
/* compose.mode is null, "reply" or "edit" */
const compose = { mode: null, target: null };

function msgPath(key) {
  if (state.view === "thread" && state.openThread) {
    return `${msgsPath(threadId(state.uid, state.openThread.uid))}/${key}`;
  }
  return `${ROOT}/room/${key}`;
}

function excerptOf(m) {
  if (!m) return "";
  if (m.gif) return "GIF";
  if (imageSrcOf(m)) return "Picture";
  return previewText(String(m.text || "")).replace(/\s+/g, " ").slice(0, 90);
}

function paintComposeChip() {
  const chip = $("ycComposeChip");
  if (!chip) return;
  if (!compose.mode) { chip.style.display = "none"; return; }
  chip.style.display = "flex";
  $("ycChipLabel").textContent = compose.mode === "edit"
    ? "Editing your message"
    : "Replying to " + (compose.target.name || nameFor(compose.target.uid));
  richPreview($("ycChipText"), excerptOf(compose.target));
}

function startReply(m) {
  compose.mode = "reply";
  compose.target = m;
  paintComposeChip();
  const i = $("ycInput"); if (i) i.focus();
}

function startEdit(m) {
  if (!m || m.uid !== state.uid) return;
  if (imageSrcOf(m)) { say("Pictures can't be edited — delete and resend."); return; }
  if (cardOf(m)) { say("Cards can't be edited — delete and resend."); return; }
  compose.mode = "edit";
  compose.target = m;
  paintComposeChip();
  const i = $("ycInput");
  if (i) { i.value = m.text || ""; i.focus(); autoGrow(); }
}

function cancelCompose() {
  const wasEdit = compose.mode === "edit";
  compose.mode = null;
  compose.target = null;
  paintComposeChip();
  const i = $("ycInput");
  if (i && wasEdit) { i.value = ""; autoGrow(); i.focus(); }
}

async function saveEdit(text) {
  const m = compose.target;
  const { ref, update } = dbfns;
  const mentions = findMentions(text);
  try {
    await update(ref(db, msgPath(m.key)), {
      text,
      edited: Date.now(),
      mentions: mentions.length ? mentions : null
    });
    bumpOpenThreadMeta();
    // keep the DM list preview honest if this was the newest message
    if (state.view === "thread" && state.openThread) {
      const other = state.openThread.uid;
      const t = allThreads()[other];
      if (t && Math.abs((t.lastTs || 0) - (m.ts || 0)) < 1000) {
        const preview = text.slice(0, 60);
        if (isGroupId(other)) {
          await update(ref(db, `${ROOT}/groups/${other}/info/last`), { text: preview });
        } else {
          await update(ref(db, `${ROOT}/dmIndex/${state.uid}/${other}`), { lastText: preview });
          await update(ref(db, `${ROOT}/dmIndex/${other}/${state.uid}`), { lastText: preview });
        }
      }
    }
  } catch (err) {
    console.error("[chat] edit failed", err);
    say("Couldn't save that edit.");
  }
  cancelCompose();
}

function jumpToMessage(key) {
  const box = state.view === "thread" ? $("ycThreadScroll") : $("ycRoomScroll");
  if (!box) return;
  const el = box.querySelector(`[data-key="${CSS.escape(key)}"]`);
  if (!el) { say("That message isn't loaded any more."); return; }
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}

/* Genre tags, so :sad finds every sad face rather than only the ones whose
   official name happens to contain "sad". Search looks at the name, these
   tags, and anything you add to YC_EMOJI_CUSTOM below. */
const YC_EMOJI_TAGS = {"😠":"angry","👿":"angry","😧":"sad","😰":"scared","😲":"scared","😁":"body happy","🐱":"animal","😹":"animal body drink funny happy sad","😼":"animal happy","🤡":"funny","😖":"sad","🐮":"animal","🤠":"animal clothes","😿":"animal sad","😢":"sad","😞":"hand sad","🥸":"cool","🐶":"animal","😓":"sad","🐲":"animal","🤤":"sleepy","😡":"angry","😘":"love","🥹":"body drink sad","😶‍🌫️":"nature weather","😋":"clothes food love","😱":"body scared","🤮":"sick","🫩":"body clothes sleepy","😵":"body","🫤":"body","🤭":"body hand","🤕":"sick","😷":"sick","🧐":"cool","🫢":"body hand work","😮":"body work","🫣":"body","🤨":"body hand","🙄":"body","😵‍💫":"body","😤":"angry body drink","🤬":"body","😂":"body drink funny happy sad","🤒":"sick weather","😛":"body funny","😶":"body","😨":"body scared","🌛":"nature space","😳":"scared","🙏":"hand","☹️":"sad","😦":"body sad work","🌝":"nature space","😺":"animal happy","😸":"animal body happy","😀":"happy","😃":"body happy","😄":"body happy","😅":"happy","😆":"happy","🙉":"animal body","🐴":"animal","😯":"scared","😽":"animal love","😗":"love","😚":"body love","😙":"body happy love","🌜":"nature space","😭":"sad","🤦‍♂️":"hand","🙍‍♂️":"sad","🙅‍♂️":"clothes love","🙆‍♂️":"clothes love","🙎‍♂️":"angry","🙋‍♂️":"hand","🤑":"body cool money","🐵":"animal","🐭":"animal tech","🤢":"sick","🤓":"cool","🌚":"nature space","🥳":"party","😔":"sad work","😣":"clothes love sad","🤦":"hand","🙍":"sad","🙅":"clothes love","🙆":"clothes love","🙎":"angry","🙋":"hand","🐷":"animal","😾":"angry animal","🐰":"animal","🙌":"hand","😌":"happy","😥":"happy sad","🙈":"animal","😴":"sleepy","😪":"sleepy","🙁":"sad","🙂":"happy","😻":"animal body happy love","☺️":"happy","😇":"happy","😍":"body happy love","🥰":"body happy love","😈":"happy","🤗":"hand happy work","😊":"body happy","😎":"clothes cool drink happy nature weather","🥲":"body drink happy sad","😏":"cool funny","🤧":"sick","🙊":"animal","😝":"body funny","🌞":"nature weather","🐯":"animal","😫":"sleepy","😒":"sad","🙃":"funny happy","🙀":"animal body sad","😩":"body sad","🌬️":"nature weather","😉":"funny","😜":"body funny","🤦‍♀️":"hand","🙍‍♀️":"sad","🙅‍♀️":"clothes love","🙆‍♀️":"clothes love","🙎‍♀️":"angry","🙋‍♀️":"hand","🥴":"sick","😟":"sad","🥱":"sleepy","🤪":"funny","🤐":"body","🇰🇾":"travel","🇭🇲":"body travel","👌":"hand","🎅":"animal","⏰":"time","🏈":"body sport","🫀":"body love","🍼":"drink","👇":"hand","👈":"hand","👉":"hand","👆":"hand","🐻":"animal body","💓":"body love","🖤":"body love","💙":"body love","💔":"body love sad","🤎":"body love","🎯":"body","🤙":"hand","👏":"hand","🍻":"animal drink party","🥂":"clothes drink party","👷":"work","💑":"body love","👨‍❤️‍👨":"body love","👩‍❤️‍👨":"body love","👩‍❤️‍👩":"body love","🤞":"hand","👂":"body","🌽":"body food","🦻":"body clothes love","👁️":"body","👁️‍🗨️":"body","👀":"body","🫆":"hand","🪭":"hand","🦶":"body","👣":"body","⚙️":"body work","💚":"body love","🩶":"body love","💗":"body love","🖐️":"hand","🫰":"hand","👜":"clothes hand","🤝":"hand","💟":"body love","❣️":"body love","🫶":"body hand love","❤️‍🔥":"body love nature","♥️":"body love","💘":"body love","💝":"body love","🥾":"clothes","🪯":"hand","👨‍❤️‍💋‍👨":"love","👩‍❤️‍💋‍👨":"love","👩‍❤️‍💋‍👩":"love","🤛":"hand","🫲":"hand","🫷":"hand","🦵":"body","🩵":"body love","👨‍🚀":"space","🧔‍♂️":"animal body","⛹️‍♂️":"sport","🤸‍♂️":"travel","🧗‍♂️":"sport","👷‍♂️":"work","👨‍🚒":"nature","🏌️‍♂️":"sport","👨‍🦼":"travel","👨‍🦼‍➡️":"travel","🧖‍♂️":"angry drink","🏋️‍♂️":"sport","🚵‍♂️":"nature","👨‍💼":"work","🤾‍♂️":"hand sport","🤽‍♂️":"nature","👮‍♂️":"work","🚣‍♂️":"travel","🏃‍♂️":"sport","🏃‍♂️‍➡️":"sport","🏄‍♂️":"sport","🏊‍♂️":"sport","👨‍🏫":"drink","💁‍♂️":"hand","🧛‍♂️":"scared","👳‍♂️":"body clothes love","🧟‍♂️":"scared","🥭":"food","🕰️":"animal food time","👞":"clothes","🦿":"body","👬":"hand","👯‍♂️":"body","❤️‍🩹":"body love","🖕":"hand","🪍":"hand","👃":"body","🧑‍💼":"work","👊":"hand","🚔":"travel","👐":"hand work","🧡":"body food love","🫳":"hand","🌴":"hand nature","🫴":"hand","🤲":"hand","🍐":"body food","🧑‍🤝‍🧑":"hand","🫂":"happy","👯":"body","🧔":"animal body","⛹️":"sport","🤸":"travel","🧗":"sport","🏌️":"sport","🛌":"sleepy","🧑‍🦼":"travel","🧑‍🦼‍➡️":"travel","🧖":"angry drink","🏋️":"sport","🚵":"nature","🤾":"hand sport","🤽":"nature","🚣":"travel","🏃":"sport","🏃‍➡️":"sport","🏄":"sport","🏊":"sport","🛀":"animal","💁":"hand","👳":"body clothes love","🫅":"clothes","👲":"scared","🐽":"animal body","🤌":"hand","🤏":"hand","🩷":"body love","🐻‍❄️":"animal body","🚓":"travel","🚨":"travel","👮":"work","🍗":"body","🫃":"animal","🫄":"animal","🤰":"animal","💜":"body love","🤚":"hand","✊":"hand","✋":"hand","❤️":"body love","💞":"body love","🤜":"hand","🫱":"hand","🫸":"hand","🏉":"body sport","☃️":"nature weather","⛄":"nature weather","💖":"body love","🍵":"drink hand","📆":"body drink sad time work","🧸":"animal body game","👎":"hand","👍":"hand","👅":"body funny","💕":"body love","🧛":"scared","✌️":"hand","👋":"hand","🤍":"body love","👫":"hand","👩‍🚀":"space","🧔‍♀️":"animal body","⛹️‍♀️":"sport","🤸‍♀️":"travel","🧗‍♀️":"sport","👷‍♀️":"work","👩‍🚒":"nature","🏌️‍♀️":"sport","👩‍🦼":"travel","👩‍🦼‍➡️":"travel","🧖‍♀️":"angry drink","🏋️‍♀️":"sport","🚵‍♀️":"nature","👩‍💼":"work","🤾‍♀️":"hand sport","🤽‍♀️":"nature","👮‍♀️":"work","🚣‍♀️":"travel","🏃‍♀️":"sport","🏃‍♀️‍➡️":"sport","🏄‍♀️":"sport","🏊‍♀️":"sport","👩‍🏫":"drink","💁‍♀️":"hand","🧛‍♀️":"scared","👳‍♀️":"body clothes love","🧕":"clothes travel","🧟‍♀️":"scared","👢":"clothes","👒":"clothes","👡":"clothes","👭":"hand","👯‍♀️":"body","✍️":"hand","💛":"body love","🧟":"scared","🇧🇭":"nature weather","🎄":"nature","🈸":"animal","🇺🇦":"nature weather","🐦":"animal","🐦‍⬛":"animal","🐈‍⬛":"animal","🐡":"animal","🧠":"body nature weather","🍄‍🟫":"nature","🐛":"animal","🚅":"nature travel weather","🌵":"nature","🎠":"animal travel","🐈":"animal","☁️":"nature weather","🌩️":"nature weather","⛈️":"nature weather","🌧️":"nature weather","🌨️":"nature weather","🖱️":"animal tech","🐄":"animal","🌙":"nature space","🍮":"nature space","🌳":"nature","🐕":"animal","🔯":"hand nature space","🍆":"animal food nature","✴️":"hand nature space","🌲":"nature","🍂":"nature","🫯":"nature weather","🔥":"nature","🚒":"nature","🧯":"nature","🧨":"nature","🧑‍🚒":"nature","🎆":"nature party","🌓":"nature space","🐟":"animal","🍥":"animal food party","🎣":"animal sport","🎴":"nature travel","🍀":"love nature","🦊":"animal","🐸":"animal","🌕":"nature space","🌎":"nature","🌏":"nature","🌍":"money nature","🌐":"nature","🌟":"nature space","🦮":"animal","🌿":"nature","🚄":"nature travel weather","🐎":"animal","🏇":"animal","🌭":"animal food","🪪":"animal travel","🪼":"animal","🌗":"nature space","🍃":"clothes love nature weather","🪾":"nature","🥬":"nature","🦁":"animal","🍁":"nature travel","🐒":"animal","🥮":"food nature party space","🎑":"nature space","🐁":"animal tech","🪤":"animal tech","🍄":"nature","🌑":"nature space","🌃":"nature space","🚱":"nature","🐧":"animal work","🐖":"animal","🚰":"nature","🪴":"animal nature","🌈":"nature weather","🐕‍🦺":"animal","🌠":"nature space","🏔️":"nature weather","🏂":"nature weather","❄️":"nature weather","🕷️":"animal","🕸️":"animal","🐳":"angry animal","⭐":"nature space","🤩":"happy nature space travel","☪️":"nature space","✡️":"nature space","☀️":"nature weather","⛅":"nature weather","🌥️":"nature weather","🌦️":"nature weather","🌤️":"nature weather","🌻":"nature weather","🕶️":"clothes cool drink nature weather","🌅":"nature weather","🌄":"nature weather","🌇":"nature weather","🎋":"animal nature","🐅":"animal","🚆":"nature travel weather","🐠":"animal","☔":"nature weather","🌘":"nature space","🌖":"nature space","🐃":"nature","🚾":"nature","🔫":"nature","🌊":"hand nature","🍉":"food nature","🌒":"nature space","🌔":"nature space","🐋":"animal","💮":"nature","🥀":"nature","🎐":"nature weather","🪟":"nature weather","🐺":"animal","♑":"food","🇬🇸":"food travel","🇵🇲":"food","🥑":"food","🥓":"food","🥖":"clothes food","🍌":"food","🍺":"animal drink","🫑":"food","🎂":"food party","🍞":"food","🧋":"drink","🍬":"food","🥫":"food","🥕":"food travel","🧀":"food","🌸":"food nature","🍫":"food","🍸":"drink","🥥":"food","🍚":"food","🍪":"food","🧁":"drink food party","🍛":"food","🥩":"food","🍩":"food","🥚":"food","🫓":"food","🥠":"food","🍟":"food","🥛":"drink","🍇":"food","🍏":"food","🥗":"food","🍔":"food","🌶️":"food","🍨":"food","🥝":"food","🔶":"food","🍋":"food","🍋‍🟩":"food","🍖":"body food","🍈":"food","🌌":"drink","🪺":"food","🩱":"food sport","📙":"food school","🟠":"food","🟧":"food","🥞":"food party","🍑":"food","🥧":"food","🍍":"food","🍕":"food","🍿":"food","🍲":"food","🥔":"food","🧩":"food game","🍎":"food","🍙":"food sport","🍘":"food","🍠":"food","🥪":"food","🥘":"food","🌾":"food","🍰":"food party","🔸":"food","🍦":"food","🍜":"angry animal drink","🍓":"food","🥙":"food","🍣":"food","🌮":"food","🧑‍🏫":"drink","🫖":"drink","🍅":"food","🍹":"drink","🦄":"animal food","🧇":"food","🍷":"drink","🥇":"sport","🥈":"sport","🥉":"sport","🇧🇳":"sport","🇧🇮":"sport","🧑‍🩰":"sport","🩰":"clothes sport","🎈":"party sport","🗳️":"sport","📊":"money work","⚾":"sport","🏀":"sport","🎳":"animal sport","📷":"tech","📸":"tech","📉":"money work","📈":"money work","💹":"money work","♟️":"animal game","🎊":"party sport","🏏":"game sport","🔮":"sad sport","🥁":"music","🎲":"game","🎸":"music","🎧":"music tech","⛸️":"sport","🕹️":"game happy","🪘":"music","🥋":"sport","🎤":"music tech","🎖️":"sport","🪩":"sport","🎥":"tech","🎹":"music tech","🎵":"music","🎶":"music","🎼":"music","🛢️":"music","🎉":"party","🛂":"sport travel","🎱":"game sport","🛼":"sport","🎽":"clothes sport","👟":"clothes sport","🛹":"sport","⛷️":"sport","🎿":"sport","⚽":"sport","🥎":"sport","💬":"party sport","🚙":"sport","🏅":"sport","🎙️":"music tech","💭":"party sport","🖲️":"sport","🏆":"sport","🎺":"music","📹":"tech","🎮":"game","🎻":"music","🏐":"sport","🇦🇨":"travel","🇧🇻":"travel","🇻🇬":"travel","🇮🇨":"travel","🇧🇶":"travel","🇨🇽":"travel","🇨🇵":"travel","🇨🇨":"travel","🇨🇰":"travel","🇫🇰":"travel","🇫🇴":"travel","🈺":"travel work","🇲🇬":"travel","🇲🇭":"travel","🇳🇮":"travel","🇳🇫":"travel","🇲🇵":"travel","🇵🇳":"travel","🇸🇧":"travel","🇹🇨":"travel","🇺🇲":"travel","🇻🇮":"travel","🚡":"travel","✈️":"travel","🛬":"travel","🛫":"travel","🏖️":"travel weather","🚲":"sport travel","🏗️":"work","🚌":"travel","🚏":"travel","👤":"travel","👥":"travel","🗃️":"travel work","📇":"travel","🗂️":"travel","🎏":"travel","🪚":"travel work","🎪":"travel","💳":"money travel","🚚":"travel","🏝️":"travel","🖋️":"work","🚁":"travel","🏨":"travel","🏩":"love travel","🗾":"travel","🚇":"travel","🚐":"travel","🛥️":"travel","🛵":"travel","🏍️":"travel","🦼":"travel","🛣️":"travel","⛰️":"nature","🚠":"nature","🚞":"nature","🚳":"sport travel","🏢":"work","🚍":"travel","🚖":"travel","🛳️":"travel","🛻":"travel","🪧":"travel","🛐":"travel","🏎️":"travel","🚃":"travel","🪐":"clothes love space travel","🚀":"space travel","⛵":"travel","🧣":"clothes travel","🚢":"travel","🛒":"travel","🛩️":"travel","🚤":"travel","🚉":"travel","🚕":"travel","⛺":"travel","🚊":"travel","🚋":"travel","🚎":"travel","🗺️":"travel","🇦🇽":"travel","🇦🇶":"animal","🇦🇬":"animal","🇹🇫":"animal","♊":"money","🏣":"work","🇰🇮":"animal","🇸🇮":"love","🇹🇹":"clothes","💤":"sleepy","🧮":"school","🪗":"music","🩹":"sick","👽":"scared space","👾":"scared space","🐜":"animal","📶":"animal tech","🧑‍🚀":"space","🚗":"tech","🪓":"weapon","🎒":"school","🏸":"sport","🥯":"clothes","🛄":"clothes","🪕":"music","🏦":"money","🦇":"animal","🛁":"animal","🔋":"animal tech","🛏️":"sleepy","🪲":"animal","🧃":"angry","👙":"clothes","🌼":"nature","📘":"school","💣":"weapon","🦴":"body","🔖":"school","📑":"school","📚":"school work","🍾":"drink","🥣":"animal","🥊":"clothes love sport","💼":"work","🧈":"food","🦋":"animal food","📅":"time work","🐪":"animal","🍒":"food","🐔":"animal","🎬":"hand","📋":"work","📕":"school","🌂":"weather","👝":"clothes","🧥":"clothes","🪙":"money","☄️":"space","💽":"tech","🚧":"work","🦀":"animal","🦗":"sport","🥐":"animal","👑":"clothes","🥤":"drink","🗡️":"weapon","🦌":"animal","🖥️":"tech","🤿":"sick","💫":"sick","🐉":"animal","👗":"clothes","🦆":"animal","🥟":"food","🦅":"animal","🕗":"time","🔌":"tech","🐘":"animal","🕚":"time","🏑":"sport","🗄️":"work","📁":"work","🕔":"time","🥿":"clothes","💾":"tech","🌫️":"weather","🌁":"weather","🍴":"weapon","🍽️":"weapon","🕓":"time","🍤":"angry","💎":"money","👻":"scared","🦒":"animal","👓":"clothes drink","🧤":"clothes love","🐐":"animal","👺":"scared","🎓":"school","📗":"school","🔨":"work","⚒️":"work","🛠️":"work","🐹":"animal","🪉":"music","🐣":"clothes","🦔":"animal","👠":"clothes","🍯":"food","🐝":"animal food","☕":"angry","♨️":"clothes love","⌛":"drink time","⏳":"drink time","💯":"hand","🏒":"sport","🫵":"hand","☝️":"hand","🎃":"animal","⌨️":"tech","👘":"clothes","💏":"love","💋":"love","🔪":"weapon","🪁":"game","🐨":"animal","🥼":"clothes","🐞":"animal","💻":"tech","🛅":"travel","🖇️":"work","🦙":"animal","🔏":"work","🧴":"drink","🤟":"love","🪫":"animal tech","🧳":"travel","🫁":"body","🔍":"drink","🔎":"drink","🀄":"animal","🧉":"drink","📣":"tech","📝":"work","🔬":"school","📱":"tech","📴":"tech","🫌":"animal food","💰":"clothes money","💸":"money","👄":"body","🪆":"game","🕘":"time","📓":"music school","📔":"music school","🐙":"animal","👹":"scared","🚘":"tech","🕐":"time","📖":"school work","📂":"work","💿":"tech","🦦":"animal","🦉":"animal","🐼":"animal","📎":"work","🐾":"animal","🖊️":"work","✏️":"school work","💊":"sick","🪅":"game","🪠":"body","🏤":"work","🫗":"clothes love","🖨️":"tech","👛":"clothes","🐇":"animal","📻":"music","☢️":"music","🧾":"money","🏮":"animal","💍":"clothes love","🛟":"clothes love","🤖":"tech","🤣":"funny happy","🐓":"animal","🌹":"love","🏵️":"love","🍶":"drink","🥻":"clothes","🛰️":"space tech","📡":"animal space tech","🎷":"music tech","🏫":"school","🌱":"nature","🕖":"time","🦈":"animal","🛡️":"weapon","🛍️":"clothes","🦐":"angry","🕕":"time","💀":"scared","🎰":"game","🦥":"animal game","🐍":"animal","🧦":"clothes","🎇":"party","🗓️":"time work","🗒️":"music","⏱️":"time","📏":"school","🚟":"work","💉":"clothes love sick","👕":"clothes","☎️":"tech","📞":"tech","🔭":"school space","📺":"tech","🕙":"time","🎾":"sport","🌡️":"sick weather","🩴":"clothes","🕒":"time","⏲️":"time","🦷":"body","🪥":"body","🎩":"clothes","🌪️":"weather","📐":"school","🪊":"body","🌷":"nature","🥃":"drink","🐢":"animal","🕛":"time","🐫":"animal","🕑":"time","☂️":"weather","⛱️":"weather","🌋":"nature","⌚":"time","🎁":"party","🔧":"work","🪀":"game","🦓":"animal","🆒":"cool","🇪🇺":"money","🇸🇯":"money","🔃":"time","🔄":"time","⚔️":"weapon","💵":"money music","💶":"money music","💲":"money","💌":"love","📲":"tech","🚯":"clothes love","📵":"tech","💷":"money music","🔘":"music","🔻":"hand","🔺":"hand","☠️":"body scared","💴":"money music","🏴":"flag","🏁":"flag","📪":"flag","📫":"flag hand","🎌":"flag","⛳":"flag","📭":"flag work","📬":"flag hand work","🏴‍☠️":"flag","🏳️‍🌈":"flag nature weather","🏳️‍⚧️":"flag","🚩":"flag","🏳️":"flag"};

/* Familiar Discord/Slack shortcodes (:joy:, :sob:, :pray:). Generated, so
   don't hand-edit this one — put your own names in YC_EMOJI_CUSTOM below,
   which overrides it. Emoji whose real name is already the familiar one
   (skull, eyes, fire) aren't listed because they need no alias. */
const YC_EMOJI_ALIASES = {"😠":"angry","👿":"imp","😧":"anguished","😰":"cold_sweat","😲":"astonished","😁":"grin","🐱":"cat","😹":"joy_cat","😼":"smirk_cat","😖":"confounded","😕":"confused","🐮":"cow","😿":"crying_cat_face","😢":"cry","😞":"disappointed","🐶":"dog","😓":"sweat","😡":"pout rage","😑":"expressionless","😘":"kissing_heart","😋":"yum","😱":"scream","🤮":"vomiting_face","😵":"dizzy_face knocked_out_face","🤭":"hand_over_mouth","😷":"mask","🧐":"monocle_face","😮":"open_mouth","🤨":"raised_eyebrow","🙄":"roll_eyes","😤":"triumph","🤬":"cursing_face","😂":"joy","😛":"stuck_out_tongue","😶":"no_mouth","😨":"fearful","🌛":"first_quarter_moon_with_face","😳":"flushed","🙏":"pray","☹️":"white_frowning_face","😦":"frowning","🌝":"full_moon_with_face","😬":"grimacing","😺":"smiley_cat","😸":"smile_cat","😀":"grinning","😃":"smiley","😄":"smile","😅":"sweat_smile","😆":"laughing satisfied","🙉":"hear_no_evil","🐴":"horse","😯":"hushed","😗":"kissing","😚":"kissing_closed_eyes","😙":"kissing_smiling_eyes","🌜":"last_quarter_moon_with_face","😭":"sob","🙇‍♂️":"bowing_man","🙍‍♂️":"frowning_man","🙅‍♂️":"ng_man no_good_man","🙆‍♂️":"ok_man","🙎‍♂️":"pouting_man","🙋‍♂️":"raising_hand_man","🐭":"mouse","🌚":"new_moon_with_face","😔":"pensive","😣":"persevere","🙇":"bow","🤦":"facepalm","🙍":"frowning_person","🙅":"no_good","🙆":"ok_person","🙎":"pouting_face person_with_pouting_face","🙋":"raising_hand","🐷":"pig","🐰":"rabbit","🙌":"raised_hands","😌":"relieved","😥":"disappointed_relieved","🙈":"see_no_evil","😴":"sleeping","😪":"sleepy","😻":"heart_eyes_cat","☺️":"relaxed","😇":"innocent","😍":"heart_eyes","🥰":"smiling_face_with_three_hearts","😈":"smiling_imp","🤗":"hugs hugging_face","😊":"blush","😎":"sunglasses","😏":"smirk","🙊":"speak_no_evil","😝":"stuck_out_tongue_closed_eyes","🤔":"thinking","🐯":"tiger","😒":"unamused","🙀":"scream_cat","😩":"weary","🌬️":"wind_blowing_face","😉":"wink","😜":"stuck_out_tongue_winking_eye","🙇‍♀️":"bowing_woman","🙍‍♀️":"frowning_woman","🙅‍♀️":"ng_woman no_good_woman","🙆‍♀️":"ok_woman","🙎‍♀️":"pouting_woman","🙋‍♀️":"raising_hand_woman","😟":"worried","🇦🇲":"flag_for_armenia","🇰🇾":"flag_for_cayman_islands","🇩🇪":"de flag_for_germany","🇭🇲":"heard_mcdonald_islands flag_for_heard_mcdonald_islands","🇮🇲":"flag_for_isle_of_man","🇴🇲":"flag_for_oman","🇷🇴":"flag_for_romania","🎅":"santa","🇬🇧":"gb uk flag_for_united_kingdom","🏈":"football","👼":"angel","👇":"point_down","👈":"point_left","👉":"point_right","👆":"point_up_2","💓":"heartbeat","🎯":"dart","👏":"clap","🍻":"beers","🍳":"egg fried_egg","🌽":"corn","👁️‍🗨️":"eye_speech_bubble","🐥":"hatched_chick","💗":"heartpulse","🖐️":"raised_hand_with_fingers_splayed","❣️":"heavy_heart_exclamation heavy_heart_exclamation_mark_ornament","♥️":"hearts","💘":"cupid","💝":"gift_heart","👨‍❤️‍💋‍👨":"couplekiss_man_man","👩‍❤️‍💋‍👨":"couplekiss_man_woman","👩‍❤️‍💋‍👩":"couplekiss_woman_woman","🤛":"fist_left","👨‍🦲":"bald_man","🚴‍♂️":"biking_man","👱‍♂️":"blond_haired_man","⛹️‍♂️":"basketball_man bouncing_ball_man","🧗‍♂️":"climbing_man","👷‍♂️":"construction_worker_man","👨‍🦱":"curly_haired_man","🕵️‍♂️":"male_detective","🧝‍♂️":"elf_man","🧚‍♂️":"fairy_man","🧞‍♂️":"genie_man","💇‍♂️":"haircut_man","💆‍♂️":"massage_man","🏌️‍♂️":"golfing_man","💂‍♂️":"guardsman","🧘‍♂️":"lotus_position_man","🧖‍♂️":"sauna_man","🧎‍♂️":"kneeling_man","🏋️‍♂️":"weight_lifting_man","🧙‍♂️":"mage_man","🚵‍♂️":"mountain_biking_man","👮‍♂️":"policeman","👨‍🦰":"red_haired_man","🚣‍♂️":"rowing_man","🏃‍♂️":"running_man","🧍‍♂️":"standing_man","🦸‍♂️":"superhero_man","🦹‍♂️":"supervillain_man","🏄‍♂️":"surfing_man","🏊‍♂️":"swimming_man","💁‍♂️":"sassy_man tipping_hand_man","🧛‍♂️":"vampire_man","🚶‍♂️":"walking_man","👳‍♂️":"man_with_turban","👨‍🦳":"white_haired_man","👨‍🦯":"man_with_probing_cane","🧟‍♂️":"zombie_man","👞":"shoe mans_shoe","👬":"two_men_holding_hands","👯‍♂️":"dancing_men","🖕":"fu reversed_hand_with_middle_finger_extended","👴":"older_man","👵":"older_woman","🧓":"older_adult","👊":"punch facepunch fist_oncoming","👯":"dancers","🤼":"wrestling","🧑":"adult","🧔":"bearded_person","🚴":"bicyclist","👱":"blond_haired_person person_with_blond_hair","⛹️":"person_with_ball bouncing_ball_person","🤸":"cartwheeling","🧗":"climbing","💇":"haircut","💆":"massage","🏌️":"golfer golfing","🛌":"sleeping_bed sleeping_accommodation","🧘":"lotus_position","🧖":"sauna_person","🕴️":"business_suit_levitating man_in_business_suit_levitating","🤹":"juggling_person","🧎":"kneeling_person","🏋️":"weight_lifter weight_lifting","🚵":"mountain_bicyclist","🤾":"handball_person","🤽":"water_polo","🚣":"rowboat","🏃":"runner running","🤷":"shrug","🧍":"standing_person","🏄":"surfer","🏊":"swimmer","🛀":"bath","💁":"tipping_hand_person information_desk_person","🚶":"walking","👳":"person_with_turban","👲":"man_with_gua_pi_mao","🧑‍🦯":"person_with_probing_cane","🚨":"rotating_light","👮":"cop","✊":"fist fist_raised","✋":"hand","❤️":"heart","⛑️":"rescue_worker_helmet rescue_workers_helmet helmet_with_white_cross","🤜":"fist_right","☃️":"snowman_with_snow","⛄":"snowman","🗣️":"speaking_head_in_silhouette","🍵":"tea","📆":"calendar","👎":"thumbsdown","👍":"thumbsup","👋":"wave","👫":"couple","👩‍🦲":"bald_woman","🚴‍♀️":"biking_woman","👱‍♀️":"blonde_woman blond_haired_woman","⛹️‍♀️":"basketball_woman bouncing_ball_woman","🧗‍♀️":"climbing_woman","👷‍♀️":"construction_worker_woman","👩‍🦱":"curly_haired_woman","💃":"dancer","🕵️‍♀️":"female_detective","🧝‍♀️":"elf_woman","🧚‍♀️":"fairy_woman","🧞‍♀️":"genie_woman","💇‍♀️":"haircut_woman","💆‍♀️":"massage_woman","🏌️‍♀️":"golfing_woman","💂‍♀️":"guardswoman","🧘‍♀️":"lotus_position_woman","🧖‍♀️":"sauna_woman","🧎‍♀️":"kneeling_woman","🏋️‍♀️":"weight_lifting_woman","🧙‍♀️":"mage_woman","🚵‍♀️":"mountain_biking_woman","👮‍♀️":"policewoman","👩‍🦰":"red_haired_woman","🚣‍♀️":"rowing_woman","🏃‍♀️":"running_woman","🧍‍♀️":"standing_woman","🦸‍♀️":"superhero_woman","🦹‍♀️":"supervillain_woman","🏄‍♀️":"surfing_woman","🏊‍♀️":"swimming_woman","💁‍♀️":"sassy_woman tipping_hand_woman","🧛‍♀️":"vampire_woman","🚶‍♀️":"walking_woman","👳‍♀️":"woman_with_turban","👩‍🦳":"white_haired_woman","👰‍♀️":"bride_with_veil","👩‍🦯":"woman_with_probing_cane","🧟‍♀️":"zombie_woman","👢":"boot womans_boot","👚":"womans_clothes","👒":"womans_hat","👡":"sandal womans_sandal","👭":"two_women_holding_hands","👯‍♀️":"dancing_women","🇧🇭":"flag_for_bahrain","🈸":"u7533","🇺🇦":"flag_for_ukraine","🐦‍⬛":"crow rook raven","🚅":"bullettrain_front","🐈":"cat2","⛈️":"thunder_cloud_and_rain","🖱️":"three_button_mouse","🐄":"cow2","🐕":"dog2","🔯":"six_pointed_star","✴️":"eight_pointed_black_star","🍥":"fish_cake","🎣":"fishing_pole_and_fish","🦊":"fox_face","🌎":"earth_americas","🌏":"earth_asia","🌍":"earth_africa","🌟":"star2","🚄":"bullettrain_side","🐎":"racehorse","🌭":"hotdog","🍃":"leaves","🦁":"lion_face","🎑":"rice_scene","🐁":"mouse2","🐖":"pig2","🌠":"stars","🏔️":"mountain_snow","🐳":"whale","☀️":"sunny","⛅":"partly_sunny","🌥️":"white_sun_behind_cloud","🌦️":"white_sun_behind_cloud_with_rain","🌤️":"white_sun_with_small_cloud","🕶️":"dark_sunglasses","🌇":"city_sunrise","🐅":"tiger2","🚆":"train2","☔":"umbrella","🚾":"wc","🔫":"gun","🌊":"ocean","🌔":"moon","🐋":"whale2","🇬🇸":"flag_for_south_georgia_south_sandwich_islands","🇵🇲":"flag_for_st_pierre_miquelon","🍺":"beer","🎂":"birthday","🧀":"cheese","🍸":"cocktail","🍚":"rice","🍛":"curry","🥚":"egg2","🍟":"fries","🥛":"milk_glass","🍲":"stew","🧩":"jigsaw","🍎":"apple","🍠":"sweet_potato","🌾":"ear_of_rice","🍰":"cake","🍦":"icecream","🍜":"ramen","🦄":"unicorn_face","🇧🇳":"flag_for_brunei","🇧🇮":"flag_for_burundi","🇲🇶":"flag_for_martinique","🇸🇽":"flag_for_sint_maarten","🇧🇱":"st_barthelemy flag_for_st_barth_lemy","🇲🇫":"flag_for_st_martin","🎟️":"tickets","🎨":"art","🗳️":"ballot_box","📸":"camera_flash","📉":"chart_with_downwards_trend","📈":"chart_with_upwards_trend","💹":"chart","🏏":"cricket_bat_and_ball","🎞️":"film_strip","🎧":"headphones","🎖️":"medal_military","🎶":"notes","🖌️":"lower_left_paintbrush","🎉":"tada","🎱":"8ball","🎽":"running_shirt_with_sash","👟":"athletic_shoe","🎿":"ski","⚽":"soccer","🚙":"blue_car","🏅":"medal_sports","📼":"vhs","🇦🇨":"flag_for_ascension_island","🇧🇻":"flag_for_bouvet_island","🇻🇬":"flag_for_british_virgin_islands","🇮🇨":"flag_for_canary_islands","🇧🇶":"flag_for_caribbean_netherlands","🇨🇽":"flag_for_christmas_island","🇨🇵":"flag_for_clipperton_island","🇨🇨":"cocos_islands flag_for_cocos_islands","🇨🇰":"flag_for_cook_islands","🇫🇰":"flag_for_falkland_islands","🇫🇴":"flag_for_faroe_islands","🈺":"u55b6","🇲🇬":"flag_for_madagascar","🇲🇭":"flag_for_marshall_islands","🇳🇮":"flag_for_nicaragua","🇳🇫":"flag_for_norfolk_island","🇲🇵":"flag_for_northern_mariana_islands","🇵🇳":"flag_for_pitcairn_islands","🇸🇧":"flag_for_solomon_islands","🇹🇨":"flag_for_turks_caicos_islands","🇺🇲":"us_outlying_islands flag_for_u_s_outlying_islands","🇻🇮":"us_virgin_islands flag_for_u_s_virgin_islands","🇻🇦":"flag_for_vatican_city","🛬":"flight_arrival airplane_arriving","🛫":"flight_departure","🏖️":"beach_umbrella","🚲":"bike","🚏":"busstop","🎏":"flags","🏰":"european_castle","🌆":"city_sunset","🚚":"truck","🏚️":"derelict_house_building","🖋️":"lower_left_fountain_pen","🏘️":"house_buildings","🗾":"japan","🏍️":"racing_motorcycle","🏢":"office","⛵":"boat","🚋":"train","🇦🇽":"aland_islands flag_for_land_islands","🇦🇫":"flag_for_afghanistan","🇦🇱":"flag_for_albania","🇩🇿":"flag_for_algeria","🇦🇸":"flag_for_american_samoa","🇦🇩":"flag_for_andorra","🇦🇴":"flag_for_angola","🇦🇮":"flag_for_anguilla","🇦🇶":"flag_for_antarctica","🇦🇬":"flag_for_antigua_barbuda","🇦🇷":"flag_for_argentina","🇦🇼":"flag_for_aruba","🇦🇺":"flag_for_australia","🇦🇹":"flag_for_austria","🇦🇿":"flag_for_azerbaijan","🇧🇸":"flag_for_bahamas","🇧🇩":"flag_for_bangladesh","🇧🇧":"flag_for_barbados","🇧🇾":"flag_for_belarus","🇧🇪":"flag_for_belgium","🇧🇿":"flag_for_belize","🇧🇯":"flag_for_benin","🇧🇲":"flag_for_bermuda","🇧🇹":"flag_for_bhutan","🇧🇴":"flag_for_bolivia","🇧🇦":"flag_for_bosnia_herzegovina","🇧🇼":"flag_for_botswana","🇧🇷":"flag_for_brazil","🇮🇴":"flag_for_british_indian_ocean_territory","🇧🇬":"flag_for_bulgaria","🇧🇫":"flag_for_burkina_faso","🇰🇭":"flag_for_cambodia","🇨🇲":"flag_for_cameroon","🇨🇦":"flag_for_canada","🇨🇻":"flag_for_cape_verde","🇨🇫":"flag_for_central_african_republic","🇪🇦":"flag_for_ceuta_melilla","🇹🇩":"flag_for_chad","🇨🇱":"flag_for_chile","🇨🇳":"cn flag_for_china","🇨🇴":"flag_for_colombia","🇰🇲":"flag_for_comoros","🇨🇬":"flag_for_congo_brazzaville","🇨🇩":"flag_for_congo_kinshasa","🇨🇷":"flag_for_costa_rica","🇭🇷":"flag_for_croatia","🇨🇺":"flag_for_cuba","🇨🇼":"curacao flag_for_cura_ao","🇨🇾":"flag_for_cyprus","🇨🇿":"czech_republic flag_for_czech_republic","🇨🇮":"cote_divoire flag_for_c_te_d_ivoire","🇩🇰":"flag_for_denmark","🇩🇬":"flag_for_diego_garcia","🇩🇯":"flag_for_djibouti","🇩🇲":"flag_for_dominica","🇩🇴":"flag_for_dominican_republic","🇪🇨":"flag_for_ecuador","🇪🇬":"flag_for_egypt","🇸🇻":"flag_for_el_salvador","🇬🇶":"flag_for_equatorial_guinea","🇪🇷":"flag_for_eritrea","🇪🇪":"flag_for_estonia","🇸🇿":"swaziland flag_for_swaziland","🇪🇹":"flag_for_ethiopia","🇫🇯":"flag_for_fiji","🇫🇮":"flag_for_finland","🇫🇷":"fr flag_for_france","🇬🇫":"flag_for_french_guiana","🇵🇫":"flag_for_french_polynesia","🇹🇫":"french_southern_territories flag_for_french_southern_territories","🇬🇦":"flag_for_gabon","🇬🇲":"flag_for_gambia","🇬🇪":"flag_for_georgia","🇬🇭":"flag_for_ghana","🇬🇮":"flag_for_gibraltar","🇬🇷":"flag_for_greece","🇬🇱":"flag_for_greenland","🇬🇩":"flag_for_grenada","🇬🇵":"flag_for_guadeloupe","🇬🇺":"flag_for_guam","🇬🇹":"flag_for_guatemala","🇬🇬":"flag_for_guernsey","🇬🇳":"flag_for_guinea","🇬🇼":"flag_for_guinea_bissau","🇬🇾":"flag_for_guyana","🇭🇹":"flag_for_haiti","🇭🇳":"flag_for_honduras","🇭🇰":"hong_kong flag_for_hong_kong","🇭🇺":"flag_for_hungary","🇮🇸":"flag_for_iceland","🇮🇳":"flag_for_india","🇮🇩":"flag_for_indonesia","🇮🇷":"flag_for_iran","🇮🇶":"flag_for_iraq","🇮🇪":"flag_for_ireland","🇮🇱":"flag_for_israel","🇮🇹":"it flag_for_italy","🇯🇲":"flag_for_jamaica","🇯🇵":"jp flag_for_japan","🎎":"dolls","🏣":"post_office","🇯🇪":"flag_for_jersey","🇯🇴":"flag_for_jordan","🇰🇿":"flag_for_kazakhstan","🇰🇪":"flag_for_kenya","🇰🇮":"flag_for_kiribati","🇽🇰":"flag_for_kosovo","🇰🇼":"flag_for_kuwait","🇰🇬":"flag_for_kyrgyzstan","🇱🇦":"flag_for_laos","🇱🇻":"flag_for_latvia","🇱🇧":"flag_for_lebanon","🇱🇸":"flag_for_lesotho","🇱🇷":"flag_for_liberia","🇱🇾":"flag_for_libya","🇱🇮":"flag_for_liechtenstein","🇱🇹":"flag_for_lithuania","🇱🇺":"flag_for_luxembourg","🇲🇴":"macau flag_for_macau","🇲🇼":"flag_for_malawi","🇲🇾":"flag_for_malaysia","🇲🇻":"flag_for_maldives","🇲🇱":"flag_for_mali","🇲🇹":"flag_for_malta","🇲🇷":"flag_for_mauritania","🇲🇺":"flag_for_mauritius","🇾🇹":"flag_for_mayotte","🇲🇽":"flag_for_mexico","🇫🇲":"flag_for_micronesia","🇲🇩":"flag_for_moldova","🇲🇨":"flag_for_monaco","🇲🇳":"flag_for_mongolia","🇲🇪":"flag_for_montenegro","🇲🇸":"flag_for_montserrat","🇲🇦":"flag_for_morocco","🇲🇿":"flag_for_mozambique","🇲🇲":"myanmar flag_for_myanmar","🇳🇦":"flag_for_namibia","🇳🇷":"flag_for_nauru","🇳🇵":"flag_for_nepal","🇳🇱":"flag_for_netherlands","🇳🇨":"flag_for_new_caledonia","🇳🇿":"flag_for_new_zealand","🇳🇪":"flag_for_niger","🇳🇬":"flag_for_nigeria","🇳🇺":"flag_for_niue","🇰🇵":"flag_for_north_korea","🇲🇰":"macedonia flag_for_macedonia","🇳🇴":"flag_for_norway","🇵🇰":"flag_for_pakistan","🇵🇼":"flag_for_palau","🇵🇸":"flag_for_palestinian_territories","🇵🇦":"flag_for_panama","🇵🇬":"flag_for_papua_new_guinea","🇵🇾":"flag_for_paraguay","🇵🇪":"flag_for_peru","🇵🇭":"flag_for_philippines","🇵🇱":"flag_for_poland","🇵🇹":"flag_for_portugal","🇵🇷":"flag_for_puerto_rico","🇶🇦":"flag_for_qatar","🇷🇺":"ru flag_for_russia","🇷🇼":"flag_for_rwanda","🇷🇪":"reunion flag_for_r_union","🇼🇸":"flag_for_samoa","🇸🇲":"flag_for_san_marino","🇨🇶":"flag_for_sark","🇸🇦":"flag_for_saudi_arabia","♏":"scorpius","🇸🇳":"flag_for_senegal","🇷🇸":"flag_for_serbia","🇸🇨":"flag_for_seychelles","🇸🇱":"flag_for_sierra_leone","🇸🇬":"flag_for_singapore","🇸🇰":"flag_for_slovakia","🇸🇮":"flag_for_slovenia","🇸🇴":"flag_for_somalia","🇿🇦":"flag_for_south_africa","🇰🇷":"kr flag_for_south_korea","🇸🇸":"flag_for_south_sudan","🇪🇸":"es flag_for_spain","🇱🇰":"flag_for_sri_lanka","🇸🇭":"st_helena flag_for_st_helena","🇰🇳":"flag_for_st_kitts_nevis","🇱🇨":"flag_for_st_lucia","🇻🇨":"flag_for_st_vincent_grenadines","🇸🇩":"flag_for_sudan","🇸🇷":"flag_for_suriname","🇸🇪":"flag_for_sweden","🇨🇭":"flag_for_switzerland","🇸🇾":"flag_for_syria","🇸🇹":"sao_tome_principe flag_for_s_o_tom_pr_ncipe","🇹🇼":"flag_for_taiwan","🇹🇯":"flag_for_tajikistan","🇹🇿":"flag_for_tanzania","🇹🇭":"flag_for_thailand","🇹🇱":"flag_for_timor_leste","🇹🇬":"flag_for_togo","🇹🇰":"flag_for_tokelau","🇹🇴":"flag_for_tonga","🇹🇹":"flag_for_trinidad_tobago","🇹🇦":"flag_for_tristan_da_cunha","🇹🇳":"flag_for_tunisia","🇹🇲":"flag_for_turkmenistan","🇹🇻":"flag_for_tuvalu","🇹🇷":"tr turkey flag_for_turkey","🇺🇬":"flag_for_uganda","🇦🇪":"flag_for_united_arab_emirates","🇺🇸":"us flag_for_united_states","🇺🇾":"flag_for_uruguay","🇺🇿":"flag_for_uzbekistan","🇻🇺":"flag_for_vanuatu","🇻🇪":"flag_for_venezuela","🇻🇳":"flag_for_vietnam","🇼🇫":"flag_for_wallis_futuna","🇪🇭":"flag_for_western_sahara","🇾🇪":"flag_for_yemen","🇿🇲":"flag_for_zambia","🇿🇼":"flag_for_zimbabwe","👾":"space_invader","📶":"signal_strength","🚗":"car red_car","🎒":"school_satchel","🏸":"badminton_racquet_and_shuttlecock","⚖️":"scales","💈":"barber","🔕":"no_bell","🍱":"bento","☣️":"biohazard_sign","🍾":"champagne","🧱":"bricks","🩲":"swim_brief","📅":"date","🐪":"dromedary_camel","🚬":"smoking","🗜️":"compression","🎬":"clapper","♣️":"clubs","👝":"pouch","💥":"boom","💽":"minidisc","🖍️":"lower_left_crayon","🗡️":"dagger_knife","💨":"dash","🕵️":"sleuth_or_spy","➗":"heavy_division_sign","🐬":"flipper","➿":"loop","🕊️":"dove_of_peace","📧":"email","🕣":"clock830","🕗":"clock8 eight_oclock","🕦":"clock1130","🕚":"clock11 eleven_oclock","🐑":"sheep","📠":"fax","🏑":"field_hockey_stick_and_ball","🕠":"clock530","🕔":"clock5 five_oclock","💪":"muscle","🍽️":"plate_with_cutlery","🕟":"clock430","🕓":"clock4 four_oclock","🖼️":"frame_with_picture","⛽":"fuelpump","💎":"gem","👓":"eyeglasses","👺":"japanese_goblin","🦍":"harambe","🎓":"mortar_board","👠":"high_heel","⚡":"zap","🐝":"bee","🚥":"traffic_light","☕":"coffee","♨️":"hotsprings","⌛":"hourglass","⏳":"hourglass_flowing_sand","💯":"100","🧊":"ice_cube","🏒":"ice_hockey_stick_and_puck","☝️":"point_up","ℹ️":"information_source","🃏":"black_joker","#️⃣":"hash","*️⃣":"asterisk","0️⃣":"zero","1️⃣":"one","🔟":"ten keycap_ten","2️⃣":"two","3️⃣":"three","4️⃣":"four","5️⃣":"five","6️⃣":"six","7️⃣":"seven","8️⃣":"eight","9️⃣":"nine","💏":"couplekiss","💋":"kiss","🔪":"hocho knife","🐞":"beetle","💻":"computer","💡":"bulb","🖇️":"paperclips","🔒":"lock","🔐":"closed_lock_with_key","🔏":"lock_with_ink_pen","🚂":"steam_locomotive","🔍":"mag","🔎":"mag_right","🀄":"mahjong","📣":"mega","📝":"pencil","🕎":"menorah_with_nine_branches","🚹":"mens mens_room","➖":"heavy_minus_sign","🗿":"moyai","📱":"iphone","💰":"moneybag","👄":"lips","✖️":"heavy_multiplication_x","🔇":"mute","💅":"nail_care","🕤":"clock930","🕘":"clock9 nine_oclock","👹":"japanese_ogre","🕉️":"om_symbol","🕜":"clock130","🕐":"clock1 one_oclock","📖":"book","💿":"cd","🐼":"panda_face","🐾":"feet","🖊️":"lower_left_ballpoint_pen","✏️":"pencil2","💩":"poop shit hankey","🎍":"bamboo","🏓":"table_tennis_paddle_and_ball","🪅":"pinata","➕":"heavy_plus_sign","🏤":"european_post_office","🐇":"rabbit2","☢️":"radioactive_sign","🏮":"lantern izakaya_lantern","🤖":"robot_face","🗞️":"newspaper_roll","🤣":"rofl","🛰️":"artificial_satellite","📡":"satellite","🕢":"clock730","🕖":"clock7 seven_oclock","🛍️":"shopping","🕡":"clock630","🕕":"clock6 six_oclock","♠️":"spades","🔊":"loud_sound","🔈":"speaker","🔉":"sound","🗓️":"spiral_calendar_pad","🗒️":"spiral_note_pad","🐚":"shell","💦":"sweat_drops","👕":"shirt tshirt","🍊":"orange mandarin","☎️":"phone","📺":"tv","🕥":"clock1030","🕙":"clock10 ten_oclock","🕞":"clock330","🕒":"clock3 three_oclock","🎩":"tophat","🌪️":"cloud_with_tornado","🔱":"trident","🕧":"clock1230","🕛":"clock12 twelve_oclock","🐫":"camel","🕝":"clock230","🕑":"clock2 two_oclock","☂️":"open_umbrella","⛱️":"parasol_on_ground","🔓":"unlock","🖖":"raised_hand_with_part_between_middle_and_ring_fingers","🦯":"probing_cane","🚺":"womens womens_room","🎁":"gift","🆎":"ab","🏧":"atm","🔙":"back","🆑":"cl","🆒":"cool","🔚":"end","🇪🇺":"eu flag_for_european_union","🆓":"free","🆔":"id","🉑":"accept","🉐":"ideograph_advantage","㊗️":"congratulations","🈹":"u5272","🈚":"u7121","🈁":"koko","🈷️":"u6708","🈵":"u6e80","🈶":"u6709","🈴":"u5408","🈲":"u7981","🈯":"u6307","㊙️":"secret","🈂️":"sa","🔰":"beginner","🈳":"u7a7a","🆕":"new","🆖":"ng","🆗":"ok","🔛":"on","🅾️":"o2","🅿️":"parking","🔜":"soon","🆘":"sos","🇸🇯":"flag_for_svalbard_jan_mayen","🔝":"top","🆙":"up","🆚":"vs","💢":"anger","🔵":"large_blue_circle","🔆":"high_brightness","☑️":"ballot_box_with_check","✔️":"heavy_check_mark","✅":"white_check_mark","🔃":"arrows_clockwise","🔄":"arrows_counterclockwise","❎":"negative_squared_cross_mark","♦️":"diamonds","💠":"diamond_shape_with_a_dot_inside","🔅":"low_brightness","💵":"dollar","‼️":"bangbang","↙️":"arrow_lower_left","↘️":"arrow_lower_right","⬇️":"arrow_down","🔽":"arrow_down_small","⏏️":"eject_symbol","💶":"euro","⁉️":"interrobang","⏩":"fast_forward","⏬":"arrow_double_down","⏪":"rewind","⏫":"arrow_double_up","🔤":"abc","🔡":"abcd","🔠":"capital_abcd","🔢":"1234","🔣":"symbols","⏮️":"previous_track_button black_left_pointing_double_triangle_with_vertical_bar","⬅️":"arrow_left","↪️":"arrow_right_hook","🚮":"put_litter_in_its_place","📲":"calling","⏭️":"black_right_pointing_double_triangle_with_vertical_bar","🚯":"do_not_litter","🔞":"underage","⏸️":"double_vertical_bar","▶️":"arrow_forward","⏯️":"black_right_pointing_triangle_with_double_vertical_bar","💷":"pound","🚫":"no_entry_sign","⏺️":"black_circle_for_record","♻️":"recycle","❗":"exclamation heavy_exclamation_mark","❓":"question","🔻":"small_red_triangle_down","🔺":"small_red_triangle","🔁":"repeat","🔂":"repeat_one","◀️":"arrow_backward","➡️":"arrow_right","⤵️":"arrow_heading_down","↩️":"leftwards_arrow_with_hook","⤴️":"arrow_heading_up","🔀":"twisted_rightwards_arrows","🤘":"metal","⏹️":"black_square_for_stop","™️":"tm","↕️":"arrow_up_down","↖️":"arrow_upper_left","↗️":"arrow_upper_right","⬆️":"arrow_up","🔼":"arrow_up_small","♿":"wheelchair","❕":"grey_exclamation","❔":"grey_question","💴":"yen","🏴":"waving_black_flag","🏁":"checkered_flag","📪":"mailbox_closed","📫":"mailbox","⛳":"golf","📭":"mailbox_with_no_mail","📬":"mailbox_with_mail","🚩":"triangular_flag_on_post","🏳️":"waving_white_flag"};

/* Your own names. Anything here beats the alias table above.
   Key is the emoji. Value is "newname" or "newname extra search words" —
   the first word becomes the :shortcode:, the rest only affect search:
       "\u{1FAE9}": "eyebags tired exhausted",
   Every original name keeps working either way. */
const YC_EMOJI_CUSTOM = {
};

const YC_EMOJI_RAW = {"smileys": "😠 angry face|👿 angry face with horns|😧 anguished face|😰 anxious face with sweat|😲 astonished face|😁 beaming face with smiling eyes|🐱 cat face|😹 cat with tears of joy|😼 cat with wry smile|🤡 clown face|🥶 cold face|😖 confounded face|😕 confused face|🐮 cow face|🤠 cowboy hat face|🫫 cracking face|😿 crying cat|😢 crying face|😞 disappointed face|🥸 disguised face|🫪 distorted face|🐶 dog face|🫥 dotted line face|😓 downcast face with sweat|🐲 dragon face|🤤 drooling face|😡 enraged face|😑 expressionless face|😘 face blowing a kiss|😮‍💨 face exhaling|🥹 face holding back tears|😶‍🌫️ face in clouds|😋 face savoring food|😱 face screaming in fear|🤮 face vomiting|🫩 face with bags under eyes|😵 face with crossed-out eyes|🫤 face with diagonal mouth|🤭 face with hand over mouth|🤕 face with head-bandage|😷 face with medical mask|🧐 face with monocle|🫢 face with open eyes and hand over mouth|😮 face with open mouth|🫣 face with peeking eye|🤨 face with raised eyebrow|🙄 face with rolling eyes|😵‍💫 face with spiral eyes|😤 face with steam from nose|🤬 face with symbols on mouth|😂 face with tears of joy|🤒 face with thermometer|😛 face with tongue|😶 face without mouth|😨 fearful face|🌛 first quarter moon face|😳 flushed face|🙏 folded hands|☹️ frowning face|😦 frowning face with open mouth|🌝 full moon face|😬 grimacing face|😺 grinning cat|😸 grinning cat with smiling eyes|😀 grinning face|😃 grinning face with big eyes|😄 grinning face with smiling eyes|😅 grinning face with sweat|😆 grinning squinting face|🙂‍↔️ head shaking horizontally|🙂‍↕️ head shaking vertically|🙉 hear-no-evil monkey|🐴 horse face|🥵 hot face|😯 hushed face|😽 kissing cat|😗 kissing face|😚 kissing face with closed eyes|😙 kissing face with smiling eyes|🌜 last quarter moon face|😭 loudly crying face|🤥 lying face|🙇‍♂️ man bowing|🤦‍♂️ man facepalming|🙍‍♂️ man frowning|🙅‍♂️ man gesturing NO|🙆‍♂️ man gesturing OK|🙎‍♂️ man pouting|🙋‍♂️ man raising hand|🫠 melting face|🤑 money-mouth face|🐵 monkey face|🐭 mouse face|🤢 nauseated face|🤓 nerd face|😐 neutral face|🌚 new moon face|🥳 partying face|😔 pensive face|😣 persevering face|🙇 person bowing|🤦 person facepalming|🙍 person frowning|🙅 person gesturing NO|🙆 person gesturing OK|🙎 person pouting|🙋 person raising hand|🐷 pig face|🥺 pleading face|😾 pouting cat|🐰 rabbit face|🙌 raising hands|😌 relieved face|😥 sad but relieved face|🫡 saluting face|🙈 see-no-evil monkey|🫨 shaking face|🤫 shushing face|😴 sleeping face|😪 sleepy face|🙁 slightly frowning face|🙂 slightly smiling face|😻 smiling cat with heart-eyes|☺️ smiling face|😇 smiling face with halo|😍 smiling face with heart-eyes|🥰 smiling face with hearts|😈 smiling face with horns|🤗 smiling face with open hands|😊 smiling face with smiling eyes|😎 smiling face with sunglasses|🥲 smiling face with tear|😏 smirking face|🤧 sneezing face|🙊 speak-no-evil monkey|😝 squinting face with tongue|🌞 sun with face|🤔 thinking face|🐯 tiger face|😫 tired face|😒 unamused face|🙃 upside-down face|🙀 weary cat|😩 weary face|🌬️ wind face|😉 winking face|😜 winking face with tongue|🙇‍♀️ woman bowing|🤦‍♀️ woman facepalming|🙍‍♀️ woman frowning|🙅‍♀️ woman gesturing NO|🙆‍♀️ woman gesturing OK|🙎‍♀️ woman pouting|🙋‍♀️ woman raising hand|🥴 woozy face|😟 worried face|🥱 yawning face|🤪 zany face|🤐 zipper-mouth face", "people": "🇦🇲 Armenia|🇰🇾 Cayman Islands|🇩🇪 Germany|🇭🇲 Heard Island & McDonald Islands|🇮🇲 Isle of Man|👌 OK hand|🇴🇲 Oman|🇷🇴 Romania|🎅 Santa Claus|🇬🇧 United Kingdom|⏰ alarm clock|🏈 american football|🫀 anatomical heart|👶 baby|👼 baby angel|🍼 baby bottle|🐤 baby chick|🚼 baby symbol|👇 backhand index pointing down|👈 backhand index pointing left|👉 backhand index pointing right|👆 backhand index pointing up|🐻 bear|💓 beating heart|🖤 black heart|💙 blue heart|👦 boy|💔 broken heart|🤎 brown heart|🎯 bullseye|🤙 call me hand|👏 clapping hands|🍻 clinking beer mugs|🥂 clinking glasses|👷 construction worker|🍳 cooking|💑 couple with heart|👨‍❤️‍👨 couple with heart man man|👩‍❤️‍👨 couple with heart woman man|👩‍❤️‍👩 couple with heart woman woman|🤞 crossed fingers|🧏‍♂️ deaf man|🧏 deaf person|🧏‍♀️ deaf woman|👂 ear|🌽 ear of corn|🦻 ear with hearing aid|🧝 elf|👁️ eye|👁️‍🗨️ eye in speech bubble|👀 eyes|🧑‍🏭 factory worker|🧚 fairy|👪 family|🧑‍🧑‍🧒 family adult adult child|🧑‍🧑‍🧒‍🧒 family adult adult child child|🧑‍🧒 family adult child|🧑‍🧒‍🧒 family adult child child|👨‍👦 family man boy|👨‍👦‍👦 family man boy boy|👨‍👧 family man girl|👨‍👧‍👦 family man girl boy|👨‍👧‍👧 family man girl girl|👨‍👨‍👦 family man man boy|👨‍👨‍👦‍👦 family man man boy boy|👨‍👨‍👧 family man man girl|👨‍👨‍👧‍👦 family man man girl boy|👨‍👨‍👧‍👧 family man man girl girl|👨‍👩‍👦 family man woman boy|👨‍👩‍👦‍👦 family man woman boy boy|👨‍👩‍👧 family man woman girl|👨‍👩‍👧‍👦 family man woman girl boy|👨‍👩‍👧‍👧 family man woman girl girl|👩‍👦 family woman boy|👩‍👦‍👦 family woman boy boy|👩‍👧 family woman girl|👩‍👧‍👦 family woman girl boy|👩‍👧‍👧 family woman girl girl|👩‍👩‍👦 family woman woman boy|👩‍👩‍👦‍👦 family woman woman boy boy|👩‍👩‍👧 family woman woman girl|👩‍👩‍👧‍👦 family woman woman girl boy|👩‍👩‍👧‍👧 family woman woman girl girl|🧑‍🌾 farmer|🫆 fingerprint|🪭 folding hand fan|🦶 foot|👣 footprints|🐥 front-facing baby chick|⚙️ gear|🧞 genie|👧 girl|💚 green heart|🩶 grey heart|💗 growing heart|🖐️ hand with fingers splayed|🫰 hand with index finger and thumb crossed|👜 handbag|🤝 handshake|🧑‍⚕️ health worker|💟 heart decoration|❣️ heart exclamation|🫶 heart hands|❤️‍🔥 heart on fire|♥️ heart suit|💘 heart with arrow|💝 heart with ribbon|🥾 hiking boot|🪯 khanda|👨‍❤️‍💋‍👨 kiss man man|👩‍❤️‍💋‍👨 kiss woman man|👩‍❤️‍💋‍👩 kiss woman woman|🤛 left-facing fist|🫲 leftwards hand|🫷 leftwards pushing hand|🦵 leg|🩵 light blue heart|👨 man|👨‍🎨 man artist|👨‍🚀 man astronaut|👨‍🦲 man bald|🧔‍♂️ man beard|🚴‍♂️ man biking|👱‍♂️ man blond hair|⛹️‍♂️ man bouncing ball|🤸‍♂️ man cartwheeling|🧗‍♂️ man climbing|👷‍♂️ man construction worker|👨‍🍳 man cook|👨‍🦱 man curly hair|🕺 man dancing|🕵️‍♂️ man detective|🧝‍♂️ man elf|👨‍🏭 man factory worker|🧚‍♂️ man fairy|👨‍🌾 man farmer|👨‍🍼 man feeding baby|👨‍🚒 man firefighter|🧞‍♂️ man genie|💇‍♂️ man getting haircut|💆‍♂️ man getting massage|🏌️‍♂️ man golfing|💂‍♂️ man guard|👨‍⚕️ man health worker|🧘‍♂️ man in lotus position|👨‍🦽 man in manual wheelchair|👨‍🦽‍➡️ man in manual wheelchair facing right|👨‍🦼 man in motorized wheelchair|👨‍🦼‍➡️ man in motorized wheelchair facing right|🧖‍♂️ man in steamy room|🤵‍♂️ man in tuxedo|👨‍⚖️ man judge|🤹‍♂️ man juggling|🧎‍♂️ man kneeling|🧎‍♂️‍➡️ man kneeling facing right|🏋️‍♂️ man lifting weights|🧙‍♂️ man mage|👨‍🔧 man mechanic|🚵‍♂️ man mountain biking|👨‍💼 man office worker|👨‍✈️ man pilot|🤾‍♂️ man playing handball|🤽‍♂️ man playing water polo|👮‍♂️ man police officer|👨‍🦰 man red hair|🚣‍♂️ man rowing boat|🏃‍♂️ man running|🏃‍♂️‍➡️ man running facing right|👨‍🔬 man scientist|🤷‍♂️ man shrugging|👨‍🎤 man singer|🧍‍♂️ man standing|👨‍🎓 man student|🦸‍♂️ man superhero|🦹‍♂️ man supervillain|🏄‍♂️ man surfing|🏊‍♂️ man swimming|👨‍🏫 man teacher|👨‍💻 man technologist|💁‍♂️ man tipping hand|🧛‍♂️ man vampire|🚶‍♂️ man walking|🚶‍♂️‍➡️ man walking facing right|👳‍♂️ man wearing turban|👨‍🦳 man white hair|👰‍♂️ man with veil|👨‍🦯 man with white cane|👨‍🦯‍➡️ man with white cane facing right|🧟‍♂️ man zombie|🥭 mango|🕰️ mantelpiece clock|🦽 manual wheelchair|👞 man’s shoe|🦾 mechanical arm|🦿 mechanical leg|👬 men holding hands|👯‍♂️ men with bunny ears|❤️‍🩹 mending heart|🧜‍♂️ merman|🧜 merperson|🖕 middle finger|🪍 net with handle|🚭 no smoking|👃 nose|🧑‍💼 office worker|👴 old man|👵 old woman|🧓 older person|👊 oncoming fist|🚔 oncoming police car|👐 open hands|🧡 orange heart|🫳 palm down hand|🌴 palm tree|🫴 palm up hand|🤲 palms up together|🍐 pear|🧑‍🤝‍🧑 people holding hands|🫂 people hugging|👯 people with bunny ears|🤼 people wrestling|🧑 person|🧑‍🦲 person bald|🧔 person beard|🚴 person biking|👱 person blond hair|⛹️ person bouncing ball|🤸 person cartwheeling|🧗 person climbing|🧑‍🦱 person curly hair|🧑‍🍼 person feeding baby|🤺 person fencing|💇 person getting haircut|💆 person getting massage|🏌️ person golfing|🛌 person in bed|🧘 person in lotus position|🧑‍🦽 person in manual wheelchair|🧑‍🦽‍➡️ person in manual wheelchair facing right|🧑‍🦼 person in motorized wheelchair|🧑‍🦼‍➡️ person in motorized wheelchair facing right|🧖 person in steamy room|🕴️ person in suit levitating|🤵 person in tuxedo|🤹 person juggling|🧎 person kneeling|🧎‍➡️ person kneeling facing right|🏋️ person lifting weights|🚵 person mountain biking|🤾 person playing handball|🤽 person playing water polo|🧑‍🦰 person red hair|🚣 person rowing boat|🏃 person running|🏃‍➡️ person running facing right|🤷 person shrugging|🧍 person standing|🏄 person surfing|🏊 person swimming|🛀 person taking bath|💁 person tipping hand|🚶 person walking|🚶‍➡️ person walking facing right|👳 person wearing turban|🧑‍🦳 person white hair|🫅 person with crown|👲 person with skullcap|👰 person with veil|🧑‍🦯 person with white cane|🧑‍🦯‍➡️ person with white cane facing right|🐽 pig nose|🤌 pinched fingers|🤏 pinching hand|🩷 pink heart|🐻‍❄️ polar bear|🚓 police car|🚨 police car light|👮 police officer|🍗 poultry leg|🫃 pregnant man|🫄 pregnant person|🤰 pregnant woman|💜 purple heart|🤚 raised back of hand|✊ raised fist|✋ raised hand|❤️ red heart|⛑️ rescue worker’s helmet|💞 revolving hearts|🤜 right-facing fist|🫱 rightwards hand|🫸 rightwards pushing hand|🏉 rugby football|🤳 selfie|☃️ snowman|⛄ snowman without snow|💖 sparkling heart|🗣️ speaking head|🍵 teacup without handle|📆 tear-off calendar|🧸 teddy bear|👎 thumbs down|👍 thumbs up|👅 tongue|💕 two hearts|🧛 vampire|✌️ victory hand|👋 waving hand|☸️ wheel of dharma|🤍 white heart|👩 woman|👫 woman and man holding hands|👩‍🎨 woman artist|👩‍🚀 woman astronaut|👩‍🦲 woman bald|🧔‍♀️ woman beard|🚴‍♀️ woman biking|👱‍♀️ woman blond hair|⛹️‍♀️ woman bouncing ball|🤸‍♀️ woman cartwheeling|🧗‍♀️ woman climbing|👷‍♀️ woman construction worker|👩‍🍳 woman cook|👩‍🦱 woman curly hair|💃 woman dancing|🕵️‍♀️ woman detective|🧝‍♀️ woman elf|👩‍🏭 woman factory worker|🧚‍♀️ woman fairy|👩‍🌾 woman farmer|👩‍🍼 woman feeding baby|👩‍🚒 woman firefighter|🧞‍♀️ woman genie|💇‍♀️ woman getting haircut|💆‍♀️ woman getting massage|🏌️‍♀️ woman golfing|💂‍♀️ woman guard|👩‍⚕️ woman health worker|🧘‍♀️ woman in lotus position|👩‍🦽 woman in manual wheelchair|👩‍🦽‍➡️ woman in manual wheelchair facing right|👩‍🦼 woman in motorized wheelchair|👩‍🦼‍➡️ woman in motorized wheelchair facing right|🧖‍♀️ woman in steamy room|🤵‍♀️ woman in tuxedo|👩‍⚖️ woman judge|🤹‍♀️ woman juggling|🧎‍♀️ woman kneeling|🧎‍♀️‍➡️ woman kneeling facing right|🏋️‍♀️ woman lifting weights|🧙‍♀️ woman mage|👩‍🔧 woman mechanic|🚵‍♀️ woman mountain biking|👩‍💼 woman office worker|👩‍✈️ woman pilot|🤾‍♀️ woman playing handball|🤽‍♀️ woman playing water polo|👮‍♀️ woman police officer|👩‍🦰 woman red hair|🚣‍♀️ woman rowing boat|🏃‍♀️ woman running|🏃‍♀️‍➡️ woman running facing right|👩‍🔬 woman scientist|🤷‍♀️ woman shrugging|👩‍🎤 woman singer|🧍‍♀️ woman standing|👩‍🎓 woman student|🦸‍♀️ woman superhero|🦹‍♀️ woman supervillain|🏄‍♀️ woman surfing|🏊‍♀️ woman swimming|👩‍🏫 woman teacher|👩‍💻 woman technologist|💁‍♀️ woman tipping hand|🧛‍♀️ woman vampire|🚶‍♀️ woman walking|🚶‍♀️‍➡️ woman walking facing right|👳‍♀️ woman wearing turban|👩‍🦳 woman white hair|🧕 woman with headscarf|👰‍♀️ woman with veil|👩‍🦯 woman with white cane|👩‍🦯‍➡️ woman with white cane facing right|🧟‍♀️ woman zombie|👢 woman’s boot|👚 woman’s clothes|👒 woman’s hat|👡 woman’s sandal|👭 women holding hands|👯‍♀️ women with bunny ears|✍️ writing hand|💛 yellow heart|🧟 zombie", "nature": "🇧🇭 Bahrain|🎄 Christmas tree|🈸 Japanese application button|🇺🇦 Ukraine|🐦 bird|🐦‍⬛ black bird|🐈‍⬛ black cat|🐡 blowfish|🧠 brain|🍄‍🟫 brown mushroom|🐛 bug|🚅 bullet train|🌵 cactus|🎠 carousel horse|🐈 cat|☁️ cloud|🌩️ cloud with lightning|⛈️ cloud with lightning and rain|🌧️ cloud with rain|🌨️ cloud with snow|🖱️ computer mouse|🐄 cow|🌙 crescent moon|🍮 custard|🌳 deciduous tree|🐕 dog|🔯 dotted six-pointed star|🍆 eggplant|✴️ eight-pointed star|🌲 evergreen tree|🍂 fallen leaf|🫯 fight cloud|🔥 fire|🚒 fire engine|🧯 fire extinguisher|🧨 firecracker|🧑‍🚒 firefighter|🎆 fireworks|🌓 first quarter moon|🐟 fish|🍥 fish cake with swirl|🎣 fishing pole|🎴 flower playing cards|🍀 four leaf clover|🦊 fox|🐸 frog|🌕 full moon|🌎 globe showing Americas|🌏 globe showing Asia-Australia|🌍 globe showing Europe-Africa|🌐 globe with meridians|🌟 glowing star|🦮 guide dog|🌿 herb|🚄 high-speed train|🐎 horse|🏇 horse racing|🌭 hot dog|🪪 identification card|🪼 jellyfish|🌗 last quarter moon|🍃 leaf fluttering in wind|🪾 leafless tree|🥬 leafy green|🦁 lion|🍁 maple leaf|🐒 monkey|🥮 moon cake|🎑 moon viewing ceremony|🐁 mouse|🪤 mouse trap|🍄 mushroom|🌑 new moon|🌃 night with stars|🚱 non-potable water|🐧 penguin|🐖 pig|🚰 potable water|🪴 potted plant|🌈 rainbow|🐕‍🦺 service dog|🌠 shooting star|🏔️ snow-capped mountain|🏂 snowboarder|❄️ snowflake|🕷️ spider|🕸️ spider web|🐳 spouting whale|⭐ star|🤩 star-struck|☪️ star and crescent|✡️ star of David|☀️ sun|⛅ sun behind cloud|🌥️ sun behind large cloud|🌦️ sun behind rain cloud|🌤️ sun behind small cloud|🌻 sunflower|🕶️ sunglasses|🌅 sunrise|🌄 sunrise over mountains|🌇 sunset|🎋 tanabata tree|🐅 tiger|🚆 train|🐠 tropical fish|☔ umbrella with rain drops|🌘 waning crescent moon|🌖 waning gibbous moon|🐃 water buffalo|🚾 water closet|🔫 water pistol|🌊 water wave|🍉 watermelon|🌒 waxing crescent moon|🌔 waxing gibbous moon|🐋 whale|💮 white flower|🥀 wilted flower|🎐 wind chime|🪟 window|🐺 wolf", "food": "♑ Capricorn|🇬🇸 South Georgia & South Sandwich Islands|🇵🇲 St. Pierre & Miquelon|🥑 avocado|🥓 bacon|🥖 baguette bread|🍌 banana|🍺 beer mug|🫑 bell pepper|🎂 birthday cake|🍞 bread|🧋 bubble tea|🍬 candy|🥫 canned food|🥕 carrot|🧀 cheese wedge|🌸 cherry blossom|🍫 chocolate bar|🍸 cocktail glass|🥥 coconut|🍚 cooked rice|🍪 cookie|🧁 cupcake|🍛 curry rice|🥩 cut of meat|🍩 doughnut|🥚 egg|🫓 flatbread|🥠 fortune cookie|🍟 french fries|🥛 glass of milk|🍇 grapes|🍏 green apple|🥗 green salad|🍔 hamburger|🌶️ hot pepper|🍨 ice cream|🥝 kiwi fruit|🔶 large orange diamond|🍋 lemon|🍋‍🟩 lime|🍖 meat on bone|🍈 melon|🌌 milky way|🪺 nest with eggs|🩱 one-piece swimsuit|📙 orange book|🟠 orange circle|🟧 orange square|🥞 pancakes|🍑 peach|🥧 pie|🍍 pineapple|🍕 pizza|🍿 popcorn|🍲 pot of food|🥔 potato|🧩 puzzle piece|🍎 red apple|🍙 rice ball|🍘 rice cracker|🍠 roasted sweet potato|🥪 sandwich|🥘 shallow pan of food|🌾 sheaf of rice|🍰 shortcake|🔸 small orange diamond|🍦 soft ice cream|🍜 steaming bowl|🍓 strawberry|🥙 stuffed flatbread|🍣 sushi|🌮 taco|🧑‍🏫 teacher|🫖 teapot|🍅 tomato|🍹 tropical drink|🦄 unicorn|🧇 waffle|🍷 wine glass", "activities": "🥇 1st place medal|🥈 2nd place medal|🥉 3rd place medal|🇧🇳 Brunei|🇧🇮 Burundi|🇲🇶 Martinique|🇸🇽 Sint Maarten|🇧🇱 St. Barthélemy|🇲🇫 St. Martin|🎟️ admission tickets|🚛 articulated lorry|🧑‍🎨 artist|🎨 artist palette|🧑‍🩰 ballet dancer|🩰 ballet shoes|🎈 balloon|🗳️ ballot box with ballot|📊 bar chart|⚾ baseball|🏀 basketball|🎳 bowling|📷 camera|📸 camera with flash|📉 chart decreasing|📈 chart increasing|💹 chart increasing with yen|♟️ chess pawn|🎊 confetti ball|🏏 cricket game|🔮 crystal ball|🏬 department store|🥁 drum|🎞️ film frames|📽️ film projector|🎲 game die|🎸 guitar|🎧 headphone|⛸️ ice skate|🕹️ joystick|🪘 long drum|🥋 martial arts uniform|🎤 microphone|🎖️ military medal|🪩 mirror ball|🎥 movie camera|🎹 musical keyboard|🎵 musical note|🎶 musical notes|🎼 musical score|🛢️ oil drum|🖌️ paintbrush|〽️ part alternation mark|🎉 party popper|🛂 passport control|🎭 performing arts|🎱 pool 8 ball|🛼 roller skate|🎽 running shirt|👟 running shoe|🛹 skateboard|⛷️ skier|🎿 skis|⚽ soccer ball|🥎 softball|💬 speech balloon|🚙 sport utility vehicle|🏅 sports medal|🎙️ studio microphone|💭 thought balloon|🎫 ticket|🖲️ trackball|🏆 trophy|🎺 trumpet|📹 video camera|🎮 video game|📼 videocassette|🎻 violin|🏐 volleyball", "travel": "🇦🇨 Ascension Island|🇧🇻 Bouvet Island|🇻🇬 British Virgin Islands|🇮🇨 Canary Islands|🇧🇶 Caribbean Netherlands|🇨🇽 Christmas Island|🇨🇵 Clipperton Island|🇨🇨 Cocos (Keeling) Islands|🇨🇰 Cook Islands|🇫🇰 Falkland Islands|🇫🇴 Faroe Islands|🏯 Japanese castle|🈺 Japanese open for business button|🇲🇬 Madagascar|🇲🇭 Marshall Islands|🇳🇮 Nicaragua|🇳🇫 Norfolk Island|🇲🇵 Northern Mariana Islands|🇵🇳 Pitcairn Islands|🇸🇧 Solomon Islands|🗽 Statue of Liberty|🇹🇨 Turks & Caicos Islands|🇺🇲 U.S. Outlying Islands|🇻🇮 U.S. Virgin Islands|🇻🇦 Vatican City|🚡 aerial tramway|✈️ airplane|🛬 airplane arrival|🛫 airplane departure|🏖️ beach with umbrella|🚲 bicycle|🌉 bridge at night|🏗️ building construction|🚌 bus|🚏 bus stop|👤 bust in silhouette|👥 busts in silhouette|🗃️ card file box|📇 card index|🗂️ card index dividers|🎏 carp streamer|🪚 carpentry saw|🏰 castle|⛪ church|🎪 circus tent|🏙️ cityscape|🌆 cityscape at dusk|🏛️ classical building|💳 credit card|🚚 delivery truck|🏚️ derelict house|🏝️ desert island|⛲ fountain|🖋️ fountain pen|🚁 helicopter|🛕 hindu temple|🏨 hotel|🏠 house|🏡 house with garden|🏘️ houses|🛙 lighthouse|🏩 love hotel|🗾 map of Japan|🚇 metro|🚐 minibus|🕌 mosque|🛥️ motor boat|🛵 motor scooter|🏍️ motorcycle|🦼 motorized wheelchair|🛣️ motorway|⛰️ mountain|🚠 mountain cableway|🚞 mountain railway|🚳 no bicycles|🏢 office building|🚍 oncoming bus|🚖 oncoming taxi|🛳️ passenger ship|🛻 pickup truck|🪧 placard|🛐 place of worship|🏎️ racing car|🚃 railway car|🪐 ringed planet|🚀 rocket|⛵ sailboat|🧣 scarf|⛩️ shinto shrine|🚢 ship|🛒 shopping cart|🛩️ small airplane|🚤 speedboat|🏟️ stadium|🚉 station|🚕 taxi|⛺ tent|🚊 tram|🚋 tram car|🚎 trolleybus|🗺️ world map|🇦🇽 Åland Islands", "objects": "🇦🇫 Afghanistan|🇦🇱 Albania|🇩🇿 Algeria|🇦🇸 American Samoa|🇦🇩 Andorra|🇦🇴 Angola|🇦🇮 Anguilla|🇦🇶 Antarctica|🇦🇬 Antigua & Barbuda|♒ Aquarius|🇦🇷 Argentina|♈ Aries|🇦🇼 Aruba|🇦🇺 Australia|🇦🇹 Austria|🇦🇿 Azerbaijan|🇧🇸 Bahamas|🇧🇩 Bangladesh|🇧🇧 Barbados|🇧🇾 Belarus|🇧🇪 Belgium|🇧🇿 Belize|🇧🇯 Benin|🇧🇲 Bermuda|🇧🇹 Bhutan|🇧🇴 Bolivia|🇧🇦 Bosnia & Herzegovina|🇧🇼 Botswana|🇧🇷 Brazil|🇮🇴 British Indian Ocean Territory|🇧🇬 Bulgaria|🇧🇫 Burkina Faso|🇰🇭 Cambodia|🇨🇲 Cameroon|🇨🇦 Canada|♋ Cancer|🇨🇻 Cape Verde|🇨🇫 Central African Republic|🇪🇦 Ceuta & Melilla|🇹🇩 Chad|🇨🇱 Chile|🇨🇳 China|🇨🇴 Colombia|🇰🇲 Comoros|🇨🇬 Congo-Brazzaville|🇨🇩 Congo-Kinshasa|🇨🇷 Costa Rica|🇭🇷 Croatia|🇨🇺 Cuba|🇨🇼 Curaçao|🇨🇾 Cyprus|🇨🇿 Czechia|🇨🇮 Côte d’Ivoire|🇩🇰 Denmark|🇩🇬 Diego Garcia|🇩🇯 Djibouti|🇩🇲 Dominica|🇩🇴 Dominican Republic|🇪🇨 Ecuador|🇪🇬 Egypt|🇸🇻 El Salvador|🏴󠁧󠁢󠁥󠁮󠁧󠁿 England|🇬🇶 Equatorial Guinea|🇪🇷 Eritrea|🇪🇪 Estonia|🇸🇿 Eswatini|🇪🇹 Ethiopia|🇫🇯 Fiji|🇫🇮 Finland|🇫🇷 France|🇬🇫 French Guiana|🇵🇫 French Polynesia|🇹🇫 French Southern and Antarctic Lands|🇬🇦 Gabon|🇬🇲 Gambia|♊ Gemini|🇬🇪 Georgia|🇬🇭 Ghana|🇬🇮 Gibraltar|🇬🇷 Greece|🇬🇱 Greenland|🇬🇩 Grenada|🇬🇵 Guadeloupe|🇬🇺 Guam|🇬🇹 Guatemala|🇬🇬 Guernsey|🇬🇳 Guinea|🇬🇼 Guinea-Bissau|🇬🇾 Guyana|🇭🇹 Haiti|🇭🇳 Honduras|🇭🇰 Hong Kong SAR China|🇭🇺 Hungary|🇮🇸 Iceland|🇮🇳 India|🇮🇩 Indonesia|🇮🇷 Iran|🇮🇶 Iraq|🇮🇪 Ireland|🇮🇱 Israel|🇮🇹 Italy|🇯🇲 Jamaica|🇯🇵 Japan|🎎 Japanese dolls|🏣 Japanese post office|🇯🇪 Jersey|🇯🇴 Jordan|🇰🇿 Kazakhstan|🇰🇪 Kenya|🇰🇮 Kiribati|🇽🇰 Kosovo|🇰🇼 Kuwait|🇰🇬 Kyrgyzstan|🇱🇦 Laos|🇱🇻 Latvia|🇱🇧 Lebanon|♌ Leo|🇱🇸 Lesotho|🇱🇷 Liberia|♎ Libra|🇱🇾 Libya|🇱🇮 Liechtenstein|🇱🇹 Lithuania|🇱🇺 Luxembourg|🇲🇴 Macao SAR China|🇲🇼 Malawi|🇲🇾 Malaysia|🇲🇻 Maldives|🇲🇱 Mali|🇲🇹 Malta|🇲🇷 Mauritania|🇲🇺 Mauritius|🇾🇹 Mayotte|🇲🇽 Mexico|🇫🇲 Micronesia|🇲🇩 Moldova|🇲🇨 Monaco|🇲🇳 Mongolia|🇲🇪 Montenegro|🇲🇸 Montserrat|🇲🇦 Morocco|🇲🇿 Mozambique|🤶 Mrs. Claus|🧑‍🎄 Mx Claus|🇲🇲 Myanmar (Burma)|🇳🇦 Namibia|🇳🇷 Nauru|🇳🇵 Nepal|🇳🇱 Netherlands|🇳🇨 New Caledonia|🇳🇿 New Zealand|🇳🇪 Niger|🇳🇬 Nigeria|🇳🇺 Niue|🇰🇵 North Korea|🇲🇰 North Macedonia|🇳🇴 Norway|⛎ Ophiuchus|🇵🇰 Pakistan|🇵🇼 Palau|🇵🇸 Palestinian Territories|🇵🇦 Panama|🇵🇬 Papua New Guinea|🇵🇾 Paraguay|🇵🇪 Peru|🇵🇭 Philippines|♓ Pisces|🇵🇱 Poland|🇵🇹 Portugal|🇵🇷 Puerto Rico|🇶🇦 Qatar|🇷🇺 Russia|🇷🇼 Rwanda|🇷🇪 Réunion|♐ Sagittarius|🇼🇸 Samoa|🇸🇲 San Marino|🇨🇶 Sark|🇸🇦 Saudi Arabia|♏ Scorpio|🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland|🇸🇳 Senegal|🇷🇸 Serbia|🇸🇨 Seychelles|🇸🇱 Sierra Leone|🇸🇬 Singapore|🇸🇰 Slovakia|🇸🇮 Slovenia|🇸🇴 Somalia|🇿🇦 South Africa|🇰🇷 South Korea|🇸🇸 South Sudan|🇪🇸 Spain|🇱🇰 Sri Lanka|🇸🇭 St. Helena Ascension & Tristan da Cunha|🇰🇳 St. Kitts & Nevis|🇱🇨 St. Lucia|🇻🇨 St. Vincent & Grenadines|🇸🇩 Sudan|🇸🇷 Suriname|🇸🇪 Sweden|🇨🇭 Switzerland|🇸🇾 Syria|🇸🇹 São Tomé & Príncipe|🦖 T-Rex|🇹🇼 Taiwan|🇹🇯 Tajikistan|🇹🇿 Tanzania|♉ Taurus|🇹🇭 Thailand|🇹🇱 Timor-Leste|🇹🇬 Togo|🇹🇰 Tokelau|🗼 Tokyo tower|🇹🇴 Tonga|🇹🇹 Trinidad & Tobago|🇹🇦 Tristan da Cunha|🇹🇳 Tunisia|🇹🇲 Turkmenistan|🇹🇻 Tuvalu|🇹🇷 Türkiye|🇺🇬 Uganda|🇦🇪 United Arab Emirates|🇺🇳 United Nations|🇺🇸 United States|🇺🇾 Uruguay|🇺🇿 Uzbekistan|🇻🇺 Vanuatu|🇻🇪 Venezuela|🇻🇳 Vietnam|♍ Virgo|🏴󠁧󠁢󠁷󠁬󠁳󠁿 Wales|🇼🇫 Wallis & Futuna|🇪🇭 Western Sahara|🇾🇪 Yemen|💤 ZZZ|🇿🇲 Zambia|🇿🇼 Zimbabwe|🧮 abacus|🪗 accordion|🩹 adhesive bandage|⚗️ alembic|👽 alien|👾 alien monster|🚑 ambulance|🏺 amphora|⚓ anchor|🐜 ant|📶 antenna bars|🧑‍🚀 astronaut|🛺 auto rickshaw|🚗 automobile|🪓 axe|🎒 backpack|🦡 badger|🏸 badminton|🥯 bagel|🛄 baggage claim|⚖️ balance scale|🪕 banjo|🏦 bank|💈 barber pole|🧺 basket|🦇 bat|🛁 bathtub|🔋 battery|🫘 beans|🦫 beaver|🛏️ bed|🪲 beetle|🔔 bell|🔕 bell with slash|🛎️ bellhop bell|🍱 bento box|🧃 beverage box|👙 bikini|🧢 billed cap|☣️ biohazard|🦬 bison|🫦 biting lip|✒️ black nib|🌼 blossom|📘 blue book|🫐 blueberries|🐗 boar|💣 bomb|🦴 bone|🔖 bookmark|📑 bookmark tabs|📚 books|🪃 boomerang|🍾 bottle with popping cork|💐 bouquet|🥣 bowl with spoon|🥊 boxing glove|🤱 breast-feeding|🧱 brick|💼 briefcase|🩲 briefs|🥦 broccoli|⛓️‍💥 broken chain|🧹 broom|🫧 bubbles|🪣 bucket|🌯 burrito|🧈 butter|🦋 butterfly|📅 calendar|🐪 camel|🏕️ camping|🕯️ candle|🛶 canoe|⛓️ chains|🪑 chair|🍒 cherries|🌰 chestnut|🐔 chicken|🧒 child|🐿️ chipmunk|🥢 chopsticks|🚬 cigarette|🎦 cinema|🗜️ clamp|🎬 clapper board|📋 clipboard|📕 closed book|🌂 closed umbrella|♣️ club suit|👝 clutch bag|🧥 coat|🪳 cockroach|⚰️ coffin|🪙 coin|💥 collision|☄️ comet|🧭 compass|💽 computer disk|🚧 construction|🎛️ control knobs|🏪 convenience store|🧑‍🍳 cook|🪸 coral|🛋️ couch and lamp|🦀 crab|🖍️ crayon|🦗 cricket|🐊 crocodile|🥐 croissant|👑 crown|🩼 crutch|🥒 cucumber|🥤 cup with straw|🥌 curling stone|➰ curly loop|🛃 customs|🌀 cyclone|🗡️ dagger|🍡 dango|💨 dashing away|🦌 deer|🏜️ desert|🖥️ desktop computer|🕵️ detective|➗ divide|🤿 diving mask|🪔 diya lamp|💫 dizzy|🧬 dna|🦤 dodo|🐬 dolphin|🫏 donkey|🚪 door|➿ double curly loop|🕊️ dove|🐉 dragon|👗 dress|🩸 drop of blood|💧 droplet|🦆 duck|🥟 dumpling|📀 dvd|📧 e-mail|🦅 eagle|✳️ eight-spoked asterisk|🕣 eight-thirty|🕗 eight o’clock|🔌 electric plug|🐘 elephant|🛗 elevator|🕦 eleven-thirty|🕚 eleven o’clock|🪹 empty nest|✉️ envelope|🪌 eraser|🐑 ewe|🤯 exploding head|🏭 factory|🧆 falafel|📠 fax machine|🪶 feather|🎡 ferris wheel|⛴️ ferry|🏑 field hockey|🗄️ file cabinet|📁 file folder|🕠 five-thirty|🕔 five o’clock|🦩 flamingo|🔦 flashlight|🥿 flat shoe|⚜️ fleur-de-lis|💪 flexed biceps|💾 floppy disk|🪈 flute|🪰 fly|🥏 flying disc|🛸 flying saucer|🌫️ fog|🌁 foggy|🫕 fondue|🍴 fork and knife|🍽️ fork and knife with plate|🕟 four-thirty|🕓 four o’clock|🖼️ framed picture|🍤 fried shrimp|⛽ fuel pump|⚱️ funeral urn|🧄 garlic|💎 gem stone|👻 ghost|🫚 ginger root|🦒 giraffe|👓 glasses|🧤 gloves|🥅 goal net|🐐 goat|👺 goblin|🥽 goggles|🪿 goose|🦍 gorilla|🎓 graduation cap|📗 green book|💂 guard|🪮 hair pick|🫈 hairy creature|🔨 hammer|⚒️ hammer and pick|🛠️ hammer and wrench|🪬 hamsa|🐹 hamster|🪉 harp|🐣 hatching chick|🪦 headstone|🦔 hedgehog|🌺 hibiscus|👠 high-heeled shoe|⚡ high voltage|🦛 hippopotamus|🕳️ hole|🍯 honey pot|🐝 honeybee|🪝 hook|🚥 horizontal traffic light|🏥 hospital|☕ hot beverage|♨️ hot springs|⌛ hourglass done|⏳ hourglass not done|💯 hundred points|🛖 hut|🪻 hyacinth|🧊 ice|🏒 ice hockey|📥 inbox tray|📨 incoming envelope|🫵 index pointing at the viewer|☝️ index pointing up|♾️ infinity|ℹ️ information|🎃 jack-o-lantern|🫙 jar|👖 jeans|🃏 joker|🧑‍⚖️ judge|🕋 kaaba|🦘 kangaroo|🔑 key|⌨️ keyboard|#️⃣ keycap #|*️⃣ keycap *|0️⃣ keycap 0|1️⃣ keycap 1|🔟 keycap 10|2️⃣ keycap 2|3️⃣ keycap 3|4️⃣ keycap 4|5️⃣ keycap 5|6️⃣ keycap 6|7️⃣ keycap 7|8️⃣ keycap 8|9️⃣ keycap 9|🛴 kick scooter|👘 kimono|💏 kiss|💋 kiss mark|🔪 kitchen knife|🪁 kite|🪢 knot|🐨 koala|🥼 lab coat|🏷️ label|🪜 ladder|🐞 lady beetle|🛘 landslide|💻 laptop|📒 ledger|🛅 left luggage|🗨️ left speech bubble|🐆 leopard|🎚️ level slider|💡 light bulb|🚈 light rail|🔗 link|🖇️ linked paperclips|💄 lipstick|🦎 lizard|🦙 llama|🦞 lobster|🔒 locked|🔐 locked with key|🔏 locked with pen|🚂 locomotive|🍭 lollipop|🧴 lotion bottle|🪷 lotus|📢 loudspeaker|🤟 love-you gesture|🪫 low battery|🧳 luggage|🫁 lungs|🧙 mage|🪄 magic wand|🧲 magnet|🔍 magnifying glass tilted left|🔎 magnifying glass tilted right|🀄 mahjong red dragon|🦣 mammoth|🪇 maracas|🧉 mate|🧑‍🔧 mechanic|📣 megaphone|📝 memo|🤼‍♂️ men wrestling|🕎 menorah|🚹 men’s room|🧜‍♀️ mermaid|🪋 meteor|🦠 microbe|🔬 microscope|🪖 military helmet|➖ minus|🪞 mirror|🗿 moai|📱 mobile phone|📴 mobile phone off|🫌 monarch butterfly|💰 money bag|💸 money with wings|🚝 monorail|🫎 moose|🦟 mosquito|🗻 mount fuji|👄 mouth|✖️ multiply|🔇 muted speaker|💅 nail polish|📛 name badge|🏞️ national park|🧿 nazar amulet|👔 necktie|🪆 nesting dolls|📰 newspaper|🕤 nine-thirty|🕘 nine o’clock|🥷 ninja|📓 notebook|📔 notebook with decorative cover|🔩 nut and bolt|🐙 octopus|🍢 oden|👹 ogre|🗝️ old key|🫒 olive|🕉️ om|🚘 oncoming automobile|🕜 one-thirty|🕐 one o’clock|🧅 onion|📖 open book|📂 open file folder|💿 optical disk|🦧 orangutan|🫍 orca|🦦 otter|📤 outbox tray|🦉 owl|🐂 ox|🦪 oyster|📦 package|📄 page facing up|📃 page with curl|📟 pager|🐼 panda|📎 paperclip|🪂 parachute|🦜 parrot|🐾 paw prints|🫛 pea pod|🦚 peacock|🥜 peanuts|🖊️ pen|✏️ pencil|🧫 petri dish|🐦‍🔥 phoenix|⛏️ pick|🫝 pickle|💩 pile of poo|💊 pill|🧑‍✈️ pilot|🎍 pine decoration|🏓 ping pong|🪅 piñata|🛝 playground slide|🪠 plunger|➕ plus|🐩 poodle|🏤 post office|📯 postal horn|📮 postbox|🫗 pouring liquid|📿 prayer beads|🥨 pretzel|🤴 prince|👸 princess|🖨️ printer|👛 purse|📌 pushpin|🐇 rabbit|🦝 raccoon|📻 radio|☢️ radioactive|🛤️ railway track|🐏 ram|🐀 rat|🪒 razor|🧾 receipt|🧧 red envelope|🏮 red paper lantern|🎗️ reminder ribbon|🚻 restroom|🦏 rhinoceros|🎀 ribbon|🗯️ right anger bubble|💍 ring|🛟 ring buoy|🤖 robot|🪨 rock|🧻 roll of paper|🗞️ rolled-up newspaper|🎢 roller coaster|🤣 rolling on the floor laughing|🐓 rooster|🫜 root vegetable|🌹 rose|🏵️ rosette|📍 round pushpin|🧷 safety pin|🦺 safety vest|🍶 sake|🧂 salt|🥻 sari|🛰️ satellite|📡 satellite antenna|🦕 sauropod|🎷 saxophone|🏫 school|🧑‍🔬 scientist|✂️ scissors|🦂 scorpion|🪛 screwdriver|📜 scroll|🦭 seal|💺 seat|🌱 seedling|🕢 seven-thirty|🕖 seven o’clock|🪡 sewing needle|☘️ shamrock|🦈 shark|🍧 shaved ice|🛡️ shield|🛍️ shopping bags|🩳 shorts|🪏 shovel|🚿 shower|🦐 shrimp|🧑‍🎤 singer|🕡 six-thirty|🕕 six o’clock|💀 skull|🦨 skunk|🛷 sled|🎰 slot machine|🦥 sloth|🐌 snail|🐍 snake|🧼 soap|🧦 socks|♠️ spade suit|🍝 spaghetti|❇️ sparkle|🎇 sparkler|✨ sparkles|🔊 speaker high volume|🔈 speaker low volume|🔉 speaker medium volume|🗓️ spiral calendar|🗒️ spiral notepad|🐚 spiral shell|🫟 splatter|🧽 sponge|🥄 spoon|🦑 squid|🩺 stethoscope|⏱️ stopwatch|📏 straight ruler|🧑‍🎓 student|🦸 superhero|🦹 supervillain|🚟 suspension railway|🦢 swan|💦 sweat droplets|🕍 synagogue|💉 syringe|👕 t-shirt|🥡 takeout box|🫔 tamale|🍊 tangerine|🧑‍💻 technologist|☎️ telephone|📞 telephone receiver|🔭 telescope|📺 television|🕥 ten-thirty|🕙 ten o’clock|🎾 tennis|🧪 test tube|🌡️ thermometer|🩴 thong sandal|🧵 thread|🕞 three-thirty|🕒 three o’clock|⏲️ timer clock|🚽 toilet|🧰 toolbox|🦷 tooth|🪥 toothbrush|🎩 top hat|🌪️ tornado|🚜 tractor|🪎 treasure chest|📐 triangular ruler|🔱 trident emblem|🧌 troll|🪊 trombone|🌷 tulip|🥃 tumbler glass|🦃 turkey|🐢 turtle|🕧 twelve-thirty|🕛 twelve o’clock|🐫 two-hump camel|🕝 two-thirty|🕑 two o’clock|☂️ umbrella|⛱️ umbrella on ground|🔓 unlocked|🚦 vertical traffic light|📳 vibration mode|🌋 volcano|🖖 vulcan salute|🗑️ wastebasket|⌚ watch|〰️ wavy dash|💒 wedding|🛞 wheel|🦯 white cane|🪽 wing|🛜 wireless|🤼‍♀️ women wrestling|🚺 women’s room|🪵 wood|🪱 worm|🎁 wrapped gift|🔧 wrench|🩻 x-ray|🧶 yarn|☯️ yin yang|🪀 yo-yo|🦓 zebra", "symbols": "🆎 AB button (blood type)|🏧 ATM sign|🅰️ A button (blood type)|🔙 BACK arrow|🅱️ B button (blood type)|🆑 CL button|🆒 COOL button|🔚 END arrow|🇪🇺 European Union|🆓 FREE button|🆔 ID button|🉑 Japanese acceptable button|🉐 Japanese bargain button|㊗️ Japanese congratulations button|🈹 Japanese discount button|🈚 Japanese free of charge button|🈁 Japanese here button|🈷️ Japanese monthly amount button|🈵 Japanese no vacancy button|🈶 Japanese not free of charge button|🈴 Japanese passing grade button|🈲 Japanese prohibited button|🈯 Japanese reserved button|㊙️ Japanese secret button|🈂️ Japanese service charge button|🔰 Japanese symbol for beginner|🈳 Japanese vacancy button|🆕 NEW button|🆖 NG button|🆗 OK button|🔛 ON! arrow|🅾️ O button (blood type)|🅿️ P button|🔜 SOON arrow|🆘 SOS button|🇸🇯 Svalbard & Jan Mayen|🔝 TOP arrow|🆙 UP! button|🆚 VS button|💢 anger symbol|⚛️ atom symbol|⚫ black circle|⬛ black large square|◾ black medium-small square|◼️ black medium square|▪️ black small square|🔲 black square button|🔵 blue circle|🟦 blue square|🏹 bow and arrow|🔆 bright button|🟤 brown circle|🟫 brown square|☑️ check box with check|✔️ check mark|✅ check mark button|🚸 children crossing|Ⓜ️ circled M|🔃 clockwise vertical arrows|©️ copyright|🔄 counterclockwise arrows button|❌ cross mark|❎ cross mark button|⚔️ crossed swords|💱 currency exchange|♦️ diamond suit|💠 diamond with a dot|🔅 dim button|💵 dollar banknote|‼️ double exclamation mark|↙️ down-left arrow|↘️ down-right arrow|⬇️ down arrow|🔽 downwards button|⏏️ eject button|📩 envelope with arrow|💶 euro banknote|⁉️ exclamation question mark|⏩ fast-forward button|⏬ fast down button|⏪ fast reverse button|⏫ fast up button|♀️ female sign|🟢 green circle|🟩 green square|💲 heavy dollar sign|🟰 heavy equals sign|⭕ hollow red circle|🔤 input latin letters|🔡 input latin lowercase|🔠 input latin uppercase|🔢 input numbers|🔣 input symbols|🥍 lacrosse|🔷 large blue diamond|⏮️ last track button|✝️ latin cross|↔️ left-right arrow|⬅️ left arrow|↪️ left arrow curving right|🫹 leftwards thumb sign|🚮 litter in bin sign|💌 love letter|♂️ male sign|⚕️ medical symbol|📲 mobile phone with arrow|⏭️ next track button|⛔ no entry|🚯 no littering|📵 no mobile phones|🔞 no one under eighteen|🚷 no pedestrians|☦️ orthodox cross|⏸️ pause button|☮️ peace symbol|▶️ play button|⏯️ play or pause button|💷 pound banknote|🚫 prohibited|🟣 purple circle|🟪 purple square|🔘 radio button|⏺️ record button|♻️ recycling symbol|🔴 red circle|❗ red exclamation mark|❓ red question mark|🟥 red square|🔻 red triangle pointed down|🔺 red triangle pointed up|®️ registered|🔁 repeat button|🔂 repeat single button|◀️ reverse button|➡️ right arrow|⤵️ right arrow curving down|↩️ right arrow curving left|⤴️ right arrow curving up|🫺 rightwards thumb sign|🔀 shuffle tracks button|🤘 sign of the horns|☠️ skull and crossbones|🔹 small blue diamond|⏹️ stop button|🛑 stop sign|™️ trade mark|⚧️ transgender symbol|↕️ up-down arrow|↖️ up-left arrow|↗️ up-right arrow|⬆️ up arrow|🔼 upwards button|⚠️ warning|♿ wheelchair symbol|⚪ white circle|❕ white exclamation mark|⬜ white large square|◽ white medium-small square|◻️ white medium square|❔ white question mark|▫️ white small square|🔳 white square button|🟡 yellow circle|🟨 yellow square|💴 yen banknote", "flags": "🏴 black flag|🏁 chequered flag|📪 closed mailbox with lowered flag|📫 closed mailbox with raised flag|🎌 crossed flags|⛳ flag in hole|📭 open mailbox with lowered flag|📬 open mailbox with raised flag|🏴‍☠️ pirate flag|🏳️‍🌈 rainbow flag|🏳️‍⚧️ transgender flag|🚩 triangular flag|🏳️ white flag"};

/* ---------- emoji picker ----------
   1,900-odd emoji. Rendering them all is what makes these things janky, so the
   grid is virtualised: only the rows actually on screen exist as DOM, and the
   buttons are recycled as you scroll. The dataset is parsed lazily on first
   open so it costs nothing at startup. */
const EMOJI_CELL = 34;
const EMOJI_CATS = [
  ["recent", "\u{1F551}"], ["smileys", "\u{1F600}"], ["people", "\u{1F44B}"],
  ["nature", "\u{1F33F}"], ["food", "\u{1F354}"], ["activities", "\u26BD"],
  ["travel", "\u2708\uFE0F"], ["objects", "\u{1F4A1}"], ["symbols", "\u2764\uFE0F"], ["flags", "\u{1F3C1}"]
];
const emojiState = {
  built: false, by: {}, all: [], view: [], pool: [],
  cols: 8, cat: "recent", onPick: null, anchor: null
};

function emojiRecents() {
  try { return JSON.parse(localStorage.getItem("yc_emoji_recent") || "[]").slice(0, 32); }
  catch (e) { return []; }
}
function rememberEmoji(ch) {
  try {
    const list = emojiRecents().filter((c) => c !== ch);
    list.unshift(ch);
    localStorage.setItem("yc_emoji_recent", JSON.stringify(list.slice(0, 32)));
  } catch (e) {}
}

/* A completed :shortcode: becomes the emoji even if the popup was never used.
   Typing the closing colon makes the popup let go (it tracks the last colon),
   so without this ":eyes:" went out as literal text. */
let shortcodeMap = null;
function shortcodeToEmoji(text) {
  const str = String(text || "");
  if (str.indexOf(":") === -1) return str;
  if (!shortcodeMap) {
    try {
      buildEmoji();
      shortcodeMap = new Map();
      // index every name an emoji answers to, not just the displayed one
      emojiState.all.forEach((e) => {
        const words = new Set([e.short, slugEmoji(e.n)]);
        String(e.q || "").split(" ").forEach((w) => { if (w) words.add(w); });
        words.forEach((w) => { if (w && w.length >= 2 && !shortcodeMap.has(w)) shortcodeMap.set(w, e.c); });
      });
    } catch (e) { shortcodeMap = new Map(); }
  }
  return str.replace(/:([A-Za-z0-9_+-]{2,}):/g, (whole, name) => shortcodeMap.get(slugEmoji(name)) || whole);
}

/* Char -> official name, built from the picker's dataset the first time a
   fallback actually needs it. */
let emojiNameMap = null;
function emojiName(ch) {
  if (!emojiNameMap) {
    try {
      buildEmoji();
      emojiNameMap = new Map(emojiState.all.map((e) => [e.c, e.n]));
    } catch (e) { emojiNameMap = new Map(); }
  }
  return emojiNameMap.get(ch) || "";
}

function slugEmoji(x) { return String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""); }

function buildEmoji() {
  if (emojiState.built) return;
  Object.entries(YC_EMOJI_RAW).forEach(([cat, blob]) => {
    const arr = blob.split("|").map((entry) => {
      const sp = entry.indexOf(" ");
      const c = entry.slice(0, sp);
      const n = entry.slice(sp + 1);
      const alias  = (YC_EMOJI_ALIASES && YC_EMOJI_ALIASES[c]) || "";
      const custom = (YC_EMOJI_CUSTOM && YC_EMOJI_CUSTOM[c]) || alias;
      const genres = (YC_EMOJI_TAGS && YC_EMOJI_TAGS[c]) || "";
      // a custom rename wins for the shortcode; everything feeds the search
      const short = custom ? custom.trim().split(/\s+/)[0] : slugEmoji(n);
      return { c, n, short,
               q: [slugEmoji(n), slugEmoji(custom), slugEmoji(alias), slugEmoji(genres)].filter(Boolean).join(" ") };
    });
    emojiState.by[cat] = arr;
    emojiState.all.push(...arr);
  });
  emojiState.built = true;
}

function emojiSetView() {
  const q = (($("ycEmojiSearch") && $("ycEmojiSearch").value) || "").trim().toLowerCase();
  if (q) {
    // straight scan over ~1900 short strings — under a millisecond
    const needle = slugEmoji(q);
    const starts = [], contains = [];
    for (const e of emojiState.all) {
      const hay = e.q || slugEmoji(e.n);
      if (hay.startsWith(needle) || hay.includes("_" + needle) || (" " + hay).includes(" " + needle)) starts.push(e);
      else if (hay.includes(needle)) contains.push(e);
    }
    emojiState.view = starts.concat(contains).slice(0, 400);
  } else if (emojiState.cat === "recent") {
    const want = emojiRecents();
    const map = new Map(emojiState.all.map((e) => [e.c, e]));
    emojiState.view = want.map((c) => map.get(c)).filter(Boolean);
  } else {
    emojiState.view = emojiState.by[emojiState.cat] || [];
  }
  const sc = $("ycEmojiScroll"); if (sc) sc.scrollTop = 0;
  paintEmojiCats();
  renderEmojiGrid();
}

function paintEmojiCats() {
  const box = $("ycEmojiCats");
  if (!box) return;
  if (!box.children.length) {
    EMOJI_CATS.forEach(([key, icon]) => {
      const b = document.createElement("button");
      setEmoji(b, icon);
      b.title = key;
      b.dataset.cat = key;
      b.onclick = (e) => {
        e.stopPropagation();
        emojiState.cat = key;
        const si = $("ycEmojiSearch"); if (si) si.value = "";
        emojiSetView();
      };
      box.appendChild(b);
    });
  }
  const searching = !!(($("ycEmojiSearch") && $("ycEmojiSearch").value) || "").trim();
  [...box.children].forEach((b) => b.classList.toggle("on", !searching && b.dataset.cat === emojiState.cat));
}

function renderEmojiGrid() {
  const box = $("ycEmojiScroll"), layer = $("ycEmojiLayer");
  if (!box || !layer) return;

  const cols = Math.max(6, Math.floor((box.clientWidth || 300) / EMOJI_CELL));
  emojiState.cols = cols;

  const n = emojiState.view.length;
  const rows = Math.ceil(n / cols);
  layer.style.height = (rows * EMOJI_CELL) + "px";

  const empty = $("ycEmojiFoot");
  if (!n) {
    emojiState.pool.forEach((b) => { b.style.display = "none"; });
    if (empty) empty.textContent = emojiState.cat === "recent" && !($("ycEmojiSearch") || {}).value
      ? "Emoji you use will show up here" : "Nothing matches";
    return;
  }

  // only the rows in view (plus a little overscan) ever become DOM
  const first = Math.max(0, Math.floor(box.scrollTop / EMOJI_CELL) - 2);
  const last  = Math.min(rows - 1, Math.ceil((box.scrollTop + box.clientHeight) / EMOJI_CELL) + 2);

  let i = 0;
  for (let r = first; r <= last; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      if (idx >= n) break;
      let b = emojiState.pool[i];
      if (!b) {
        b = document.createElement("button");
        b.className = "yc-emoji-cell";
        b.type = "button";
        emojiState.pool.push(b);
        layer.appendChild(b);
      }
      const item = emojiState.view[idx];
      b.style.display = "";
      b.style.transform = `translate(${c * EMOJI_CELL}px, ${r * EMOJI_CELL}px)`;
      setEmoji(b, item.c);
      b.title = item.n;
      i++;
    }
  }
  for (; i < emojiState.pool.length; i++) emojiState.pool[i].style.display = "none";

  if (empty) empty.textContent = n + (n === 1 ? " emoji" : " emoji");
}

function insertEmojiIntoComposer(ch) {
  const inp = $("ycInput");
  if (!inp) return;
  const at = inp.selectionStart ?? inp.value.length;
  inp.value = inp.value.slice(0, at) + ch + inp.value.slice(inp.selectionEnd ?? at);
  const caret = at + ch.length;
  inp.setSelectionRange(caret, caret);
  autoGrow();
  inp.focus();
}

function openEmoji(onPick) {
  buildEmoji();
  emojiState.onPick = onPick || insertEmojiIntoComposer;
  const pop = $("ycEmojiPop");
  if (!pop) return;
  const si = $("ycEmojiSearch");
  if (si) si.value = "";
  if (emojiState.cat === "recent" && !emojiRecents().length) emojiState.cat = "smileys";
  pop.classList.add("open");
  emojiSetView();
  if (si) setTimeout(() => si.focus(), 30);
}
function closeEmoji() {
  const pop = $("ycEmojiPop");
  if (pop) pop.classList.remove("open");
  emojiState.onPick = null;
}
function toggleEmoji(e) {
  if (e) e.stopPropagation();
  const pop = $("ycEmojiPop");
  if (pop && pop.classList.contains("open")) closeEmoji();
  else openEmoji(null);
}

/* ---------- reactions ----------
   Stored under the message itself (msg/reactions/<emoji>/<uid> = true) so they
   arrive with the message snapshot — no extra listener, and one key per person
   per emoji means double-tapping can't inflate the count. */
const REACTION_SET = ["\u{1F44D}", "\u2764\uFE0F", "\u{1F602}", "\u{1F62E}", "\u{1F622}", "\u{1F525}", "\u{1F389}", "\u{1F440}"];

function reactorsOf(m, emoji) {
  const bag = m && m.reactions && m.reactions[emoji];
  if (!bag) return [];
  return Object.keys(bag).filter((u) => bag[u]);
}

/* Any change to a thread — not just a new message — has to move the revision,
   otherwise someone's cached copy keeps showing the old reaction or text. */
function bumpOpenThreadMeta() {
  if (state.view === "thread" && state.openThread) {
    const tid = threadId(state.uid, state.openThread.uid);
    const newest = (lastThreadMsgs && lastThreadMsgs.length) ? lastThreadMsgs[lastThreadMsgs.length - 1].key : "";
    bumpThreadMeta(tid, newest);
  }
}

async function toggleReaction(m, emoji) {
  if (!m || !m.key || !state.ready || !state.name || !sessionStarted) return;
  if (state.kicked) { say("You've been removed from the chat."); return; }
  if (state.muted)  { say("You're muted in chat."); return; }

  const { ref, set, remove } = dbfns;
  const path = `${msgPath(m.key)}/reactions/${emoji}/${state.uid}`;
  const mine = reactorsOf(m, emoji).includes(state.uid);
  try {
    if (mine) await remove(ref(db, path));
    else await set(ref(db, path), true);
    bumpOpenThreadMeta();
  } catch (err) {
    console.error("[chat] reaction failed", err);
    say("Couldn't save that reaction.");
  }
}

function closeReactPicker() {
  const p = $("ycReactPicker");
  if (p) p.classList.remove("open");
}

function openReactPicker(m, anchor) {
  const pop = $("ycReactPicker");
  const panel = $("ycPanel");
  if (!pop || !panel) return;

  pop.innerHTML = "";
  REACTION_SET.forEach((emoji) => {
    const b = document.createElement("button");
    setEmoji(b, emoji);
    b.title = emoji;
    if (reactorsOf(m, emoji).includes(state.uid)) b.classList.add("mine");
    b.onclick = (e) => { e.stopPropagation(); closeReactPicker(); toggleReaction(m, emoji); };
    pop.appendChild(b);
  });
  const more = document.createElement("button");
  more.textContent = "\u2795";
  more.title = "More emoji";
  more.onclick = (e) => {
    e.stopPropagation();
    closeReactPicker();
    openEmoji((ch) => toggleReaction(m, ch));
  };
  pop.appendChild(more);

  pop.classList.add("open");
  // anchor it to the button, then nudge it back inside the panel
  const a = anchor.getBoundingClientRect();
  const p = panel.getBoundingClientRect();
  const w = pop.offsetWidth || 240;
  let left = a.left - p.left + a.width / 2 - w / 2;
  left = Math.max(8, Math.min(left, p.width - w - 8));
  let top = a.top - p.top - (pop.offsetHeight || 46) - 8;
  if (top < 8) top = a.bottom - p.top + 8;
  pop.style.left = left + "px";
  pop.style.top = top + "px";
}

/* ---------- @ mentions / "/" commands (same popup, same keys) ---------- */
const mention = { open: false, mode: "user", start: -1, items: [], sel: 0 };

function closeMentionPop() {
  mention.open = false;
  mention.mode = "user";
  const pop = $("ycMentionPop");
  if (pop) { pop.classList.remove("open"); pop.innerHTML = ""; }
}

/* Only jam commands exist today, and only the ones that actually make sense
   right now — mirrors what the yc-jam bar itself would offer. Typing /jam
   inside a DM offers a private jam with just that person, invite-only. */
function slashCommands() {
  if (jam.id && jam.host) {
    return [{ name: "/endjam", note: "End your jam", run: endJam }];
  }
  if (jam.id && !jam.host) {
    return [{ name: "/leavejam", note: "Leave the jam", run: leaveJam }];
  }

  const cmds = [];
  const p = P(), np = p && p.nowPlaying();
  const inDm = state.view === "thread" && state.openThread && !isGroupId(state.openThread.uid) && state.openThread.uid;
  const open = visibleOpenJams();

  // Always offered inside a DM. It used to need a song already playing, and
  // otherwise just silently showed nothing, which looked like /jam was broken.
  if (inDm) {
    const friend = state.openThread.name || nameFor(state.openThread.uid);
    const note = (np && np.key) ? `Start a private jam with ${friend}` : `Start a private jam with ${friend} (press play and they'll follow)`;
    cmds.push({ name: "/jam", note, run: () => startJam(state.openThread.uid) });
  } else if (!open.length) {
    cmds.push({ name: "/jam", note: "Open a DM with someone to start a jam", run: () => say("Open a DM with the person you want to jam with, then type /jam.") });
  }
  if (open.length) {
    const j = open[0];
    cmds.push({
      name: "/jam",
      note: j.invite ? `${j.hostName || "Someone"} invited you — join` : `${j.hostName || "Someone"}'s jam is open — join`,
      run: () => joinJam(j.id)
    });
    cmds.push({ name: "/dismissjam", note: "Hide this invite", run: () => dismissJam(j) });
  }
  // no bare "/jam to start a public jam" fallback anymore — starting one
  // is only ever offered as an explicit invite from inside a DM

  return cmds;
}

function updateMentionPop() {
  const inp = $("ycInput");
  const pop = $("ycMentionPop");
  if (!inp || !pop) return;

  const upto = inp.value.slice(0, inp.selectionStart);

  /* :shortcode: lookup, sharing the mention popup. Typing ":cry" offers the
     matching emoji; picking one inserts the actual character, so nothing
     shortcode-shaped ever reaches the database. */
  const colon = upto.lastIndexOf(":");
  if (colon !== -1 && upto[0] !== "/" && !/\s/.test(upto.slice(colon + 1)) &&
      upto.length - colon > 2 && (colon === 0 || /[\s(]/.test(upto[colon - 1]))) {
    buildEmoji();
    const q = upto.slice(colon + 1).toLowerCase().replace(/[^a-z0-9_+-]/g, "");
    if (q) {
      const starts = [], has = [];
      for (const e of emojiState.all) {
        const hay = e.q || "";
        // "word starts with" beats "appears somewhere", so :sad leads with sad faces
        if (e.short.startsWith(q) || (" " + hay).includes(" " + q)) starts.push(e);
        else if (hay.includes(q)) has.push(e);
        if (starts.length >= 8) break;
      }
      const items = starts.concat(has).slice(0, 8)
        .map((e) => ({ uid: "emoji:" + e.c, name: ":" + e.short + ":", emoji: e.c }));
      if (items.length) {
        mention.open = true;
        mention.mode = "emoji";
        mention.start = colon;
        mention.items = items;
        if (mention.sel >= items.length) mention.sel = 0;
        pop.innerHTML = "";
        items.forEach((c, i) => {
          const row = document.createElement("div");
          row.className = "yc-mention-opt" + (i === mention.sel ? " sel" : "");
          const ic = document.createElement("span");
          ic.className = "nm";
          appendWithEmoji(ic, c.emoji);
          row.appendChild(ic);
          const nm = document.createElement("span");
          nm.className = "nm";
          nm.textContent = c.name;
          row.appendChild(nm);
          row.onmousedown = (ev) => { ev.preventDefault(); pickMention(i); };
          pop.appendChild(row);
        });
        pop.classList.add("open");
        return;
      }
    }
    closeMentionPop();
    return;
  }

  // "/" only counts as a command when it's the very first character typed
  if (upto[0] === "/" && !/\s/.test(upto.slice(1))) {
    const q = upto.slice(1).toLowerCase();
    const items = slashCommands().filter((c) => c.name.slice(1).toLowerCase().startsWith(q));
    if (!items.length) return closeMentionPop();

    mention.open = true;
    mention.mode = "slash";
    mention.start = 0;
    mention.items = items;
    if (mention.sel >= items.length) mention.sel = 0;

    pop.innerHTML = "";
    items.forEach((c, i) => {
      const row = document.createElement("div");
      row.className = "yc-mention-opt" + (i === mention.sel ? " sel" : "");
      const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = c.name;
      row.appendChild(nm);
      const sub = document.createElement("span"); sub.className = "sub"; sub.textContent = c.note || "";
      row.appendChild(sub);
      row.onmousedown = (e) => { e.preventDefault(); pickMention(i); };
      pop.appendChild(row);
    });
    pop.classList.add("open");
    return;
  }

  const at = upto.lastIndexOf("@");
  // only trigger at a word boundary, and give up once they've typed a space
  if (at === -1 || (at > 0 && /[\w@]/.test(upto[at - 1])) || /\s/.test(upto.slice(at + 1))) {
    return closeMentionPop();
  }

  const q = upto.slice(at + 1).toLowerCase();
  let items = mentionCandidates()
    .filter((c) => c.uid !== state.uid)
    .sort((a, b) => a.name.localeCompare(b.name));
  items.unshift({ uid: "@everyone", name: "everyone", note: "notifies the room" });
  items = items.filter((c) => c.name.toLowerCase().startsWith(q)).slice(0, 6);

  if (!items.length) return closeMentionPop();

  mention.open = true;
  mention.mode = "user";
  mention.start = at;
  mention.items = items;
  if (mention.sel >= items.length) mention.sel = 0;

  pop.innerHTML = "";
  items.forEach((c, i) => {
    const row = document.createElement("div");
    row.className = "yc-mention-opt" + (i === mention.sel ? " sel" : "");
    if (c.uid !== "@everyone") row.appendChild(avatarEl(c.uid, c.name, "sm"));
    const nm = document.createElement("span"); nm.className = "nm"; nm.textContent = c.name;
    row.appendChild(nm);
    const sub = document.createElement("span"); sub.className = "sub";
    sub.textContent = c.note || (state.people[c.uid] ? "online" : "offline");
    row.appendChild(sub);
    row.onmousedown = (e) => { e.preventDefault(); pickMention(i); };
    pop.appendChild(row);
  });
  pop.classList.add("open");
}

function pickMention(i) {
  const c = mention.items[i];
  if (!c) return;

  if (mention.mode === "slash") {
    const inp = $("ycInput");
    closeMentionPop();
    if (inp) { inp.value = ""; autoGrow(); inp.focus(); }
    try { c.run(); } catch (err) { console.error("[chat] slash command failed", err); }
    return;
  }

  const inp = $("ycInput");
  if (!inp) return;
  const before = inp.value.slice(0, mention.start);
  const after  = inp.value.slice(inp.selectionStart);
  // a shortcode pick inserts the emoji itself, not "@name "
  const insert = c.emoji ? c.emoji : ("@" + c.name + " ");
  if (c.emoji) rememberEmoji(c.emoji);
  inp.value = before + insert + after;
  const caret = (before + insert).length;
  inp.setSelectionRange(caret, caret);
  closeMentionPop();
  autoGrow();
  inp.focus();
}

/* ---------- sending text ---------- */
async function send(override) {
  const inp = $("ycInput");
  if (!inp) return;
  const isCard = typeof override === "string";   // share cards skip the composer box entirely
  const text = isCard ? override : shortcodeToEmoji(inp.value.trim());
  if (!text || !state.ready || !state.name) return;
  if (!sessionStarted) { say("You need to log in to chat."); return; }
  if (state.kicked) { say("You've been removed from the chat."); return; }
  if (state.muted)  { say("You're muted in chat."); return; }

  if (isCard && compose.mode === "edit") { say("Finish or cancel your edit first."); return; }

  if (!isCard) {
    inp.value = "";
    autoGrow();
    closeMentionPop();
    stopTyping();
  }

  if (compose.mode === "edit") { await saveEdit(text); return; }

  const { ref, push, update } = dbfns;
  const mentions = isCard ? [] : findMentions(text);
  const payload = { uid: state.uid, name: state.name, text, ts: Date.now() };
  if (mentions.length) payload.mentions = mentions;
  if (compose.mode === "reply" && compose.target) {
    payload.replyTo = {
      key:  compose.target.key,
      uid:  compose.target.uid || null,
      name: compose.target.name || nameFor(compose.target.uid) || "someone",
      text: excerptOf(compose.target)
    };
  }
  const wasReply = compose.mode === "reply";

  try {
    if (state.view === "thread" && state.openThread) {
      const other = state.openThread.uid;
      const tid = threadId(state.uid, other);
      const pushed = await push(ref(db, `${msgsPath(tid)}`), payload);
      bumpThreadMeta(tid, pushed && pushed.key);   // tells other clients their cache is stale
      const preview = previewText(text).slice(0, 60);
      if (isGroupId(other)) {
        await touchGroup(other, preview, payload.ts);
      } else {
        await update(ref(db, `${ROOT}/dmIndex/${state.uid}/${other}`), {
          name: state.openThread.name, lastText: preview, lastTs: payload.ts, lastFrom: state.uid
        });
        await update(ref(db, `${ROOT}/dmIndex/${other}/${state.uid}`), {
          name: state.name, lastText: preview, lastTs: payload.ts, lastFrom: state.uid
        });
      }
      markThreadRead(other, payload.ts);
    } else {
      await push(ref(db, `${ROOT}/room`), payload);
    }
    if (wasReply) cancelCompose();
  } catch (err) {
    console.error("[chat] send failed", err);
    if (!isCard) {
      inp.value = text;   // don't eat the message
      autoGrow();
    }
    say("Message didn't send — check your Firebase rules.");
  }
}

function autoGrow() {
  const inp = $("ycInput");
  if (!inp) return;
  inp.style.height = "auto";
  inp.style.height = Math.min(inp.scrollHeight, 140) + "px";
}

/* ---------- announcements (persistent, set from the control panel) ---------- */
function listenAnnouncement() {
  const { ref, onValue } = dbfns;
  onValue(ref(db, `${ROOT}/announcement`), (snap) => {
    const a = snap.val();
    const bar = $("ycAnnounce");
    const closeBtn = $("ycAnnounceClose");
    if (closeBtn) closeBtn.style.display = "";
    if (!a || !a.text) { if (bar) bar.classList.remove("show"); return; }
    if (localStorage.getItem("yc_announce_dismissed") === String(a.id)) return;
    $("ycAnnounceText").textContent = a.text;
    bar.classList.add("show");
    bar.dataset.id = a.id;
  });
}

function dismissAnnouncement() {
  const bar = $("ycAnnounce");
  if (bar) {
    localStorage.setItem("yc_announce_dismissed", bar.dataset.id || "");
    bar.classList.remove("show");
  }
}

/* ==========================================================================
   ADMIN — in-app control panel
   Anyone whose chat uid is in ADMIN_UIDS gets a floating "Admin" button that
   opens everything the standalone control panel can do: roster, mute/ban,
   banners, toasts, announcements, system DMs, remote commands, update nudges,
   and deleting room/announcement messages.

   NOTE: this only gates the UI. What actually lets a write through is your
   Firebase Realtime Database rules (same as the standalone panel).
   ========================================================================== */
const ADMIN_UIDS = ["uu9n8ldd2"];
function isAdmin() { return !!state.uid && ADMIN_UIDS.includes(state.uid); }

function initAdmin() {
  if (!isAdmin() || !db || !dbfns) return null;
  if (document.getElementById("ycAdmOverlay")) return null;

  const { ref, onValue, push, set: dbSet, update, remove, get, query, limitToLast } = dbfns;
  const SYS_UID = "system", SYS_NAME = "Youtify";

  let open = false;
  let people = {}, profiles = {}, moderation = {}, roomMsgs = {}, newsMsgs = {}, banner = null;
  const unsubs = [];

  /* ---------- tiny dom helper ---------- */
  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    if (props) Object.entries(props).forEach(([k, v]) => {
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
    });
    kids.flat().forEach((c) => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return e;
  }
  const $a = (id) => document.getElementById(id);
  const fmtTime = (ts) => ts ? new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "";
  function ago(ts) {
    if (!ts) return "";
    const s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (s < 60) return s + "s";
    if (s < 3600) return Math.floor(s / 60) + "m";
    return Math.floor(s / 3600) + "h";
  }
  const errMsg = (e) => (e && e.message ? e.message : String(e));

  /* ---------- versions (segment-wise, so 1.1.10 > 1.2.0 can't happen) ---------- */
  function parseVer(v) {
    return String(v || "").trim().replace(/^v/i, "").split(/[.\-+]/).map((n) => parseInt(n, 10)).filter((n) => !isNaN(n));
  }
  function cmpVer(a, b) {
    const x = parseVer(a), y = parseVer(b);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const d = (x[i] || 0) - (y[i] || 0);
      if (d) return d < 0 ? -1 : 1;
    }
    return 0;
  }
  function latestVer() {
    const v = (localStorage.getItem("yc_panel_latest") || "").trim();
    return parseVer(v).length ? v : String(state.version || version || "0");
  }
  function verState(p) {
    if (!p || !p.version) return "unknown";
    const c = cmpVer(p.version, latestVer());
    return c < 0 ? "stale" : c > 0 ? "ahead" : "ok";
  }
  const isOutdated = (p) => { const s = verState(p); return s === "stale" || s === "unknown"; };

  /* ---------- moderation helpers ---------- */
  const modOf = (u) => moderation[u] || {};
  const isMuted = (u) => !!modOf(u).muted;
  const isBanned = (u) => !!modOf(u).banned;
  const isAdm = (u) => ADMIN_UIDS.includes(u);
  const nameOf = (u) => (people[u] && people[u].name) || (profiles[u] && profiles[u].name) || modOf(u).name || u;

  /* ---------- log ---------- */
  function logLine(text) {
    const box = $a("ycAdmLog"); if (!box) return;
    const e = box.querySelector(".empty"); if (e) e.remove();
    box.prepend(h("div", { class: "ycAdmLogRow" }, h("span", { class: "t", text: fmtTime(Date.now()) }), h("span", { text })));
  }

  /* ---------- commands ---------- */
  function target() { const s = $a("ycAdmTarget"); return (s && s.value) || "all"; }
  function targetLabel() { const t = target(); return t === "all" ? "everyone" : nameOf(t); }

  async function pushCmd(type, payload, overrideTarget) {
    await push(ref(db, `${ROOT}/commands`), {
      type, payload: payload ?? null, target: overrideTarget || target(), ts: Date.now(), from: state.uid
    });
    try {   // keep the list from growing forever
      const snap = await get(query(ref(db, `${ROOT}/commands`), limitToLast(200)));
      const all = snap.val() || {};
      const cutoff = Date.now() - 60 * 60 * 1000;
      Object.entries(all).forEach(([k, v]) => { if ((v.ts || 0) < cutoff) remove(ref(db, `${ROOT}/commands/${k}`)); });
    } catch (e) {}
  }

  async function guarded(label, fn) {
    try { await fn(); }
    catch (e) {
      console.error("[admin]", label, e);
      logLine(label + " failed: " + errMsg(e));
      alert(label + " failed.\n\n" + errMsg(e) + "\n\nIf this says permission denied, your Realtime Database rules are blocking it.");
    }
  }

  async function setModeration(uid, patch, alsoCommand) {
    if (!uid) return;
    const known = (people[uid] && people[uid].name) || (profiles[uid] && profiles[uid].name) || modOf(uid).name;
    await update(ref(db, `${ROOT}/moderation/${uid}`), { uid, ...(known ? { name: known } : {}), ...patch, ts: Date.now() });
    if (alsoCommand) { try { await pushCmd(alsoCommand, null, uid); } catch (e) {} }
  }
  const toggleMute = (uid) => guarded("Mute", async () => {
    if (isAdm(uid)) { logLine("Can't restrict an admin."); return; }
    const on = !isMuted(uid);
    await setModeration(uid, { muted: on }, on ? "mute" : "unmute");
    logLine(`${on ? "Muted" : "Unmuted"} ${nameOf(uid)}`);
  });
  const toggleBan = (uid) => guarded("Ban", async () => {
    if (isAdm(uid)) { logLine("Can't restrict an admin."); return; }
    const on = !isBanned(uid);
    if (on && !confirm(`Ban ${nameOf(uid)}? They stay banned until you undo it.`)) return;
    await setModeration(uid, { banned: on }, on ? "kick" : null);
    logLine(`${on ? "Banned" : "Unbanned"} ${nameOf(uid)}`);
  });

  /* nudge people on old builds once per version */
  const NUDGE_KEY = "yc_panel_nudged";
  let nudged = new Set();
  try { nudged = new Set(JSON.parse(localStorage.getItem(NUDGE_KEY) || "[]")); } catch (e) {}
  function rememberNudge(k) {
    nudged.add(k);
    try { localStorage.setItem(NUDGE_KEY, JSON.stringify([...nudged].slice(-300))); } catch (e) {}
  }
  async function nudgeUpdate(p, manual) {
    if (!p || !p.uid) return false;
    const key = p.uid + "@" + (p.version || "unknown");
    if (!manual && nudged.has(key)) return false;
    rememberNudge(key);
    await pushCmd("announce", `Update Available! ${p.version || "unknown"} -> ${latestVer()}`, p.uid);
    return true;
  }
  const outdatedPeople = () => Object.values(people).filter((p) => p && p.uid && p.uid !== state.uid && isOutdated(p));
  async function autoNotifyPass() {
    if (localStorage.getItem("yc_panel_autonotify") !== "1") return;
    for (const p of outdatedPeople()) {
      try { if (await nudgeUpdate(p, false)) logLine(`Auto-notified ${p.name || p.uid} (v${p.version || "unknown"} -> ${latestVer()})`); } catch (e) {}
    }
  }

  /* ---------- broadcast ---------- */
  const text = () => ($a("ycAdmText").value || "").trim();
  const clearText = () => { $a("ycAdmText").value = ""; };

  const sendBanner = () => guarded("Banner", async () => {
    const t = text(); if (!t) return;
    const id = Date.now();
    if (target() === "all") await dbSet(ref(db, `${ROOT}/announcement`), { text: t, id, ts: id });  // persistent
    await pushCmd("announce", t);
    logLine(`Banner → ${targetLabel()}: ${t}`);
    clearText();
  });
  const takeBannerDown = () => guarded("Take down", async () => {
    await remove(ref(db, `${ROOT}/announcement`));
    await pushCmd("clearAnnounce", null, "all");
    logLine("Took the banner down");
  });
  const sendToast = () => guarded("Toast", async () => {
    const t = text(); if (!t) return;
    await pushCmd("toast", t);
    logLine(`Toast → ${targetLabel()}: ${t}`);
    clearText();
  });
  const postToNews = () => guarded("Post", async () => {
    const t = text(); if (!t) return;
    await push(ref(db, `${ROOT}/news`), { uid: SYS_UID, name: "Daniel", text: t, ts: Date.now(), system: true, kind: "announce" });
    logLine(`Posted to announcements: ${t}`);
    clearText();
  });
  const sendDM = (puid) => guarded("DM", async () => {
    const t = text(); if (!t) return;
    if (!puid || puid === "all") { alert("Pick a person in the target dropdown first."); return; }
    const payload = { uid: SYS_UID, name: SYS_NAME, text: t, ts: Date.now() };
    const tid = threadId(SYS_UID, puid);
    const preview = t.slice(0, 60);
    const theirName = nameOf(puid);
    await push(ref(db, `${ROOT}/dm/${tid}`), payload);
    // both sides of the index, otherwise it never shows in their DM list
    await update(ref(db, `${ROOT}/dmIndex/${puid}/${SYS_UID}`), { name: SYS_NAME, lastText: preview, lastTs: payload.ts, lastFrom: SYS_UID });
    await update(ref(db, `${ROOT}/dmIndex/${SYS_UID}/${puid}`), { name: theirName, lastText: preview, lastTs: payload.ts, lastFrom: SYS_UID });
    try { await update(ref(db, `${ROOT}/profiles/${SYS_UID}`), { uid: SYS_UID, name: SYS_NAME, bio: "Messages from Youtify.", ts: Date.now() }); } catch (e) {}
    logLine(`DM → ${theirName}: ${t}`);
    clearText();
  });
  const mainSend = () => { const t = target(); return t === "all" ? postToNews() : sendDM(t); };

  const remote = (type, payload, overrideTarget) => guarded(type, async () => {
    const who = overrideTarget ? nameOf(overrideTarget) : targetLabel();
    if ((type === "kick" || type === "reload") && !confirm(`${type} — ${who}?`)) return;
    await pushCmd(type, payload, overrideTarget);
    logLine(`${type}${payload ? " (" + payload + ")" : ""} → ${who}`);
  });

  /* ---------- delete / clear ---------- */
  const delRoom = (key, who) => guarded("Delete", async () => {
    await remove(ref(db, `${ROOT}/room/${key}`)); logLine(`Deleted a message from ${who || "someone"}`);
  });
  const delNews = (key) => guarded("Delete", async () => {
    await remove(ref(db, `${ROOT}/news/${key}`)); logLine("Deleted an announcement");
  });
  const clearRoom = () => guarded("Clear room", async () => {
    if (!confirm("Delete every message in the room?")) return;
    await remove(ref(db, `${ROOT}/room`)); logLine("Cleared the room");
  });
  const clearNews = () => guarded("Clear announcements", async () => {
    if (!confirm("Delete every announcement?")) return;
    await remove(ref(db, `${ROOT}/news`)); logLine("Cleared the announcements");
  });

  /* ---------- skeleton ---------- */
  const launchers = document.querySelectorAll("#sidebar [data-admin-launcher]");
  let returnFocus;
  function openFromNav(event) {
    const menu = event.currentTarget.closest("[popover]");
    returnFocus = menu ? $a("layoutMobileToolsToggle") : event.currentTarget;
    menu?.hidePopover();
    toggle(true);
  }
  for (const launcher of launchers) {
    launcher.hidden = false;
    launcher.addEventListener("click", openFromNav);
  }
  const overlay = h("div", { id: "ycAdmOverlay", class: "app-dialog-overlay", onclick: (e) => { if (e.target === overlay) toggle(false); } });
  const panel = h("div", { id: "ycAdm", class: "app-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "ycAdmTitle" });
  overlay.appendChild(panel);
  document.body.append(overlay);
  overlay.addEventListener("keydown", event => Utils.handleDialogKeys(event, overlay, () => toggle(false)));

  function toggle(on) {
    open = on;
    overlay.classList.toggle("active", on);
    if (on) {
      build();
      panel.querySelector(".top button").focus({ preventScroll: true });
    } else {
      returnFocus?.focus({ preventScroll: true });
    }
  }

  /* The skeleton (inputs) is built once so typing isn't wiped by live updates;
     only the data-driven lists below it get re-rendered. */
  let built = false;
  function build() {
    if (built) { renderAll(); return; }
    built = true;
    const sel = h("select", { id: "ycAdmTarget", onchange: () => { updateMainBtn(); } }, h("option", { value: "all", text: "Everyone" }));
    const ver = h("input", { type: "text", id: "ycAdmLatest", spellcheck: "false", value: latestVer() });
    ver.addEventListener("change", () => {
      const v = ver.value.trim();
      if (!parseVer(v).length) { ver.value = latestVer(); return; }   // typo guard
      localStorage.setItem("yc_panel_latest", v);
      logLine(`Latest version set to ${v}`);
      renderAll(); autoNotifyPass();
    });
    const auto = h("input", { type: "checkbox", id: "ycAdmAuto" });
    auto.checked = localStorage.getItem("yc_panel_autonotify") === "1";
    auto.addEventListener("change", () => {
      localStorage.setItem("yc_panel_autonotify", auto.checked ? "1" : "0");
      logLine(auto.checked ? "Auto-notify on" : "Auto-notify off");
      autoNotifyPass();
    });
    const themeIn = h("input", { type: "text", id: "ycAdmTheme", "aria-label": "Theme name", placeholder: "theme name" });
    const renameIn = h("input", { type: "text", id: "ycAdmRename", "aria-label": "New chat name", placeholder: "new chat name (pick a person)" });

    const navigation = h("nav", { class: "admin-nav", "aria-label": "Admin sections" });
    function page(key, label, ...cards) {
      const id = "ycAdmPage-" + key;
      const section = h("section", { id, class: "admin-page app-dialog-body dialog-stack", "aria-label": label }, ...cards);
      section.hidden = key !== "people";
      navigation.append(h("button", {
        type: "button", "aria-controls": id, "aria-pressed": String(!section.hidden),
        onclick: () => {
          for (const button of navigation.children) {
            const targetId = button.getAttribute("aria-controls");
            const active = targetId === id;
            $a(targetId).hidden = !active;
            button.setAttribute("aria-pressed", String(active));
          }
        }
      }, label));
      return section;
    }

    panel.append(
      h("header", { class: "top app-dialog-header" }, h("h2", { id: "ycAdmTitle", class: "app-dialog-title", text: "Admin panel" }), h("span", { id: "ycAdmPulse" }), h("span", { class: "sp" }),
        h("button", { class: "app-dialog-close", type: "button", "aria-label": "Close admin panel", onclick: () => toggle(false) }, "×")),
      h("div", { class: "admin-workspace" }, navigation,
        page("people", "People",
          h("section", { class: "dialog-card" },
            h("h3", { class: "dialog-card-title" }, "Who's connected"),
            h("div", { class: "ver" }, h("label", { for: "ycAdmLatest", text: "Latest version" }), ver, h("label", null, auto, "Auto-notify people on old versions")),
            h("div", { id: "ycAdmUpd" }),
            h("div", { id: "ycAdmRoster" })),

          h("section", { class: "dialog-card" },
            h("div", { class: "admin-card-header" },
              h("h3", { class: "dialog-card-title" }, "Restrictions"),
              h("p", { class: "dialog-card-description" }, "Persists across refreshes")),
            h("div", { id: "ycAdmMods" }))),

        page("controls", "Controls",
          h("section", { class: "dialog-card" },
            h("h3", { class: "dialog-card-title" }, "Broadcast"),
            h("label", { for: "ycAdmTarget", text: "Send to" }), sel,
            h("div", { id: "ycAdmBanner" }),
            h("label", { for: "ycAdmText", text: "Announcement" }),
            h("textarea", { id: "ycAdmText", placeholder: "Announce an update or smth :\\" }),
            h("div", { class: "row" },
              h("button", { class: "pri", type: "button", onclick: sendBanner }, "Show banner"),
              h("button", { type: "button", onclick: sendToast }, "Send as toast"),
              h("button", { type: "button", id: "ycAdmMain", onclick: mainSend }, "Post to announcements"))),

          h("section", { class: "dialog-card" },
            h("div", { class: "admin-card-header" },
              h("h3", { class: "dialog-card-title" }, "Remote control"),
              h("p", { class: "dialog-card-description" }, "Uses the recipient selected in Broadcast.")),
            h("div", { class: "row", style: "margin-top:0" },
              h("button", { type: "button", onclick: () => remote("play") }, "Play"),
              h("button", { type: "button", onclick: () => remote("pause") }, "Pause"),
              h("button", { type: "button", onclick: () => remote("prev") }, "Previous"),
              h("button", { type: "button", onclick: () => remote("next") }, "Next"),
              h("button", { type: "button", onclick: () => remote("changelog") }, "Changelog"),
              h("button", { class: "dng", type: "button", onclick: () => remote("reload") }, "Reload")),
            h("div", { class: "row" }, themeIn, h("button", { type: "button", style: "flex-shrink:0", onclick: () => { const v = themeIn.value.trim(); if (v) remote("theme", v); } }, "Set theme")),
            h("div", { class: "row" }, renameIn, h("button", { type: "button", style: "flex-shrink:0", onclick: () => {
              const v = renameIn.value.trim();
              if (!v) return;
              if (target() === "all") { alert("Pick a person in the target dropdown first."); return; }
              remote("rename", v);
            } }, "Rename")))),

        page("activity", "Activity",
          h("section", { class: "dialog-card" },
            h("div", { class: "admin-card-header" },
              h("h3", { class: "dialog-card-title" }, "Announcements"),
              h("button", { class: "dng", type: "button", onclick: clearNews }, "Clear all")),
            h("div", { class: "feed", id: "ycAdmNews" })),

          h("section", { class: "dialog-card" },
            h("div", { class: "admin-card-header" },
              h("h3", { class: "dialog-card-title" }, "Room chat"),
              h("button", { class: "dng", type: "button", onclick: clearRoom }, "Clear all messages")),
            h("div", { class: "feed", id: "ycAdmRoom" })),

          h("section", { class: "dialog-card" },
            h("h3", { class: "dialog-card-title" }, "Log"),
            h("div", { class: "feed", id: "ycAdmLog", style: "max-height:180px" }, h("div", { class: "empty", text: "Nothing sent yet." }))))
      )
    );
    renderAll();
  }

  function updateMainBtn() {
    const b = $a("ycAdmMain");
    if (b) b.textContent = target() === "all" ? "Post to announcements" : "Send DM";
  }

  /* ---------- renderers ---------- */
  function mkBtn(label, fn, danger) {
    return h("button", { type: "button", class: danger ? "dng" : "", onclick: fn }, label);
  }

  function renderTargets() {
    const sel = $a("ycAdmTarget"); if (!sel) return;
    const keep = sel.value;
    sel.innerHTML = "";
    sel.appendChild(h("option", { value: "all", text: "Everyone" }));
    Object.values(people).filter(Boolean).forEach((p) => sel.appendChild(h("option", { value: p.uid, text: p.name || p.uid })));
    sel.value = [...sel.options].some((o) => o.value === keep) ? keep : "all";   // person may have gone offline
    updateMainBtn();
  }

  function renderRoster() {
    const box = $a("ycAdmRoster"); if (!box) return;
    const list = Object.values(people).filter(Boolean);
    const pulse = $a("ycAdmPulse"); if (pulse) pulse.textContent = list.length + " online";
    box.innerHTML = "";
    if (!list.length) { box.appendChild(h("div", { class: "empty", text: "Nobody has Youtify open right now." })); return; }
    list.sort((a, b) => (a.joined || 0) - (b.joined || 0)).forEach((p) => {
      const vs = verState(p);
      const mine = p.uid === state.uid;
      const row = h("div", { class: "person" + (isMuted(p.uid) || isBanned(p.uid) ? " restricted" : (isOutdated(p) ? " stale" : "")) });
      const meta = h("div", { class: "meta" }, `joined ${fmtTime(p.joined)} · seen ${ago(p.lastSeen)} ago · v${p.version || "unknown"}`,
        h("span", { class: "tag " + vs, text: vs === "ok" ? "up to date" : vs === "stale" ? "outdated" : vs === "ahead" ? "ahead" : "unknown" }));
      if (isMuted(p.uid)) meta.appendChild(h("span", { class: "tag m", text: "muted" }));
      if (isBanned(p.uid)) meta.appendChild(h("span", { class: "tag m", text: "banned" }));
      if (isAdm(p.uid)) meta.appendChild(h("span", { class: "tag", text: "admin" }));
      const acts = h("div", { class: "acts" });
      if (!isAdm(p.uid)) {
        acts.append(mkBtn(isMuted(p.uid) ? "Unmute" : "Mute", () => toggleMute(p.uid)));
        acts.append(mkBtn(isBanned(p.uid) ? "Unban" : "Ban", () => toggleBan(p.uid), !isBanned(p.uid)));
      }
      if (!mine && isOutdated(p)) acts.append(mkBtn("Update", () => guarded("Update nudge", async () => { await nudgeUpdate(p, true); logLine(`Nudged ${p.name || p.uid}`); })));
      row.append(
        h("div", { class: "mid" },
          h("div", null, h("span", { class: "nm", text: p.name || "unnamed" }), h("span", { class: "id", text: p.uid })),
          h("div", { class: "tr", text: p.track || "nothing playing" }), meta),
        acts);
      box.appendChild(row);
    });
  }

  function renderUpdBar() {
    const box = $a("ycAdmUpd"); if (!box) return;
    const list = outdatedPeople();
    box.innerHTML = "";
    if (!list.length) return;
    box.appendChild(h("div", { class: "updbar" },
      h("div", { class: "txt" }, h("b", { text: list.length === 1 ? "1 person" : `${list.length} people` }), " on an older version",
        h("div", { style: "opacity:.6;font-size:12px", text: list.map((p) => `${p.name || p.uid} (v${p.version || "unknown"})`).join(", ") })),
      mkBtn("Notify all", () => guarded("Notify all", async () => {
        const l = outdatedPeople();
        for (const p of l) await nudgeUpdate(p, true);
        logLine(`Nudged ${l.length} outdated ${l.length === 1 ? "person" : "people"}`);
      }))));
  }

  function renderMods() {
    const box = $a("ycAdmMods"); if (!box) return;
    const rows = Object.keys(moderation).filter((u) => isMuted(u) || isBanned(u));
    box.innerHTML = "";
    if (!rows.length) { box.appendChild(h("div", { class: "empty", text: "Nobody is muted or banned." })); return; }
    rows.sort((a, b) => nameOf(a).localeCompare(nameOf(b))).forEach((uid) => {
      const bits = [];
      if (isMuted(uid)) bits.push("muted");
      if (isBanned(uid)) bits.push("banned");
      const row = h("div", { class: "person restricted", style: "align-items:center" },
        h("div", { class: "mid" }, h("div", { class: "nm", text: nameOf(uid) }),
          h("div", { class: "meta", text: bits.join(" + ") + (people[uid] ? " · online" : " · offline") })),
        h("div", { class: "acts" },
          isMuted(uid) ? mkBtn("Unmute", () => toggleMute(uid)) : null,
          isBanned(uid) ? mkBtn("Unban", () => toggleBan(uid)) : null));
      box.appendChild(row);
    });
  }

  function renderBanner() {
    const box = $a("ycAdmBanner"); if (!box) return;
    box.innerHTML = "";
    if (!banner || !banner.text) return;
    box.appendChild(h("div", { class: "banner" },
      h("div", { style: "opacity:.6;font-size:11px;margin-bottom:4px", text: "Banner currently showing" }),
      h("div", { text: banner.text }),
      h("div", { style: "margin-top:8px" }, mkBtn("Take it down", takeBannerDown, true))));
  }

  function feedList(boxId, val, emptyText, onDelete, who) {
    const box = $a(boxId); if (!box) return;
    const msgs = Object.entries(val || {}).map(([k, v]) => ({ key: k, ...v })).sort((a, b) => (b.ts || 0) - (a.ts || 0));
    box.innerHTML = "";
    if (!msgs.length) { box.appendChild(h("div", { class: "empty", text: emptyText })); return; }
    msgs.forEach((m) => {
      const raw = typeof m.text === "string" ? m.text : "";
      let img = m.image || (m.kind === "image" && m.src) || null;
      if (!img && raw.includes("[ThisIsAnImage]")) {
        const cand = raw.split("[ThisIsAnImage]").join("").trim();
        if (cand.startsWith("data:") || /^https?:/i.test(cand)) img = cand;
      }
      const c = h("div", { class: "c" },
        h("div", { class: "hd" }, h("b", { text: m.system ? "system" : (m.name || who || "someone") }), ` · ${fmtTime(m.ts)}`));
      if (img) {
        c.append(m.caption || "picture");
        const im = h("img", { src: img, alt: "picture", style: "cursor:pointer" });
        im.addEventListener("click", () => window.open(img, "_blank"));
        c.append(im);
      } else c.append(raw);
      box.appendChild(h("div", { class: "msg" }, c, h("button", { type: "button", class: "dng", title: "Delete", onclick: () => onDelete(m) }, "✕")));
    });
  }

  function renderAll() {
    if (!open || !built) return;
    renderTargets(); renderRoster(); renderUpdBar(); renderMods(); renderBanner();
    feedList("ycAdmNews", newsMsgs, "Nothing posted yet.", (m) => delNews(m.key), "Youtify");
    feedList("ycAdmRoom", roomMsgs, "No messages yet.", (m) => delRoom(m.key, m.name), "someone");
  }

  /* little red dot on the button when people are outdated */
  function refreshBadge() {
    const n = outdatedPeople().length;
    for (const launcher of launchers) {
      launcher.querySelector(".yc-nav-pip").textContent = n ? String(n) : "";
      launcher.setAttribute("aria-label", n ? `Admin, ${n} on an older version` : "Admin");
    }
  }

  /* ---------- live data ---------- */
  unsubs.push(onValue(ref(db, `${ROOT}/presence`), (s) => { people = s.val() || {}; refreshBadge(); renderAll(); autoNotifyPass(); }));
  unsubs.push(onValue(ref(db, `${ROOT}/profiles`), (s) => { profiles = s.val() || {}; renderAll(); }));
  unsubs.push(onValue(ref(db, `${ROOT}/moderation`), (s) => { moderation = s.val() || {}; renderAll(); }));
  unsubs.push(onValue(query(ref(db, `${ROOT}/room`), limitToLast(80)), (s) => { roomMsgs = s.val() || {}; renderAll(); }));
  unsubs.push(onValue(query(ref(db, `${ROOT}/news`), limitToLast(80)), (s) => { newsMsgs = s.val() || {}; renderAll(); }));
  unsubs.push(onValue(ref(db, `${ROOT}/announcement`), (s) => { banner = s.val(); renderBanner(); }));
  const tick = setInterval(() => { if (open) renderRoster(); }, 10000);   // keep "seen Xs ago" honest

  /* teardown (called on logout) */
  return function teardownAdmin() {
    clearInterval(tick);
    unsubs.forEach((u) => { try { if (typeof u === "function") u(); } catch (e) {} });
    for (const launcher of launchers) {
      launcher.hidden = true;
      launcher.removeEventListener("click", openFromNav);
    }
    overlay.remove();
  };
}

/* ---------- COMMAND RECEIVER ---------- */
function listenCommands() {
  const { ref, query, limitToLast, onChildAdded } = dbfns;
  const q = query(ref(db, `${ROOT}/commands`), limitToLast(30));
  onChildAdded(q, (snap) => {
    const key = snap.key;
    const cmd = snap.val() || {};
    if (state.seenCommands.has(key)) return;
    state.seenCommands.add(key);

    // ignore anything issued before this tab loaded
    if (!cmd.ts || cmd.ts < BOOT - 3000) return;
    // targeting: "all" or a specific uid
    if (cmd.target && cmd.target !== "all" && cmd.target !== state.uid) return;

    runCommand(cmd);
  });
}

function runCommand(cmd) {
  const p = cmd.payload;
  switch (cmd.type) {
    case "toast":
      say(p || "");
      break;

    case "announce":
      $("ycAnnounceText").textContent = p || "";
      $("ycAnnounce").classList.add("show");
      $("ycAnnounce").dataset.id = cmd.ts;
      if ($("ycAnnounceText").textContent.includes('Update Available!')) {
        $("ycAnnounceClose").style.display = 'none';
        $("ycAnnounceUpBut").innerHTML = `<button class="yc-announce-close" onclick="if (document.referrer) { window.open('${document.referrer}'); window.close(); } else { window.location.reload(); }">Update</button>`;
      }
      say("📢 " + (p || ""));
      break;

    case "clearAnnounce":
      $("ycAnnounce").classList.remove("show");
      break;

    case "theme":
      if (typeof window.changeTheme === "function") { window.changeTheme(p); say("Theme set to " + p); }
      break;

    case "changelog":
      if (typeof window.showChangelogModal === "function") window.showChangelogModal(true);
      break;

    case "reload":
      say("Reloading…");
      setTimeout(() => location.reload(), 1200);
      break;

    case "play":
    case "pause":
      if (typeof window.togglePlay === "function") {
        const au = $("audioPlayer");
        const paused = au ? au.paused : true;
        if ((cmd.type === "play" && paused) || (cmd.type === "pause" && !paused)) window.togglePlay();
      }
      break;

    case "next":
      if (typeof window.nextTrack === "function") window.nextTrack(0, false);
      break;

    case "prev":
      if (typeof window.previousTrack === "function") window.previousTrack();
      break;

    // kept for older panels; the /moderation node is what actually persists
    case "mute":
      if (isAdmin()) break;
      applyMuted(true);
      break;

    case "unmute":
      applyMuted(false);
      break;

    case "kick":
      if (isAdmin()) break;
      applyBanned(true);
      break;

    case "rename":
      if (p) {
        state.name = p;
        localStorage.setItem("yc_name", p);
        publishProfile();
        refreshOwnAvatars();
        say("Your chat name is now " + p);
      }
      break;

    default:
      console.log("[chat] unknown command", cmd);
  }
}

/* ==========================================================================
   SHARED STATS
   Publishes a small summary of your listening stats so other people can see
   them. Album art is deliberately left out — it's base64 and would bloat the
   node badly. Anyone can switch this off from their profile.
   ========================================================================== */

const SHARE_KEY = "yc_share_stats";
let lastStatsSig = null;

function sharingStats() {
  return localStorage.getItem(SHARE_KEY) !== "0";   // on unless they turned it off
}

function statsSource() {
  if (typeof Stats !== "undefined" && Stats) return Stats;
  if (window.Stats) return window.Stats;
  return null;
}

function fmtDur(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  if (h) return h + "h " + m + "m";
  if (m) return m + "m";
  return sec + "s";
}
function ago(ts) {
  if (!ts) return "never";
  const s = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return "just now";
  const m = Math.floor(s / 60); if (m < 60) return m + "m ago";
  const h = Math.floor(m / 60); if (h < 24) return h + "h ago";
  return Math.floor(h / 24) + "d ago";
}

/* squeeze the full StatsManager cache down to something small enough to sync */
function buildStatsSummary() {
  const S = statsSource();
  if (!S || typeof S.getStats !== "function") return null;

  let cache, history;
  try { cache = S.getStats() || {}; history = (typeof S.getHistory === "function" ? S.getHistory() : []) || []; }
  catch (e) { return null; }

  const trackStats = cache.trackStats || {};
  const entries = Object.values(trackStats);

  const tracks = entries
    .slice()
    .sort((a, b) => (b.plays || 0) - (a.plays || 0))
    .slice(0, 8)
    .map((t) => ({
      t: String(t.title  || "Unknown").slice(0, 70),
      a: String(t.artist || "Unknown Artist").slice(0, 50),
      p: t.plays || 0,
      s: Math.round(t.totalTime || 0)
    }));

  const artistPlays = {};
  entries.forEach((t) => {
    const a = ((t.artist || "").split(",")[0] || "").trim() || "Unknown Artist";
    artistPlays[a] = (artistPlays[a] || 0) + (t.plays || 0);
  });
  const artists = Object.entries(artistPlays)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([a, p]) => ({ a: a.slice(0, 50), p }));

  const recent = history.slice(0, 6).map((h) => ({
    t: String(h.title  || "Unknown").slice(0, 70),
    a: String(h.artist || "Unknown Artist").slice(0, 50),
    ts: h.time ? Date.parse(h.time) || null : null
  }));

  return {
    uid: state.uid,
    name: state.name || "unnamed",
    totalPlays: cache.totalPlays || 0,
    totalTime: Math.round(cache.totalTime || 0),
    uniqueTracks: entries.length,
    tracks, artists, recent,
    ts: Date.now()
  };
}

async function publishStats(force) {
  if (!db || !state.name || state.kicked) return;
  const { ref, set, remove } = dbfns;

  if (!sharingStats()) {
    if (lastStatsSig !== "off") {
      lastStatsSig = "off";
      try { await remove(ref(db, `${ROOT}/stats/${state.uid}`)); } catch (e) {}
      try { await remove(ref(db, `${ROOT}/statsFull/${state.uid}`)); } catch (e) {}
    }
    return;
  }

  const summary = buildStatsSummary();
  if (!summary) return;

  // don't spam writes when nothing actually changed
  const sig = JSON.stringify([summary.totalPlays, summary.totalTime, summary.tracks, summary.recent]);
  if (!force && sig === lastStatsSig) return;
  lastStatsSig = sig;

  try { await set(ref(db, `${ROOT}/stats/${state.uid}`), summary); }
  catch (err) { console.error("[chat] stats publish failed", err); }
  pushFullStats();
}

/* A trimmed copy of the real stats, kept server-side so they follow the account
   to another device. Album art is stripped — it's base64 and would balloon the
   node for no benefit. */
function fullStatsPayload() {
  const S = statsSource();
  if (!S || typeof S.getStats !== "function") return null;
  let cache;
  try { cache = S.getStats() || {}; } catch (e) { return null; }
  const tracks = {};
  Object.entries(cache.trackStats || {}).forEach(([uid, t]) => {
    if (!t) return;
    tracks[uid] = {
      title: String(t.title || "").slice(0, 120),
      artist: String(t.artist || "").slice(0, 80),
      plays: t.plays || 0,
      totalTime: Math.round(t.totalTime || 0)
    };
  });
  return { totalPlays: cache.totalPlays || 0, totalTime: Math.round(cache.totalTime || 0), tracks, ts: Date.now() };
}

async function pushFullStats() {
  if (!db || !state.name || !sharingStats()) return;
  const payload = fullStatsPayload();
  if (!payload) return;
  try { await dbfns.set(dbfns.ref(db, `${ROOT}/statsFull/${state.uid}`), payload); }
  catch (err) { console.error("[chat] stats sync failed", err); }
}

/* Pulled once per login and merged into the local store — never replacing it,
   so a device with more history doesn't lose anything. */
async function pullFullStats() {
  if (!db || !state.uid) return;
  const S = statsSource();
  if (!S || typeof S.mergeFromServer !== "function") return;
  try {
    const snap = await dbfns.get(dbfns.ref(db, `${ROOT}/statsFull/${state.uid}`));
    const rec = snap && snap.val();
    if (rec) await S.mergeFromServer(rec);
  } catch (err) {
    console.error("[chat] couldn't load your stats", err);
  }
}

/* ---------- API keys, saved with the account ----------
   Lives at ROOT/keys/<uid>. Newest write wins (by timestamp), so resetting a key
   on one device clears it everywhere instead of coming back from another one. */
const KEYS_TS = "youtifiy_keys_ts";
let keysPushTimer = null;

function localKeys() {
  return {
    api: localStorage.getItem("youtifiy_api_key") || "",
    lyrics: localStorage.getItem("youtifiy_lyrics_key") || ""
  };
}

function keysRef() { return dbfns.ref(db, `${ROOT}/keys/${state.uid}`); }

async function pushKeys() {
  if (!db || !state.authUid || !state.name || state.kicked) return;
  const k = localKeys();
  const ts = Number(localStorage.getItem(KEYS_TS)) || Date.now();
  try {
    await dbfns.set(keysRef(), { api: k.api, lyrics: k.lyrics, ts });
  } catch (err) {
    console.error("[chat] couldn't save your API key to your account", err);
    try { toast("couldn't sync your API key to your account"); } catch (e) {}
  }
}

/* called whenever a key is saved or reset in settings */
function keysChanged() {
  try { localStorage.setItem(KEYS_TS, String(Date.now())); } catch (e) {}
  if (!state.authUid || !state.name) return;      // not logged in — syncs on next login
  clearTimeout(keysPushTimer);
  keysPushTimer = setTimeout(pushKeys, 500);
}

async function pullKeys() {
  if (!db || !state.authUid || !state.uid) return;
  try {
    const snap = await dbfns.get(keysRef());
    const rec = snap && snap.val();
    const k = localKeys();
    const localHas = !!(k.api || k.lyrics);
    const localTs = Number(localStorage.getItem(KEYS_TS)) || 0;

    if (!rec) { if (localHas) { if (!localTs) localStorage.setItem(KEYS_TS, String(Date.now())); await pushKeys(); } return; }

    const serverTs = Number(rec.ts) || 0;
    const serverHas = !!(rec.api || rec.lyrics);

    if (serverTs > localTs) {
      // a key that only exists locally from before this feature shouldn't be wiped by an empty server copy
      if (!localTs && localHas && !serverHas) { localStorage.setItem(KEYS_TS, String(Date.now())); await pushKeys(); return; }
      localStorage.setItem(KEYS_TS, String(serverTs));
      if (typeof window.applySyncedKeys === "function") window.applySyncedKeys(rec.api || "", rec.lyrics || "");
    } else if (localTs > serverTs) {
      await pushKeys();
    }
  } catch (err) {
    console.error("[chat] couldn't load your API key", err);
  }
}

function listenStats() {
  const { ref, onValue } = dbfns;
  return onValue(ref(db, `${ROOT}/stats`), (snap) => {
    state.stats = snap.val() || {};
    if (state.view === "people") schedule("people", renderPeople);
    if (state.view === "profile" && state.openProfile) schedule("profile", () => renderProfile(state.openProfile));
  });
}

function toggleShareStats() {
  const on = !sharingStats();
  localStorage.setItem(SHARE_KEY, on ? "1" : "0");
  paintShareSwitch();
  publishStats(true);
  say(on ? "Your stats are visible to everyone now." : "Your stats are hidden.");
}
function paintShareSwitch() {
  const sw = $("ycShareSwitch");
  if (sw) sw.classList.toggle("on", sharingStats());
}

/* ---------- viewing someone's profile ---------- */
function openProfile(uid) {
  state.openProfile = uid;
  if (uid === state.uid) publishStats(true);
  showView("profile");
  renderProfile(uid);
}
function backFromProfile() {
  if (state.profileFrom === "thread" && state.openThread) return showView("thread");
  if (state.profileFrom === "me") return showView("me");
  showView("people");
}
function dmFromProfile() {
  const uid = state.openProfile;
  if (!uid || uid === state.uid) return;
  openThread(uid, nameFor(uid));
}

function statCard(label, value, wide) {
  const c = document.createElement("div");
  c.className = "yc-stat-card" + (wide ? " wide" : "");
  const v = document.createElement("div"); v.className = "v"; v.textContent = value;
  const k = document.createElement("div"); k.className = "k"; k.textContent = label;
  c.append(v, k);
  return c;
}
function sectionTitle(text) {
  const h = document.createElement("div");
  h.className = "yc-sec-title";
  h.textContent = text;
  return h;
}
function trackRow(rank, title, sub, right) {
  const row = document.createElement("div");
  row.className = "yc-trow";
  if (rank != null) {
    const n = document.createElement("div"); n.className = "n"; n.textContent = String(rank);
    row.append(n);
  }
  const main = document.createElement("div"); main.className = "yc-trow-main";
  const t = document.createElement("div"); t.className = "yc-trow-t"; t.textContent = title;
  main.append(t);
  if (sub) { const a = document.createElement("div"); a.className = "yc-trow-a"; a.textContent = sub; main.append(a); }
  row.append(main);
  if (right != null) {
    const p = document.createElement("div");
    if (typeof right === "string") { p.className = "yc-trow-p"; p.textContent = right; }
    else { p.style.cssText = "color:var(--text-muted);font-size:11px;flex-shrink:0"; p.textContent = right.muted; }
    row.append(p);
  }
  return row;
}

function renderProfile(uid) {
  const box = $("ycProfileScroll");
  if (!box) return;

  const mine = uid === state.uid;
  const prof = (state.profiles || {})[uid] || {};
  const pres = (state.people || {})[uid];
  const nm   = mine ? (state.name || "You") : nameFor(uid, prof.name);
  const bio  = mine ? (state.bio || "") : (prof.bio || "");

  $("ycProfileTitle").textContent = mine ? "Your profile" : "Profile";
  $("ycProfileSub").textContent = pres ? "online" : "offline";
  const dm = $("ycProfileDm");
  if (dm) dm.style.display = mine ? "none" : "";

  box.innerHTML = "";

  /* ---- hero ---- */
  const hero = document.createElement("div");
  hero.className = "yc-hero";
  hero.appendChild(avatarEl(uid, nm));

  const name = document.createElement("div");
  name.className = "yc-hero-name";
  name.textContent = nm;
  hero.appendChild(name);

  const handle = document.createElement("div");
  handle.className = "yc-hero-handle";
  handle.textContent = "@" + handleOf(uid);
  hero.appendChild(handle);

  const bioEl = document.createElement("div");
  bioEl.className = "yc-hero-bio" + (bio ? "" : " empty");
  bioEl.textContent = bio || (mine ? "No bio yet — add one from your profile." : "No bio yet.");
  hero.appendChild(bioEl);

  const track = pres && pres.track;
  const chip = document.createElement("div");
  chip.className = "yc-hero-chip" + (track ? " live" : "");
  if (track) {
    const eq = document.createElement("span");
    eq.className = "yc-eq";
    eq.innerHTML = "<i></i><i></i><i></i>";
    const t = document.createElement("span"); t.className = "t"; t.textContent = track;
    chip.append(eq, t);
  } else {
    const t = document.createElement("span"); t.className = "t";
    t.textContent = pres ? "not playing anything" : "offline";
    chip.append(t);
  }
  hero.appendChild(chip);

  const actions = document.createElement("div");
  actions.className = "yc-hero-actions";
  if (mine) {
    const edit = document.createElement("button");
    edit.className = "accent";
    edit.textContent = "Edit profile";
    edit.onclick = () => showView("me");
    actions.appendChild(edit);
  } else {
    const msg = document.createElement("button");
    msg.className = "accent";
    msg.textContent = "Message";
    msg.onclick = () => openThread(uid, nm);
    actions.appendChild(msg);
  }
  hero.appendChild(actions);
  box.appendChild(hero);

  /* ---- stats ---- */
  const data = (state.stats || {})[uid];

  if (!data) {
    const e = document.createElement("div");
    e.className = "yc-empty";
    e.style.margin = "22px auto";
    e.innerHTML = mine
      ? "No listening stats yet.<br>Play some music and they'll show up here."
      : "<b>" + nm + "</b> isn't sharing their stats.";
    box.appendChild(e);
    return;
  }

  box.appendChild(sectionTitle("Listening"));

  const grid = document.createElement("div");
  grid.className = "yc-stat-grid";
  grid.append(
    statCard("Total plays", (data.totalPlays || 0).toLocaleString()),
    statCard("Listening time", fmtDur(data.totalTime))
  );
  if (data.uniqueTracks) {
    grid.append(statCard("Tracks played", (data.uniqueTracks || 0).toLocaleString()));
    grid.append(statCard("Top artist", (data.artists && data.artists[0] ? data.artists[0].a : "—")));
  } else {
    grid.append(statCard("Top artist", (data.artists && data.artists[0] ? data.artists[0].a : "—"), true));
  }
  box.appendChild(grid);

  if (data.tracks && data.tracks.length) {
    box.appendChild(sectionTitle("Top tracks"));
    data.tracks.forEach((t, i) => {
      box.appendChild(trackRow(i + 1, t.t, t.a, (t.p || 0) + (t.p === 1 ? " play" : " plays")));
    });
  }

  if (data.artists && data.artists.length > 1) {
    box.appendChild(sectionTitle("Top artists"));
    data.artists.forEach((a, i) => {
      box.appendChild(trackRow(i + 1, a.a, null, (a.p || 0) + (a.p === 1 ? " play" : " plays")));
    });
  }

  if (data.recent && data.recent.length) {
    box.appendChild(sectionTitle("Recently played"));
    data.recent.forEach((r) => {
      box.appendChild(trackRow(null, r.t, r.a, r.ts ? { muted: ago(r.ts) } : null));
    });
  }

  const foot = document.createElement("div");
  foot.style.cssText = "font-size:11px;color:var(--text-muted);text-align:center;padding:12px 0 4px";
  foot.textContent = "stats updated " + ago(data.ts);
  box.appendChild(foot);
}

/* quick "message them" button on each person row */
function dmIconBtn(uid, name) {
  const b = document.createElement("button");
  b.className = "yc-statbtn";
  b.title = "Message them";
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.9-.9L3 21l2-4.9A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"></path></svg>';
  b.onclick = (e) => { e.stopPropagation(); openThread(uid, name); };
  return b;
}

function paintBioCount() {
  const el = $("ycMeBio"), c = $("ycMeBioCount");
  if (!el || !c) return;
  const n = (el.value || "").length;
  c.textContent = n + "/160";
  c.classList.toggle("over", n >= 160);
}

/* ---------- panel open/close ---------- */
function applyChatLayout() {
  const panel = $("ycPanel");
  const workspace = $("ycWorkspace");
  document.body.classList.toggle("yc-classic-chat", classicChat);
  $("classicChatToggle").setAttribute("aria-checked", String(classicChat));

  // Move the live panel so the composer, messages and listeners survive a switch.
  if (classicChat) $("ycAnnounce").after(panel);
  else workspace.append(panel);
  workspace.hidden = classicChat || !panel.classList.contains("open");

  closeReactPicker();
  closeEmoji();
  closeShare();
  closeMentionPop();
  if (persistentDmRail() && state.view === "dms") showView("room");
  else { placeDmList(); renderThreads(); }
  sizeMobileChat();
}

function sizeMobileChat() {
  const workspace = $("ycWorkspace");
  if (classicChat || wideChat.matches || !panelIsOpen()) return;
  const playerTop = $("player").getBoundingClientRect().top;
  const chatTop = workspace.getBoundingClientRect().top;
  workspace.style.setProperty("--yc-workspace-height", Math.floor(playerTop - Math.max(0, chatTop) - 8) + "px");
}

function refreshVisible() {
  sizeMobileChat();
  markVisibleRead();
}

function open() {
  $("ycWorkspace").hidden = classicChat;
  $("ycPanel").inert = false;
  $("ycPanel").classList.add("open");
  $("ycNavButton")?.setAttribute("aria-expanded", "true");
  document.body.classList.add("yc-chat-open");
  if (document.body.classList.contains("full-lyrics-open")) closeFullLyricsPlayer();
  if (!chatLoaded) setLoading(true, state.name ? "loading chat…" : "connecting…");
  if (!state.authUid && !configLooksFake()) showGate(defaultGateMode());
  refreshVisible();
  const messages = state.view === "thread" ? $("ycThreadScroll") : $("ycRoomScroll");
  scrollToBottom(messages);
  if (wideChat.matches && state.name && $("ycComposer").style.display !== "none") {
    $("ycInput").focus({ preventScroll: true });
  } else {
    const heading = classicChat ? $("ycPanel").querySelector(".yc-classic-close") : $("ycWorkspace");
    heading?.focus({ preventScroll: true });
  }
}
function close(restoreFocus = false) {
  $("ycWorkspace").hidden = true;
  $("ycPanel").inert = true;
  $("ycPanel").classList.remove("open");
  $("ycNavButton")?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("yc-chat-open");
  closeReactPicker();
  closeEmoji();
  closeShare();
  closeMentionPop();
  stopTyping();
  recountUnread();
  if (restoreFocus) {
    const control = wideChat.matches ? $("ycNavButton") : $("layoutMobileToolsToggle");
    control?.focus({ preventScroll: true });
  }
}
function toggle() { $("ycPanel").classList.contains("open") ? close() : open(); }

/* ---------- login / signup ---------- */
let gateMode = "signup"; // "signup" | "login" | "secure"
let gateBusy = false;

function usernameKey(raw) {
  return (raw || "").trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 24);
}
function pseudoEmail(key) { return key + "@users.youtify.chat"; }

function showGate(mode) {
  markLoaded();
  gateMode = mode;
  showView("gate");
  paintGate();
}

function paintGate() {
  const title = $("ycGateTitle"), sub = $("ycGateSub");
  const nameInp = $("ycNameInput"), pass2 = $("ycPass2Input"),
        switchBtn = $("ycGateSwitch"), submitBtn = $("ycGateSubmit"), note = $("ycGateNote");
  if (note) note.textContent = "";
  if (!nameInp || !title || !sub || !switchBtn || !submitBtn) return;

  if (gateMode === "secure") {
    title.textContent = "Secure your name";
    sub.textContent = `You've used Youtify before without a password. Add one now so nobody else can chat as "${state.name}".`;
    nameInp.value = state.name || "";
    // Editable on purpose. Usernames normalise to [a-z0-9_.-], so two different
    // display names can collide ("Jayden (^w^)" and "Jayden" are both "jayden").
    // Locking this field left those people with no way forward at all.
    nameInp.disabled = false;
    if (pass2) pass2.style.display = "";
    submitBtn.textContent = "Secure my name";
    switchBtn.textContent = "Use a different name instead";
  } else if (gateMode === "login") {
    title.textContent = "Welcome back";
    sub.textContent = "Log in with your username and password.";
    nameInp.disabled = false;
    nameInp.placeholder = "username";
    if (pass2) pass2.style.display = "none";
    submitBtn.textContent = "Log in";
    switchBtn.textContent = "New here? Create an account";
  } else {
    title.textContent = "Join the chat";
    sub.textContent = "Pick a name and password. Everyone with Youtify open sees the same room.";
    nameInp.disabled = false;
    nameInp.placeholder = "username";
    if (pass2) pass2.style.display = "";
    submitBtn.textContent = "Join";
    switchBtn.textContent = "Already have an account? Log in";
  }
  refreshOwnAvatars();
}

function gateSwitchMode() {
  if (gateBusy) return;
  const passI = $("ycPassInput"), pass2I = $("ycPass2Input");
  if (gateMode === "secure") {
    if (!confirm(`Give up the name "${state.name}" and pick a new one instead?`)) return;
    localStorage.removeItem("yc_name");
    localStorage.removeItem("yc_uid");
    state.name = null;
    state.uid = localUid();
    showGate("signup");
  } else {
    showGate(gateMode === "login" ? "signup" : "login");
  }
  if (passI) passI.value = "";
  if (pass2I) pass2I.value = "";
}

function authErrorMessage(err) {
  const code = err && err.code;
  if (code === "auth/email-already-in-use") return "that name's already taken — try logging in, or pick another";
  if (code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/invalid-login-credentials") return "wrong password";
  if (code === "auth/user-not-found") return "no account with that name — check the spelling, or create one";
  if (code === "auth/weak-password") return "password needs to be at least 6 characters";
  if (code === "auth/too-many-requests") return "too many tries — wait a bit and try again";
  if (code === "auth/network-request-failed") return "couldn't reach the server — check your connection";
  if (code === "auth/operation-not-allowed") return "chat login isn't turned on yet — ask the admin to enable Email/Password sign-in in Firebase";
  if (code === "auth/invalid-email") return "that name has characters that won't work — try letters and numbers";
  return "something went wrong — try again";
}

async function gateSubmit() {
  if (gateBusy) return;
  if (!auth || !authfns) { const n = $("ycGateNote"); if (n) n.textContent = "still connecting… try again in a sec"; return; }
  const note = $("ycGateNote");
  const setNote = (t) => { if (note) note.textContent = t; };

  const rawName = gateMode === "secure" ? (state.name || "") : (($("ycNameInput").value || "").trim().slice(0, 24));
  if (!rawName) { setNote("pick a name first 👀"); return; }
  const key = usernameKey(rawName);
  if (!key) {
    setNote("that name needs at least one letter or number — emoji and symbols get stripped");
    const ni = $("ycNameInput"); if (ni) { ni.disabled = false; ni.focus(); }
    return;
  }

  const pass  = ($("ycPassInput").value || "");
  const pass2 = ($("ycPass2Input") ? $("ycPass2Input").value : "") || "";
  if (gateMode !== "login" && pass !== pass2) { setNote("passwords don't match"); return; }
  if (pass.length < 6) { setNote("password needs to be at least 6 characters"); return; }

  gateBusy = true;
  const btn = $("ycGateSubmit"); if (btn) btn.disabled = true;
  setNote(gateMode === "login" ? "logging in…" : "setting up…");

  try {
    const { ref, get, set: dbSet } = dbfns;

    if (gateMode === "login") {
      await authfns.signInWithEmailAndPassword(auth, pseudoEmail(key), pass);
      const snap = await get(ref(db, `${ROOT}/usernames/${key}`));
      const rec = snap.val();
      if (rec && rec.uid) {
        state.uid = rec.uid;
        state.name = rec.name || rawName;
      } else {
        state.name = rawName;
      }
      localStorage.setItem("yc_uid", state.uid);
      localStorage.setItem("yc_name", state.name);

      /* Re-assert who owns this chat uid. If someone registered twice from the
         same browser, the second account inherited the first one's uid while
         accountLinks still pointed at the first — and any rule that checks the
         link against auth.uid then rejects every message they send. Writing it
         on login lets the account they actually use take ownership. */
      try {
        const authUid = auth.currentUser && auth.currentUser.uid;
        if (authUid) {
          const linkRef = ref(db, `${ROOT}/accountLinks/${state.uid}`);
          const cur = await get(linkRef);
          if (cur.val() !== authUid) await dbSet(linkRef, authUid);
        }
      } catch (e) {
        console.warn("[chat] couldn't refresh the account link", e);
      }
    } else {
      // signup, or securing a legacy local name — first make sure nobody already owns it
      const snap = await get(ref(db, `${ROOT}/usernames/${key}`));
      if (snap.exists()) {
        const rec = snap.val() || {};
        const mine = rec.uid && rec.uid === state.uid;
        gateMode = "login";
        paintGate();
        const ni = $("ycNameInput");
        if (ni) { ni.value = rawName; ni.disabled = false; }
        const pi = $("ycPassInput"); if (pi) { pi.value = ""; pi.focus(); }
        setNote(mine
          ? "You've already registered this name — enter your password to log in."
          : `"${key}" is already registered. If it's yours, enter your password. If not, go back and pick a different name.`);
        gateBusy = false; if (btn) btn.disabled = false;
        return;
      }
      /* One account per browser. If this browser's uid is already linked to an
         account, a fresh signup would just be a second account for the same
         person — which is how the Alex/Al3x duplicate happened. Stop it here,
         before Firebase creates anything. Logging out clears the uid, so a
         shared computer can still make a second account on purpose. */
      try {
        const linked = await get(ref(db, `${ROOT}/accountLinks/${state.uid}`));
        if (linked.exists()) {
          gateMode = "login";
          paintGate();
          const ni = $("ycNameInput"); if (ni) { ni.value = ""; ni.disabled = false; ni.focus(); }
          const pi = $("ycPassInput"); if (pi) pi.value = "";
          setNote("This browser already has an account — log in to it. To make a separate one, log out first.");
          gateBusy = false; if (btn) btn.disabled = false;
          return;
        }
      } catch (e) { /* can't tell — let signup continue rather than lock people out */ }

      /* Set the name first. onAuthStateChanged can fire the moment the account
         exists, and if state.name isn't set yet it bounces you back to the gate
         with no session — a race that depends purely on timing. */
      state.name = rawName;
      localStorage.setItem("yc_name", state.name);
      let cred;
      try {
        cred = await authfns.createUserWithEmailAndPassword(auth, pseudoEmail(key), pass);
      } catch (err) {
        state.name = null;
        localStorage.removeItem("yc_name");
        throw err;
      }
      const authUid = cred.user.uid;

      await dbSet(ref(db, `${ROOT}/usernames/${key}`), { uid: state.uid, name: state.name, authUid, ts: Date.now() });
      await dbSet(ref(db, `${ROOT}/accountLinks/${state.uid}`), authUid);
    }

    $("ycPassInput").value = "";
    if ($("ycPass2Input")) $("ycPass2Input").value = "";
    // the observer normally gets here first; this covers the case where it
    // fired before the name was in place
    ensureSession();
    if (sessionStarted) showView("room");
  } catch (err) {
    console.error("[chat] auth failed", err);
    setNote(authErrorMessage(err));
  } finally {
    gateBusy = false;
    if (btn) btn.disabled = false;
  }
}

async function logOut() {
  endSessionLocal();                       // stop every listener and interval
  try { await authfns.signOut(auth); } catch (e) {}
  // the next person on this machine shouldn't inherit the last one's profile
  ["yc_name", "yc_uid", "yc_pfp", "yc_bio", KEYS_TS].forEach((k) => {
    try { localStorage.removeItem(k); } catch (e) {}
  });
  clearTimeout(keysPushTimer);
  // keys are on the account now, so they come back on next login
  try { if (typeof window.applySyncedKeys === "function") window.applySyncedKeys("", ""); } catch (e) {}
  state.name = null;
  state.pfp = null;
  state.bio = "";
  state.uid = localUid();
  state.authUid = null;
  state.muted = false;
  state.kicked = false;
  chatLoaded = false;
  refreshOwnAvatars();
  showGate("signup");
}

/* ---------- wire up ---------- */
window.YoutifyChat = {
  open, close, toggle, send,
  refreshVisible,
  gateSubmit, gateSwitchMode, logOut,
  keysChanged,
  openNewGroup, createGroup, openGroupInfo, closeGroupInfo, deleteGroup, leaveGroup,

  /* Tell someone exactly why they can't send, instead of guessing.
     Have them run YoutifyChat.whyCantIChat() in the console. */
  whyCantIChat() {
    const reasons = [];
    if (configLooksFake()) reasons.push("Chat isn't configured (no Firebase config).");
    if (!db) reasons.push("Not connected to the database yet.");
    if (!state.authUid) reasons.push("Not logged in — no Firebase account on this browser.");
    if (!state.name) reasons.push("No username set.");
    if (!sessionStarted) reasons.push("Session never started, so the chat listeners aren't running.");
    if (state.kicked) reasons.push("You've been banned by the control panel.");
    if (state.muted) reasons.push("You've been muted by the control panel.");
    const inp = $("ycInput");
    if (inp && inp.disabled) reasons.push("The message box is disabled.");
    const info = {
      ok: reasons.length === 0,
      reasons,
      name: state.name,
      uid: state.uid,
      usernameKey: usernameKey(state.name || ""),
      loggedIn: !!state.authUid,
      sessionStarted,
      muted: state.muted,
      banned: state.kicked,
      view: state.view
    };
    console.log("[chat] diagnosis:", info);
    if (reasons.length) say(reasons[0]);
    else say("Everything looks fine on this end.");
    return info;
  },
  tab: (v) => (v === "dms" && state.openThread && state.view === "thread") ? showView("dms") : showView(v),
  dismissAnnouncement,
  openThread,
  sendPicture,
  cancelCompose,
  toggleEmoji, closeEmoji,
  toggleShare, closeShare,
  get emojiState() { return emojiState; },
  toggleReaction,
  startReply,
  startEdit,
  pickAvatar,
  removeAvatar,
  saveProfile,
  openProfile,
  previewProfile: () => { state.profileFrom = "me"; openProfile(state.uid); },
  backFromProfile,
  dmFromProfile,
  toggleShareStats,
  toggleReceipts,
  toggleNotifs,
  startJam, endJam, joinJam, leaveJam,
  get jam() { return jam; },
  publishStats,
  closeLightbox,
  get state() { return state; }
};

document.addEventListener("DOMContentLoaded", () => {
  const inp = $("ycInput");
  if (inp) {
    inp.addEventListener("input", autoGrow);
    /* Swap a completed :shortcode: for the emoji as soon as the closing colon
       is typed, so you can see it worked instead of finding out on send. */
    inp.addEventListener("input", () => {
      const at = inp.selectionStart;
      if (at < 3 || inp.value[at - 1] !== ":") return;
      const before = inp.value.slice(0, at);
      const m = before.match(/:([A-Za-z0-9_+-]{2,}):$/);
      if (!m) return;
      const swapped = shortcodeToEmoji(m[0]);
      if (swapped === m[0]) return;
      const head = before.slice(0, before.length - m[0].length);
      inp.value = head + swapped + inp.value.slice(at);
      const caret = (head + swapped).length;
      inp.setSelectionRange(caret, caret);
      closeMentionPop();
      autoGrow();
    });

    inp.addEventListener("input", updateMentionPop);
    inp.addEventListener("input", () => {
      if (inp.value.trim()) announceTyping();
      else stopTyping();
    });
    inp.addEventListener("blur", () => stopTyping());
    inp.addEventListener("click", updateMentionPop);
    inp.addEventListener("blur", () => setTimeout(closeMentionPop, 120));

    inp.addEventListener("keydown", (e) => {
      if (mention.open) {
        if (e.key === "ArrowDown") { e.preventDefault(); mention.sel = (mention.sel + 1) % mention.items.length; updateMentionPop(); e.stopPropagation(); return; }
        if (e.key === "ArrowUp")   { e.preventDefault(); mention.sel = (mention.sel - 1 + mention.items.length) % mention.items.length; updateMentionPop(); e.stopPropagation(); return; }
        if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); pickMention(mention.sel); e.stopPropagation(); return; }
        if (e.key === "Escape") { e.preventDefault(); closeMentionPop(); e.stopPropagation(); return; }
      }
      // Escape backs out of a reply/edit before anything else
      if (e.key === "Escape" && compose.mode) { e.preventDefault(); cancelCompose(); e.stopPropagation(); return; }
      // up-arrow on an empty box edits your last message, like most chat apps
      if (e.key === "ArrowUp" && !inp.value && !compose.mode) {
        const list = state.view === "thread" ? lastThreadMsgs : lastRoomMsgs;
        const own = (list || []).filter((m) => m.uid === state.uid && !m.system && !imageSrcOf(m) && !cardOf(m));
        if (own.length) { e.preventDefault(); startEdit(own[own.length - 1]); e.stopPropagation(); return; }
      }
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
      e.stopPropagation(); // don't trigger Youtify's keyboard shortcuts while typing
    });
    // paste a picture straight into the box
    inp.addEventListener("paste", (e) => {
      const items = (e.clipboardData || {}).items || [];
      for (const it of items) {
        if (it.kind === "file" && /^image\//.test(it.type)) {
          const f = it.getAsFile();
          if (f) { e.preventDefault(); handlePictureFile(f); }
          return;
        }
      }
    });
  }

  const nameInp = $("ycNameInput");
  if (nameInp) {
    nameInp.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") gateSubmit();
    });
    nameInp.addEventListener("input", () => {
      const av = $("ycGateAv");
      if (av && !state.pfp) av.textContent = initials(nameInp.value);
    });
  }
  [$("ycPassInput"), $("ycPass2Input")].forEach((el) => {
    if (!el) return;
    el.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") gateSubmit();
    });
  });

  const meBio = $("ycMeBio");
  if (meBio) {
    meBio.addEventListener("input", paintBioCount);
    const meHandle = $("ycMeHandle");
    if (meHandle) {
      meHandle.addEventListener("input", paintHandleNote);
      meHandle.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Enter") saveProfile(); });
    }
    meBio.addEventListener("keydown", (e) => e.stopPropagation());
  }

  const meNameInp = $("ycMeName");
  if (meNameInp) meNameInp.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Enter") saveProfile();
  });

  const tScroll = $("ycThreadScroll");
  if (tScroll) tScroll.addEventListener("scroll", () => {
    if (tScroll.scrollTop < 120) loadOlderThread();
  }, { passive: true });

  const eScroll = $("ycEmojiScroll");
  if (eScroll) eScroll.addEventListener("scroll", () => renderEmojiGrid(), { passive: true });

  const eLayer = $("ycEmojiLayer");
  if (eLayer) eLayer.addEventListener("click", (e) => {
    const b = e.target.closest(".yc-emoji-cell");
    if (!b || !b.dataset.ch) return;
    e.stopPropagation();
    const ch = b.dataset.ch;
    rememberEmoji(ch);
    const fn = emojiState.onPick || insertEmojiIntoComposer;
    closeEmoji();
    try { fn(ch); } catch (err) { console.error("[chat] emoji pick failed", err); }
  });

  const eSearch = $("ycEmojiSearch");
  if (eSearch) eSearch.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") { e.preventDefault(); closeEmoji(); const i = $("ycInput"); if (i) i.focus(); }
  });
  if (eSearch) eSearch.addEventListener("input", () => emojiSetView());

  const picInput = $("ycPictureInput");
  if (picInput) picInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    handlePictureFile(f);
  });

  const avInput = $("ycAvatarInput");
  if (avInput) avInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    handleAvatarFile(f);
    e.target.value = "";
  });

  const layoutToggle = $("classicChatToggle");
  if (layoutToggle) {
    try { classicChat = localStorage.getItem(CHAT_LAYOUT_KEY) === "classic"; } catch {}
    if (classicChat) applyChatLayout();
    layoutToggle.addEventListener("click", () => {
      classicChat = !classicChat;
      try { localStorage.setItem(CHAT_LAYOUT_KEY, classicChat ? "classic" : "workspace"); } catch {}
      applyChatLayout();
    });
  }
  $("ycDmSearch")?.addEventListener("input", filterThreads);
  wideChat.addEventListener("change", () => {
    if (persistentDmRail() && state.view === "dms") showView("room");
    else { placeDmList(); renderThreads(); }
    sizeMobileChat();
  });
  window.addEventListener("resize", sizeMobileChat);
  if (typeof ResizeObserver !== "undefined") {
    const player = $("player");
    if (player) new ResizeObserver(sizeMobileChat).observe(player);
  }

  // Drag & drop a picture onto the panel.
  const panel = $("ycPanel");
  if (panel) {
    panel.addEventListener("click", (e) => {
      if (!e.target.closest || !e.target.closest(".yc-react-picker, .yc-msg-actions")) closeReactPicker();
      if (!e.target.closest || !e.target.closest(".yc-emoji-pop, #ycEmojiBtn")) closeEmoji();
      if (!e.target.closest || !e.target.closest(".yc-share-pop, #ycShareBtn")) closeShare();
    });
    panel.addEventListener("dragover", (e) => { e.preventDefault(); });
    panel.addEventListener("drop", (e) => {
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && /^image\//.test(f.type)) { e.preventDefault(); handlePictureFile(f); }
    });
  }

  /* Capture phase on purpose: the composer calls stopPropagation on keydown to
     keep Youtify's shortcuts from firing while you type, and it holds focus by
     default — so a bubbling listener here would never see Escape. */
  document.addEventListener("keydown", (e) => {
    // Ctrl/Cmd + Shift + C toggles the chat
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === "KeyC") { e.preventDefault(); toggle(); }
    if (e.key === "Escape") { closeReactPicker(); closeEmoji(); closeShare(); }
    if (e.key === "Escape" && $("ycLightbox") && $("ycLightbox").classList.contains("show")) {
      e.preventDefault();
      e.stopPropagation();
      closeLightbox();
    }
  }, true);

  ensureShareUi();
  refreshOwnAvatars();
  startTypingTicker();
  setLoading(true, "connecting…");
  boot();
});
})();

/* ===================== topbar.js ===================== */
/* Keep the same search UI on reload, even when songs, queues or views
   rebuild #mainContent. The bottom taskbar layout keeps search in main. */
(function () {
  const slot = document.getElementById('sbSearchSlot');
  const main = document.getElementById('mainContent');
  if (!slot || !main) return;
  const originalGetById = document.getElementById.bind(document);
  let searchBox = slot.querySelector('.search-container');

  // Other app code looks up searchInput by ID; follow the live search box.
  document.getElementById = function (id) {
    if (id === 'searchInput') {
      return main.querySelector('#searchContainer #searchInput') ||
        slot.querySelector('#searchInput') || originalGetById(id);
    }
    return originalGetById(id);
  };

  function sync() {
    const header = main.querySelector('#searchContainer');
    const inMain = header?.querySelector('.search-container');
    const inSlot = slot.querySelector('.search-container');
    const view = typeof currentView !== 'undefined' ? currentView : 'home';

    // Return-to-home rebuilds the entire header. Preserve the typed query
    // while adopting its fresh search box, with the new input listener intact.
    if (inMain && inMain !== searchBox) {
      const oldText = searchBox?.querySelector('#searchInput')?.value;
      const newInput = inMain.querySelector('#searchInput');
      if (oldText && newInput && !newInput.value) newInput.value = oldText;
      searchBox = inMain;
    } else if (!searchBox) {
      searchBox = inSlot || inMain;
    }

    if (view === 'home' && header?.style.display === 'none') {
      header.style.removeProperty('display');
    }

    if (header && searchBox && searchBox.parentElement !== header) {
      header.insertBefore(searchBox, header.firstChild);
    }
  }

  new MutationObserver(sync).observe(main, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['style']
  });
  sync();
  setInterval(sync, 800);
})();

// ===================== Christmas theme + Snake easter egg =====================
class WinterSnakeGame {
  constructor(random = Math.random, size = 20) { this.random = random; this.size = size; this.reset(); }
  reset() {
    const mid = Math.floor(this.size / 2);
    this.body = [{x:mid,y:mid},{x:mid-1,y:mid},{x:mid-2,y:mid}];
    this.direction = {x:1,y:0}; this.turn = null; this.score = 0; this.over = false; this.won = false;
    this.spawnFood();
  }
  spawnFood() {
    const free = [];
    for (let y=0;y<this.size;y++) for(let x=0;x<this.size;x++) {
      if (!this.body.some(part=>part.x===x && part.y===y)) free.push({x,y});
    }
    if (!free.length) { this.food=null; this.over=true; this.won=true; return; }
    this.food=free[Math.min(free.length-1,Math.max(0,Math.floor(this.random()*free.length)))];
  }
  steer(x,y) {
    if (this.over || this.turn || !((x===0&&Math.abs(y)===1)||(y===0&&Math.abs(x)===1)) || (x===-this.direction.x && y===-this.direction.y)) return false;
    this.turn={x,y}; return true;
  }
  step() {
    if(this.over) return;
    if(this.turn) { this.direction=this.turn; this.turn=null; }
    const head={x:this.body[0].x+this.direction.x,y:this.body[0].y+this.direction.y};
    const eats=this.food && head.x===this.food.x && head.y===this.food.y;
    const occupied=eats?this.body:this.body.slice(0,-1);
    if(head.x<0||head.y<0||head.x>=this.size||head.y>=this.size||occupied.some(p=>p.x===head.x&&p.y===head.y)) { this.over=true; return; }
    this.body.unshift(head);
    if(eats) { this.score++; this.spawnFood(); } else this.body.pop();
  }
}

(function installChristmasAndSnake() {
  'use strict';
  if (window.ChristmasTheme) return;
  const root=document.documentElement;
  const read=(key,fallback)=>{try{return localStorage.getItem(key)??fallback;}catch{return fallback;}};
  const save=(key,value)=>{try{localStorage.setItem(key,String(value));}catch{}};
  let enabled=read('youtify_christmas','off')==='on';
  const decor=document.createElement('div');decor.className='xmas-decorations';decor.setAttribute('aria-hidden','true');
  const wire=document.createElement('div');wire.className='xmas-wire';
  const colors=['#ff7781','#f7cc6e','#71be8d','#fff3ce'];
  for(let i=0;i<26;i++){const bulb=document.createElement('i');bulb.className='xmas-bulb';bulb.style.setProperty('--bulb',colors[i%4]);bulb.style.setProperty('--tilt',(i%2?12:-12)+'deg');wire.append(bulb);}
  decor.append(wire);
  for(let i=0;i<24;i++){const flake=document.createElement('i');flake.className='xmas-snow';flake.style.left=((i*37)%100)+'%';flake.style.setProperty('--size',(2+i%4)+'px');flake.style.setProperty('--duration',(13+i%9)+'s');flake.style.setProperty('--delay',(-i*1.7)+'s');decor.append(flake);}
  document.body.append(decor);
  function ensureToggle(){
    if(document.getElementById('christmasBtn'))return;
    const group=document.getElementById('settingsAppearanceToggles');
    if(!group)return;
    const row=document.createElement('div');row.className='setting-toggle-row';
    const label=document.createElement('span');label.className='setting-toggle-label';label.id='christmasToggleLabel';label.textContent='🎄 Christmas Theme';
    const button=document.createElement('button');button.id='christmasBtn';button.className='toggle-slider';button.type='button';button.setAttribute('role','switch');button.setAttribute('aria-labelledby',label.id);button.setAttribute('aria-checked',String(enabled));
    const thumb=document.createElement('span');thumb.className='slider-thumb';button.append(thumb);button.addEventListener('click',()=>setEnabled(!enabled));row.append(label,button);group.append(row);
  }
  function apply(){
    root.classList.toggle('christmas',enabled);
    document.getElementById('christmasBtn')?.setAttribute('aria-checked',String(enabled));
    try{ThemeManager.applyAccentInk();}catch{}
  }
  function setEnabled(value){enabled=!!value;save('youtify_christmas',enabled?'on':'off');apply();}
  window.ChristmasTheme={ensureToggle,setEnabled,isEnabled:()=>enabled};
  ensureToggle();apply();

  let dialog=null,canvas=null,context=null,game=null,timer=null,running=false,restoreFocus=null;
  const storedBest=Number(read('youtify_snake_best','0'));
  let best=Number.isFinite(storedBest)?Math.max(0,storedBest):0;
  const directions={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
  function status(text){dialog.querySelector('.snake-status').textContent=text;}
  function draw(){
    if(!context||!game)return;
    const cell=canvas.width/game.size;
    context.fillStyle='#061a12';context.fillRect(0,0,canvas.width,canvas.height);
    context.strokeStyle='#113123';context.lineWidth=1;
    for(let i=1;i<game.size;i++){context.beginPath();context.moveTo(i*cell,0);context.lineTo(i*cell,canvas.height);context.stroke();context.beginPath();context.moveTo(0,i*cell);context.lineTo(canvas.width,i*cell);context.stroke();}
    game.body.forEach((part,i)=>{context.fillStyle=i===0?'#f1cd79':'#57b781';context.fillRect(part.x*cell+2,part.y*cell+2,cell-4,cell-4);});
    if(game.food){context.fillStyle='#ef7282';context.beginPath();context.arc((game.food.x+.5)*cell,(game.food.y+.5)*cell,cell*.32,0,Math.PI*2);context.fill();}
    dialog.querySelector('[data-score]').textContent=String(game.score);dialog.querySelector('[data-best]').textContent=String(best);
    dialog.querySelector('[data-pause]').textContent=running?'Pause':'Resume';
  }
  function cancelTimer(){clearTimeout(timer);timer=null;}
  function tick(){
    cancelTimer();if(!running||!dialog?.open)return;
    game.step();
    if(game.score>best){best=game.score;save('youtify_snake_best',best);}
    if(game.over){running=false;status(game.won?'You filled the whole board. Nice.':'Game over — try another round.');}
    draw();if(running)timer=setTimeout(tick,Math.max(80,145-game.score*3));
  }
  function start(){cancelTimer();game.reset();running=true;status('Collect the berries. Avoid the walls and your tail.');draw();timer=setTimeout(tick,145);canvas.focus();}
  function pause(){if(!dialog?.open||game.over)return;running=!running;cancelTimer();status(running?'Collect the berries.':'Paused');draw();if(running)timer=setTimeout(tick,Math.max(80,145-game.score*3));}
  function close(){if(!dialog)return;cancelTimer();running=false;if(dialog.open)dialog.close();if(restoreFocus?.isConnected)restoreFocus.focus();}
  function open(){
    
  }
  window.SnakeEasterEgg={open,close};
  let clicks=[];
  document.addEventListener('click',event=>{
    
  },true);
  document.addEventListener('keydown',event=>{
    if(dialog?.open){
      event.stopImmediatePropagation();
      if(event.target.closest?.('button')&&(event.key==='Enter'||event.key===' '))return;
      const key=event.key.toLowerCase(),dir={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'}[key];
      if(dir){event.preventDefault();game.steer(...directions[dir]);}
      else if(key===' '||key==='p'){event.preventDefault();pause();}
      else if(key==='enter'){event.preventDefault();start();}
      else if(key==='escape'){event.preventDefault();close();}
      return;
    }
    if(event.altKey&&event.shiftKey&&event.code==='KeyS'&&!event.target.closest?.('input,textarea,select,[contenteditable="true"]')){event.preventDefault();event.stopImmediatePropagation();open();}
  },true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause();});
})();

// Keyboard access for the library navigation and both playback timelines.
(function improvePlayerAccess() {
    document.querySelectorAll('#sidebar :is(.nav-item, .nav-item-click)[onclick]').forEach(item => {
        const label = item.querySelector('.nav-text, .btn-text')?.textContent.trim() ||
            (item.getAttribute('onclick') === 'DevConsole.toggle()' ? 'Developer console' : '');
        if (label) {
            item.title = label;
            item.setAttribute('aria-label', label);
        }
        item.tabIndex = 0; item.setAttribute('role', 'button');
        item.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); item.click(); }
        });
    });
    const timelines = ['progressBar', 'fullLyricsProgress'].map(id => document.getElementById(id)).filter(Boolean);
    const update = () => timelines.forEach(bar => {
        const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
        bar.setAttribute('aria-valuemax', String(duration));
        bar.setAttribute('aria-valuenow', String(Math.round(audio.currentTime || 0)));
        bar.setAttribute('aria-valuetext', `${Utils.formatTime(audio.currentTime)} of ${Utils.formatTime(duration)}`);
    });
    timelines.forEach(bar => {
        bar.tabIndex = 0; bar.setAttribute('role', 'slider');
        bar.setAttribute('aria-label', 'Playback position'); bar.setAttribute('aria-valuemin', '0');
        bar.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault(); event.stopPropagation();
            if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
            const step = event.shiftKey ? 15 : 5;
            audio.currentTime = event.key === 'Home' ? 0 : event.key === 'End' ? audio.duration :
                Math.max(0, Math.min(audio.duration, audio.currentTime + (event.key === 'ArrowRight' ? step : -step)));
            update();
        });
    });
    [audio, audio2].forEach(player => {
        player.addEventListener('timeupdate', update);
        player.addEventListener('durationchange', update);
    });
    update();
})();

(function improveVolumeAccess() {
    const slider = document.querySelector('.volume-slider');
    if (!slider) return;
    slider.tabIndex = 0; slider.setAttribute('role', 'slider');
    slider.setAttribute('aria-label', 'Volume'); slider.setAttribute('aria-valuemin', '0'); slider.setAttribute('aria-valuemax', '100');
    slider.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault(); event.stopPropagation();
        PlayerController.applyVolume(event.key === 'Home' ? 0 : event.key === 'End' ? 1 :
            currentVolume + (['ArrowLeft', 'ArrowDown'].includes(event.key) ? -.05 : .05));
    });
    PlayerController.updateVolumeUI();
})();


// Load Sidecar on demand from the same deployment as the signed-in app script.
(function bindSidecar() {
  const buttons = document.querySelectorAll('[data-open-sidecar]');
  if (!buttons.length) return;
  const appScript = new URL(document.currentScript?.src || window.YOUTIFY_GATE?.appJs || location.href);
  const asset = new URL('sidecar.js', appScript);
  asset.search = appScript.search;
  let loading;

  function loadSidecar() {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timeout = setTimeout(fail, 15000);
      function fail() {
        clearTimeout(timeout);
        script.remove();
        reject(new Error('Sidecar could not load'));
      }
      script.src = asset.href;
      script.onload = () => {
        clearTimeout(timeout);
        if (window.YoutifySidecar) resolve(window.YoutifySidecar);
        else fail();
      };
      script.onerror = fail;
      document.head.append(script);
    });
  }

  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const mobileTools = button.closest('#layoutMobileTools');
      const trigger = mobileTools ? document.getElementById('layoutMobileToolsToggle') : button;
      mobileTools?.hidePopover();
      try {
        const sidecar = window.YoutifySidecar || await (loading ??= loadSidecar());
        sidecar.open(trigger);
      } catch {
        loading = null;
        toast('Could not open Sidecar. Try again.');
      }
    });
  }
})();
