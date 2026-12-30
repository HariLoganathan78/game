const ROOM_ID = "lalitha-hari-duo-2026";
const STORAGE_KEY = "lalitha_hari_gameland_v3";
const PLAYER_NAMES = { 1: "Lalitha", 2: "Hari" };
const SEAT_PINS = { 1: "1234", 2: "5678" };
const GIPHY_API_KEY = ""; // Optional: paste a GIPHY API key for live web GIF & sticker search

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAsqiuaUZluBJoUGSZcqkD0omJfRZLNtwk",
  authDomain: "duogame-4b384.firebaseapp.com",
  databaseURL: "https://duogame-4b384-default-rtdb.firebaseio.com",
  projectId: "duogame-4b384",
  storageBucket: "duogame-4b384.firebasestorage.app",
  messagingSenderId: "994659707607",
  appId: "1:994659707607:web:040111685b37cbad7d9e92"
};

const FALLBACK_MEDIA = {
  gifs: [
    { title: "Sparkle Heart", url: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif" },
    { title: "Celebrate", url: "https://media.giphy.com/media/26u4cqiYI30juCOGY/giphy.gif" },
    { title: "High Five", url: "https://media.giphy.com/media/s239QJIh56sRW/giphy.gif" }
  ],
  stickers: [
    { title: "Love Star", url: "https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif" },
    { title: "Thumbs Up", url: "https://media.giphy.com/media/111ebonMs90YLu/giphy.gif" },
    { title: "Laughing", url: "https://media.giphy.com/media/10JhviFuU2gWD6/giphy.gif" }
  ]
};

const GAMES = [
  { id: "ttt",  name: "1. Tic-Tac-Toe",         svg: `<svg viewBox="0 0 24 24"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg>` },
  { id: "dab",  name: "2. Dots & Boxes",        svg: `<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1.5"/><circle cx="18" cy="6" r="1.5"/><circle cx="6" cy="18" r="1.5"/><circle cx="18" cy="18" r="1.5"/><path d="M6 6h12v12H6z"/></svg>` },
  { id: "snl",  name: "3. Snakes & Ladders",    svg: `<svg viewBox="0 0 24 24"><path d="M7 3v18M13 3v18M7 7h6M7 12h6M7 17h6M18 4c-2 3 2 5 0 8s2 5 0 8"/></svg>` },
  { id: "pal",  name: "4. Pallanguzhi",         svg: `<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="6"/><circle cx="7" cy="10" r="1.3"/><circle cx="12" cy="10" r="1.3"/><circle cx="17" cy="10" r="1.3"/></svg>` },
  { id: "tod",  name: "5. Truth or Dare",       svg: `<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>` },
  { id: "word", name: "6. Word Building",       svg: `<svg viewBox="0 0 24 24"><path d="M4 19l4-14 4 14M5.5 14h5M15 9h5l-5 10h5"/></svg>` },
  { id: "gw",   name: "7. Guess the Word",      svg: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 12h10M7 16h6"/></svg>` },
  { id: "exit", name: "8. 100-Stone Exit",      svg: `<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3M18 5l2 2"/></svg>` },
  { id: "ludo", name: "9. Ludo (Green/Yellow)", svg: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="2.2"/><circle cx="15.5" cy="15.5" r="2.2"/></svg>` },
  { id: "mem",  name: "10. Memory Challenge",   svg: `<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4.5M12 17h.01"/></svg>` }
];

const LADDERS = { 4: 25, 13: 46, 33: 49, 42: 63, 50: 69, 62: 81, 74: 92 };
const SNAKES  = { 27: 5, 40: 3, 43: 18, 54: 31, 66: 45, 89: 53, 99: 41 };

const STONE_BANKS = {
  Math: [{ q: "12 + 19 = ?", a: "31" }, { q: "9 × 7 = ?", a: "63" }, { q: "100 - 37 = ?", a: "63" }],
  Spelling: [{ q: "Spell 'RAINBOW' in lowercase.", a: "rainbow" }, { q: "Spell 'LANTERN' in lowercase.", a: "lantern" }],
  Riddle: [{ q: "What has hands but cannot clap?", a: "clock" }, { q: "What gets wetter the more it dries?", a: "towel" }],
  GK: [{ q: "Planets in our solar system?", a: "8" }, { q: "Fastest land animal?", a: "cheetah" }],
  Logic: [{ q: "Next: 2, 4, 8, 16, ?", a: "32" }, { q: "3 cats = ? legs", a: "12" }],
  "Tamil/India": [{ q: "Capital of Tamil Nadu?", a: "chennai" }, { q: "RTO code for Dindigul?", a: "tn 57" }],
  Wordplay: [{ q: "Opposite of 'victory'?", a: "defeat" }, { q: "Plural of 'leaf'?", a: "leaves" }]
};
const STONE_CATEGORY_ORDER = ["Math", "Spelling", "Riddle", "GK", "Logic", "Tamil/India", "Wordplay"];
function getStoneQuestion(stone) {
  const type = STONE_CATEGORY_ORDER[(stone - 1) % STONE_CATEGORY_ORDER.length];
  const pool = STONE_BANKS[type];
  const item = pool[Math.floor((stone - 1) / STONE_CATEGORY_ORDER.length) % pool.length];
  return { type, q: item.q, a: item.a };
}

const DICE_FACES = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const LUDO_TRACK_COORDS = [
  [6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],
  [1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],
  [8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],
  [13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]
];
const GREEN_HOME_COORDS  = [[7,1],[7,2],[7,3],[7,4],[7,5]];
const YELLOW_HOME_COORDS = [[1,7],[2,7],[3,7],[4,7],[5,7]];
const RED_HOME_COORDS    = [[7,13],[7,12],[7,11],[7,10],[7,9]];
const BLUE_HOME_COORDS   = [[13,7],[12,7],[11,7],[10,7],[9,7]];
const LUDO_STAR_INDICES = new Set([8, 21, 34, 47]);
const LUDO_SAFE_INDICES = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
const LUDO_HOME_ENTRY_STEP = 52;
const LUDO_MAX_STEP = 56;

const CLIENT_ID = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

let pendingRole = null;
let myRole = null;
let db = null, roomRef = null, eventsRef = null, presenceRef = null, partnerPresenceRef = null;
let partnerOnline = false, hasEnteredRoom = false, seenEventIds = new Set(), bootTime = Date.now();
let activeGame = null, pendingProposal = null, proposalNotice = "";
let memLock = false, palAnimating = false, palCursor = null, exitQaRenderedFor = null, gwSubmitLock = false;
let ludoAnimating = false, ludoHopKey = null, ludoCutAnim = null;
let chatOpen = false, unreadMsgs = 0, mediaTab = "gifs", recognition = null, isRecording = false;
let mediaRecorder = null, voiceChunks = [], isRecordingNote = false, typingTimeout = null, remoteActivityTimer = null;
let state = freshStates();

function buzz(ms = 18) { try { navigator.vibrate?.(ms); } catch {} }

function normalizeState(rawState) {
  const merged = { ...freshStates(), ...(rawState || {}) };
  merged.ludo = normalizeLudoState(merged.ludo);
  return merged;
}

function saveLocalSnapshot() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ activeGame, state }));
  } catch {}
}

function loadLocalSnapshot() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved?.state) state = normalizeState(saved.state);
    if (saved?.activeGame) activeGame = saved.activeGame;
  } catch {}
}
loadLocalSnapshot();

function initFirebase() {
  if (db) return true;
  if (typeof firebase === "undefined" || !FIREBASE_CONFIG.apiKey || FIREBASE_CONFIG.apiKey === "YOUR_API_KEY") {
    return false;
  }
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.database();
  roomRef = db.ref(`rooms/${ROOM_ID}`);
  eventsRef = roomRef.child("events");
  return true;
}

function showSeatLobby() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("lobby").style.display = "flex";
}
window.showSeatLobby = showSeatLobby;

function selectSeatForAuth(role) {
  pendingRole = role;
  document.getElementById("seatBtn1").classList.toggle("active", role === 1);
  document.getElementById("seatBtn2").classList.toggle("active", role === 2);
  document.getElementById("pinTargetName").textContent = PLAYER_NAMES[role];
  document.getElementById("pinError").textContent = "";
  const panel = document.getElementById("pinForm");
  panel.style.display = "flex";
  const inp = document.getElementById("pinInput");
  inp.value = "";
  setTimeout(() => inp.focus(), 40);
}
window.selectSeatForAuth = selectSeatForAuth;

function cancelPinAuth() {
  pendingRole = null;
  document.getElementById("pinForm").style.display = "none";
  document.getElementById("seatBtn1").classList.remove("active");
  document.getElementById("seatBtn2").classList.remove("active");
}
window.cancelPinAuth = cancelPinAuth;

document.getElementById("pinForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!pendingRole) return;
  const val = (document.getElementById("pinInput")?.value || "").trim();
  if (val !== SEAT_PINS[pendingRole]) {
    document.getElementById("pinError").textContent = "Wrong PIN. Lalitha is 1234, Hari is 5678.";
    buzz(45);
    return;
  }
  startConnectingFlow(pendingRole);
});

function startConnectingFlow(role) {
  myRole = role;
  bootTime = Date.now();
  document.getElementById("lobby").style.display = "none";
  document.getElementById("connectScreen").style.display = "flex";
  document.getElementById("connectSpinner").style.display = "flex";
  document.getElementById("connectSuccess").style.display = "none";
  document.getElementById("connectTitle").style.display = "block";
  document.getElementById("connectSub").style.display = "block";
  document.getElementById("connectTitle").textContent = `Connecting ${PLAYER_NAMES[role]}...`;
  document.getElementById("connectSub").textContent = "Joining duogame room via Firebase";

  if (!initFirebase()) {
    setConn(false, "Add Firebase config");
    const sub = document.getElementById("connectSub");
    if (sub) sub.textContent = "Paste your duogame FIREBASE_CONFIG in app.js, or tap Open Home Anyway.";
    return;
  }
  attachFirebaseRoom();
}

function attachFirebaseRoom() {
  const partnerRole = myRole === 1 ? 2 : 1;
  presenceRef = roomRef.child(`presence/p${myRole}`);
  partnerPresenceRef = roomRef.child(`presence/p${partnerRole}`);

  db.ref(".info/connected").on("value", (snap) => {
    const online = !!snap.val();
    if (!online) {
      setConn(false, "Reconnecting...");
      return;
    }
    presenceRef.onDisconnect().remove();
    presenceRef.set({ online: true, at: firebase.database.ServerValue.TIMESTAMP });
    setConn(partnerOnline, partnerOnline ? `Connected — ${PLAYER_NAMES[myRole]}` : `Waiting for ${PLAYER_NAMES[partnerRole]}...`);
  });

  partnerPresenceRef.on("value", (snap) => {
    const wasOnline = partnerOnline;
    partnerOnline = !!snap.val()?.online;
    setConn(partnerOnline, partnerOnline ? `Connected — ${PLAYER_NAMES[myRole]}` : `Waiting for ${PLAYER_NAMES[partnerRole]}...`);
    if (partnerOnline && !hasEnteredRoom) showPairedAnimationThenHome();
    if (wasOnline && !partnerOnline && activeGame) {
      resetAllGames("Partner left — all games reset.");
    }
  });

  roomRef.child("snapshot").once("value", (snap) => {
    const data = snap.val();
    if (data && typeof data === "object") {
      activeGame = data.activeGame ?? activeGame;
      if (data.state) state = normalizeState(data.state);
      pendingProposal = data.pendingProposal || null;
      saveLocalSnapshot();
      if (hasEnteredRoom) {
        renderGameCards(qVal());
        syncLayoutVisibility();
        renderProposalNotice();
        if (activeGame) render();
      }
    }
  });

  eventsRef.orderByChild("ts").startAt(bootTime - 5000).on("child_added", (snap) => {
    const ev = snap.val();
    if (!ev || !ev.id || seenEventIds.has(ev.id)) return;
    seenEventIds.add(ev.id);
    if (ev.senderId === CLIENT_ID) return;
    handleIncomingData(ev.payload);
  });
}

function manualReconnect() {
  if (!myRole) return;
  setConn(false, "Reconnecting...");
  if (!initFirebase()) return;
  presenceRef?.set({ online: true, at: firebase.database.ServerValue.TIMESTAMP });
}
window.manualReconnect = manualReconnect;

function skipConnectWait() { openHomeRoom(); }
window.skipConnectWait = skipConnectWait;

function showPairedAnimationThenHome() {
  buzz(30);
  document.getElementById("connectSpinner").style.display = "none";
  document.getElementById("connectTitle").style.display = "none";
  document.getElementById("connectSub").style.display = "none";
  document.getElementById("connectSuccess").style.display = "flex";
  setTimeout(() => openHomeRoom(), 1100);
}

function openHomeRoom() {
  if (hasEnteredRoom) return;
  hasEnteredRoom = true;
  document.getElementById("connectScreen").style.display = "none";
  document.getElementById("room").style.display = "flex";
  document.getElementById("chatWidget").style.display = "flex";
  renderGameCards("");
  syncLayoutVisibility();
  renderProposalNotice();
  if (activeGame) render();
}

function publishSnapshot() {
  if (!roomRef) return;
  state = normalizeState(state);
  roomRef.child("snapshot").set({
    activeGame,
    state,
    pendingProposal,
    updatedAt: firebase.database.ServerValue.TIMESTAMP
  }).catch(() => {});
}

function send(msg) {
  if (!eventsRef) return;
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  seenEventIds.add(id);
  eventsRef.push({
    id,
    senderId: CLIENT_ID,
    ts: firebase.database.ServerValue.TIMESTAMP,
    payload: msg
  }).catch(() => {});
}

function setConn(on, txt) {
  const dot = document.getElementById("connDot");
  const label = document.getElementById("connText");
  if (dot) dot.className = "dot" + (on ? " on" : "");
  if (label) label.textContent = txt;
}

function resetAllGames(noticeText) {
  exitQaRenderedFor = null;
  ludoAnimating = false;
  ludoHopKey = null;
  ludoCutAnim = null;
  palAnimating = false;
  palCursor = null;
  memLock = false;
  activeGame = null;
  pendingProposal = null;
  state = freshStates();
  proposalNotice = noticeText || "All games reset.";
  saveLocalSnapshot();
  syncLayoutVisibility();
  renderProposalNotice();
}

function handleIncomingData(m) {
  if (!m) return;
  if (m.type === "sync") {
    activeGame = m.activeGame;
    state = normalizeState(m.state);
    pendingProposal = m.pendingProposal || null;
    saveLocalSnapshot();
    renderGameCards(qVal());
    syncLayoutVisibility();
    renderProposalNotice();
    if (activeGame && !ludoAnimating) render();
  }
  if (m.type === "propose") {
    pendingProposal = { gameId: m.gameId, proposer: m.proposer };
    proposalNotice = "";
    renderProposalNotice();
    buzz(20);
  }
  if (m.type === "respond_propose") {
    const gMeta = GAMES.find(x => x.id === m.gameId);
    pendingProposal = null;
    if (m.ok) {
      state[m.gameId] = freshStates()[m.gameId];
      activeGame = m.gameId;
      proposalNotice = `${PLAYER_NAMES[m.responder]} said OK — starting ${gMeta?.name}!`;
      saveLocalSnapshot();
      syncLayoutVisibility();
      renderProposalNotice();
      render();
    } else {
      proposalNotice = `${PLAYER_NAMES[m.responder]} declined ${gMeta?.name}.`;
      syncLayoutVisibility();
      renderProposalNotice();
    }
  }
  if (m.type === "exit_home") {
    resetAllGames(`${PLAYER_NAMES[m.by]} exited — all games reset.`);
  }
  if (m.type === "move") applyMove(m.game, m.payload, false);
  if (m.type === "reset") {
    exitQaRenderedFor = null;
    if (m.game === "gw") {
      const nextSetter = state.gw.winner ? state.gw.setter : 1;
      const fresh = freshStates().gw;
      fresh.setter = nextSetter; fresh.guesser = 3 - nextSetter; fresh.turn = 3 - nextSetter;
      fresh.note = `${PLAYER_NAMES[nextSetter]}: enter a category first.`;
      state.gw = fresh;
    } else state[m.game] = freshStates()[m.game];
    saveLocalSnapshot();
    render();
  }
  if (m.type === "activity") showPartnerActivity(m.from, m.status);
  if (m.type === "chat") {
    clearPartnerActivity();
    addChat(m.from, m.text, true, m.mediaUrl || null, m.audioUrl || null);
  }
}

function showPartnerActivity(from, status) {
  const el = document.getElementById("chatActivity");
  if (!el) return;
  el.textContent = status ? `${PLAYER_NAMES[from] || "Partner"} is ${status}...` : "Voice • Notes • GIFs";
  clearTimeout(remoteActivityTimer);
  if (status) remoteActivityTimer = setTimeout(() => { el.textContent = "Voice • Notes • GIFs"; }, 2600);
}
function clearPartnerActivity() {
  const el = document.getElementById("chatActivity");
  if (el) el.textContent = "Voice • Notes • GIFs";
}

function syncLayoutVisibility() {
  const inGame = !!activeGame;
  document.getElementById("gamesDrawer").style.display = inGame ? "none" : "flex";
  document.getElementById("stage").style.display = inGame ? "flex" : "none";
}

function proposeGame(gameId) {
  if (activeGame) return;
  pendingProposal = { gameId, proposer: myRole };
  proposalNotice = "";
  send({ type: "propose", gameId, proposer: myRole });
  publishSnapshot();
  renderProposalNotice();
}

function respondProposal(ok) {
  if (!pendingProposal) return;
  const gameId = pendingProposal.gameId;
  const gMeta = GAMES.find(x => x.id === gameId);
  pendingProposal = null;
  send({ type: "respond_propose", gameId, ok, responder: myRole });
  if (ok) {
    state[gameId] = freshStates()[gameId];
    activeGame = gameId;
    proposalNotice = `Starting ${gMeta?.name}!`;
    saveLocalSnapshot();
    publishSnapshot();
    syncLayoutVisibility();
    renderProposalNotice();
    render();
  } else {
    proposalNotice = `Declined ${gMeta?.name}.`;
    publishSnapshot();
    syncLayoutVisibility();
    renderProposalNotice();
  }
}
window.respondProposal = respondProposal;

function renderProposalNotice() {
  const box = document.getElementById("proposalNotice");
  if (!box) return;
  if (pendingProposal) {
    const gMeta = GAMES.find(x => x.id === pendingProposal.gameId);
    box.style.display = "flex";
    if (pendingProposal.proposer === myRole) {
      box.innerHTML = `<span>Waiting for <strong>${PLAYER_NAMES[3 - myRole]}</strong> for <strong>${esc(gMeta?.name || "")}</strong>...</span>`;
    } else {
      box.innerHTML = `<span><strong>${PLAYER_NAMES[pendingProposal.proposer]}</strong> wants <strong>${esc(gMeta?.name || "")}</strong>.</span><div class="proposal-actions"><button class="btn ok sm" onclick="respondProposal(true)">Okay</button><button class="btn danger sm" onclick="respondProposal(false)">Not Okay</button></div>`;
    }
    return;
  }
  if (proposalNotice) {
    box.style.display = "flex";
    box.innerHTML = `<span>${esc(proposalNotice)}</span><button class="icon-btn" onclick="proposalNotice='';renderProposalNotice();">✕</button>`;
  } else box.style.display = "none";
}

function exitToHome(broadcast) {
  resetAllGames("Exited to lobby — all games reset.");
  if (broadcast) {
    send({ type: "exit_home", by: myRole });
    publishSnapshot();
  }
}
window.exitToHome = exitToHome;

function toggleChat(forceState) {
  chatOpen = typeof forceState === "boolean" ? forceState : !chatOpen;
  const popup = document.getElementById("chatPopup");
  popup.classList.toggle("open", chatOpen);
  popup.setAttribute("aria-hidden", String(!chatOpen));
  if (chatOpen) { unreadMsgs = 0; updateChatBadge(); setTimeout(() => document.getElementById("chatInput")?.focus(), 40); }
}
window.toggleChat = toggleChat;

function updateChatBadge() {
  const badge = document.getElementById("chatBadge");
  if (unreadMsgs > 0 && !chatOpen) { badge.style.display = "grid"; badge.textContent = String(unreadMsgs); }
  else badge.style.display = "none";
}

document.getElementById("chatInput")?.addEventListener("input", () => {
  send({ type: "activity", from: myRole, status: "typing" });
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => send({ type: "activity", from: myRole, status: "" }), 1800);
});

document.getElementById("chatForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const inp = document.getElementById("chatInput");
  const txt = inp.value.trim();
  if (!txt) return;
  addChat(myRole, txt, false, null, null);
  send({ type: "chat", from: myRole, text: txt, mediaUrl: null, audioUrl: null });
  inp.value = "";
});

function addChat(from, text, isIncoming, mediaUrl, audioUrl) {
  const d = document.createElement("div");
  d.className = "chat-msg";
  d.innerHTML = `<strong class="${from===1?'p1':'p2'}">${PLAYER_NAMES[from] || `Player ${from}`}:</strong> ${text ? esc(text) : ""}`;
  if (mediaUrl) {
    const img = document.createElement("img");
    img.className = "chat-media";
    img.src = mediaUrl;
    img.alt = text || "GIF";
    d.appendChild(img);
  }
  if (audioUrl) {
    const audio = document.createElement("audio");
    audio.className = "chat-audio";
    audio.controls = true;
    audio.src = audioUrl;
    d.appendChild(audio);
  }
  const feed = document.getElementById("chatFeed");
  feed.appendChild(d);
  feed.scrollTop = feed.scrollHeight;
  if (isIncoming && !chatOpen) { unreadMsgs++; updateChatBadge(); buzz(15); }
}

function toggleVoiceInput() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const btn = document.getElementById("micBtn");
  if (!SR) { addChat(myRole, "(Speech-to-text not supported here — use 🎙️ voice note!)", false, null, null); return; }
  if (isRecording && recognition) { recognition.stop(); return; }
  recognition = new SR();
  recognition.lang = "en-IN";
  recognition.interimResults = true;
  isRecording = true;
  btn.classList.add("recording");
  send({ type: "activity", from: myRole, status: "speaking" });
  recognition.onresult = (ev) => {
    document.getElementById("chatInput").value = Array.from(ev.results).map(r => r[0].transcript).join("");
  };
  recognition.onend = () => { isRecording = false; btn.classList.remove("recording"); send({ type: "activity", from: myRole, status: "" }); };
  recognition.onerror = () => { isRecording = false; btn.classList.remove("recording"); };
  recognition.start();
}
window.toggleVoiceInput = toggleVoiceInput;

async function toggleVoiceNote() {
  const btn = document.getElementById("voiceNoteBtn");
  if (isRecordingNote && mediaRecorder) {
    mediaRecorder.stop();
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    addChat(myRole, "(Audio recording unavailable in this browser)", false, null, null);
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    voiceChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    isRecordingNote = true;
    btn.classList.add("recording");
    send({ type: "activity", from: myRole, status: "recording a voice note" });

    mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) voiceChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      isRecordingNote = false;
      btn.classList.remove("recording");
      send({ type: "activity", from: myRole, status: "" });
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(voiceChunks, { type: mediaRecorder.mimeType || "audio/webm" });
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result;
        addChat(myRole, "🎙️ Voice note", false, null, dataUrl);
        if (dataUrl.length < 350000) {
          send({ type: "chat", from: myRole, text: "🎙️ Voice note", mediaUrl: null, audioUrl: dataUrl });
        } else {
          send({ type: "chat", from: myRole, text: "🎙️ Voice note (too long for Realtime DB)", mediaUrl: null, audioUrl: null });
        }
      };
      reader.readAsDataURL(blob);
    };
    mediaRecorder.start();
  } catch {
    addChat(myRole, "(Microphone permission denied)", false, null, null);
  }
}
window.toggleVoiceNote = toggleVoiceNote;

function toggleMediaPicker(force) {
  const picker = document.getElementById("mediaPicker");
  const open = typeof force === "boolean" ? force : picker.style.display === "none";
  picker.style.display = open ? "flex" : "none";
  if (open) searchMedia("");
}
window.toggleMediaPicker = toggleMediaPicker;

function setMediaTab(tab) {
  mediaTab = tab;
  document.getElementById("tabGif").classList.toggle("active", tab === "gifs");
  document.getElementById("tabSticker").classList.toggle("active", tab === "stickers");
  searchMedia(document.getElementById("mediaSearchInput").value.trim());
}
window.setMediaTab = setMediaTab;

document.getElementById("mediaSearchForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  searchMedia(document.getElementById("mediaSearchInput").value.trim());
});

async function searchMedia(query) {
  const box = document.getElementById("mediaResults");
  box.innerHTML = `<span class="muted small">Searching...</span>`;
  let items = FALLBACK_MEDIA[mediaTab] || FALLBACK_MEDIA.gifs;

  if (GIPHY_API_KEY) {
    const endpoint = mediaTab === "stickers" ? "stickers" : "gifs";
    const mode = query ? "search" : "trending";
    const url = `https://api.giphy.com/v1/${endpoint}/${mode}?api_key=${encodeURIComponent(GIPHY_API_KEY)}&q=${encodeURIComponent(query)}&limit=12&rating=pg-13`;
    try {
      const res = await fetch(url);
      const json = await res.json();
      if (Array.isArray(json.data) && json.data.length) {
        items = json.data.map(g => ({
          title: g.title || mediaTab,
          url: g.images?.fixed_height_small?.url || g.images?.downsized?.url
        })).filter(x => x.url);
      }
    } catch {}
  }

  box.innerHTML = "";
  items.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "media-item";
    btn.innerHTML = `<img src="${esc(item.url)}" alt="${esc(item.title)}" />`;
    btn.onclick = () => {
      addChat(myRole, "", false, item.url, null);
      send({ type: "chat", from: myRole, text: "", mediaUrl: item.url, audioUrl: null });
      toggleMediaPicker(false);
    };
    box.appendChild(btn);
  });
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qVal = () => (document.getElementById("gameSearch")?.value || "").trim().toLowerCase();
document.getElementById("gameSearch")?.addEventListener("input", () => renderGameCards(qVal()));

function renderGameCards(q) {
  const grid = document.getElementById("gamesGrid");
  if (!grid) return;
  grid.innerHTML = "";
  GAMES.filter(g => g.name.toLowerCase().includes(q)).forEach(g => {
    const b = document.createElement("button");
    b.className = "game-card";
    b.innerHTML = `${g.svg}<span>${g.name}</span>`;
    b.onclick = () => proposeGame(g.id);
    grid.appendChild(b);
  });
}

function seededDeck() {
  const emojis = ["💖","🌟","🍓","🎧","🚀","🦋","🍕","🌙"];
  const arr = [...emojis, ...emojis];
  let seed = 202607;
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    [arr[i], arr[seed % (i + 1)]] = [arr[seed % (i + 1)], arr[i]];
  }
  return arr;
}

function freshStates() {
  return {
    ttt:  { board: Array(9).fill(null), turn: 1, winner: null, winLine: null },
    dab:  { h: Array.from({length:8},()=>Array(7).fill(0)), v: Array.from({length:7},()=>Array(8).fill(0)), boxes: Array.from({length:7},()=>Array(7).fill(0)), turn: 1, p1: 0, p2: 0, winner: null },
    snl:  { pos: {1:1, 2:1}, turn: 1, dice: 6, note: "Roll dice (1-6)!", winner: null },
    pal:  { pits: Array(14).fill(5), score: {1:0, 2:0}, turn: 1, note: "Pick any pit (1-14) to sow.", winner: null },
    tod:  { stage: "offer", asker: 1, target: 2, offeredKind: "TRUTH", chosenKind: null, question: "", answer: "", completed: false, winner: null },
    word: { chain: ["love"], turn: 1, error: "", winner: null },
    gw:   { setter: 1, guesser: 2, phase: "category", category: "", secret: "", hintRequested: false, hints: [], maxHints: 5, guesses: [], turn: 2, note: "Lalitha: enter a category first.", winner: null },
    exit: { pos: {1:1, 2:1}, turn: 1, dice: 1, pendingQ: null, note: "Race to 100! Unlimited time to answer.", winner: null },
    ludo: { tokens: { green: [-1,-1,-1,-1], yellow: [-1,-1,-1,-1] }, hasCut: { green: false, yellow: false }, turn: 1, dice: null, rolled: false, note: "Lalitha (Green) rolls first. Cut 1 opponent coin to unlock home!", winner: null },
    mem:  { deck: seededDeck(), matched: Array(16).fill(false), open: [], pts: {1:0, 2:0}, turn: 1, winner: null }
  };
}

function resetCurrent(broadcast) {
  exitQaRenderedFor = null;
  ludoAnimating = false;
  ludoHopKey = null;
  ludoCutAnim = null;
  if (activeGame === "gw") {
    const nextSetter = state.gw.winner ? state.gw.setter : 1;
    const fresh = freshStates().gw;
    fresh.setter = nextSetter; fresh.guesser = 3 - nextSetter; fresh.turn = 3 - nextSetter;
    fresh.note = `${PLAYER_NAMES[nextSetter]}: enter a category first.`;
    state.gw = fresh;
  } else state[activeGame] = freshStates()[activeGame];
  saveLocalSnapshot();
  if (broadcast) { send({ type: "reset", game: activeGame }); publishSnapshot(); }
  render();
}
window.resetCurrent = resetCurrent;

/* --- Ludo Helpers (52-tile outer loop + mandatory cut to enter 52..56 home lane) --- */
function normalizeLudoState(ludo) {
  const fresh = freshStates().ludo;
  const merged = {
    ...fresh,
    ...(ludo || {}),
    tokens: {
      green: Array.isArray(ludo?.tokens?.green) ? ludo.tokens.green.slice(0, 4) : [-1, -1, -1, -1],
      yellow: Array.isArray(ludo?.tokens?.yellow) ? ludo.tokens.yellow.slice(0, 4) : [-1, -1, -1, -1]
    },
    hasCut: {
      green: Boolean(ludo?.hasCut?.green),
      yellow: Boolean(ludo?.hasCut?.yellow)
    }
  };
  ["green", "yellow"].forEach((color) => {
    if (!merged.hasCut[color]) {
      merged.tokens[color] = merged.tokens[color].map((s) => (s >= LUDO_HOME_ENTRY_STEP ? s % 52 : s));
    }
  });
  return merged;
}

function ludoTrackIndex(color, step, hasCut = true) {
  if (step < 0) return null;
  const safeStep = !hasCut && step >= LUDO_HOME_ENTRY_STEP ? step % 52 : step;
  if (safeStep >= LUDO_HOME_ENTRY_STEP) return null;
  return ((color === "green" ? 0 : 13) + safeStep) % 52;
}

function ludoCoordFor(color, tokenIdx, step, hasCut = false) {
  const yards = {
    green: [[1, 1], [1, 4], [4, 1], [4, 4]],
    yellow: [[1, 10], [1, 13], [4, 10], [4, 13]],
    red: [[10, 1], [10, 4], [13, 1], [13, 4]],
    blue: [[10, 10], [10, 13], [13, 10], [13, 13]]
  };
  if (step === -1) return yards[color][tokenIdx];
  if (!hasCut && step >= LUDO_HOME_ENTRY_STEP) {
    const trackIdx = ludoTrackIndex(color, step, false);
    return trackIdx !== null ? LUDO_TRACK_COORDS[trackIdx] : yards[color][tokenIdx];
  }
  if (step === LUDO_MAX_STEP) return color === "green" ? [7, 6] : [6, 7];
  if (step >= LUDO_HOME_ENTRY_STEP) {
    return (color === "green" ? GREEN_HOME_COORDS : YELLOW_HOME_COORDS)[step - LUDO_HOME_ENTRY_STEP];
  }
  const trackIdx = ludoTrackIndex(color, step, hasCut);
  return trackIdx !== null ? LUDO_TRACK_COORDS[trackIdx] : yards[color][tokenIdx];
}

function computeLudoNextStep(step, dice, hasCut) {
  if (dice == null) return null;
  if (step === -1) return dice === 6 ? 0 : null;

  const unlocked = Boolean(hasCut);
  const safeStep = !unlocked && step >= LUDO_HOME_ENTRY_STEP ? step % 52 : step;

  // Rule: if locked and at tile 50, dice >= 3 is not valid for this coin
  if (!unlocked && safeStep === 50 && dice >= 3) return null;

  if (safeStep >= LUDO_HOME_ENTRY_STEP) {
    return safeStep + dice <= LUDO_MAX_STEP ? safeStep + dice : null;
  }

  const raw = safeStep + dice;
  if (raw < LUDO_HOME_ENTRY_STEP) return raw;
  if (unlocked) {
    return raw <= LUDO_MAX_STEP ? raw : null;
  }
  return null;
}

function canMoveLudoToken(step, dice, hasCut) {
  return computeLudoNextStep(step, dice, hasCut) !== null;
}

function buildLudoHopSteps(step, dice, hasCut) {
  if (step === -1) return [0];
  const unlocked = Boolean(hasCut);
  const steps = [];
  let cur = !unlocked && step >= LUDO_HOME_ENTRY_STEP ? step % 52 : step;
  for (let d = 1; d <= dice; d++) {
    if (cur >= LUDO_HOME_ENTRY_STEP) {
      cur = cur + 1;
    } else if (cur + 1 < LUDO_HOME_ENTRY_STEP) {
      cur = cur + 1;
    } else if (unlocked) {
      cur = LUDO_HOME_ENTRY_STEP;
    } else {
      cur = (cur + 1) % 52;
    }
    steps.push(cur);
  }
  return steps;
}

function animateLudoMove(color, tokenIdx, dice, local) {
  state.ludo = normalizeLudoState(state.ludo);
  const g = state.ludo;
  const opp = color === "green" ? "yellow" : "green";
  const startStep = g.tokens[color][tokenIdx];
  const unlocked = Boolean(g.hasCut[color]);
  const hopSteps = buildLudoHopSteps(startStep, dice, unlocked);

  ludoAnimating = true;
  let i = 0;
  const stepTimer = setInterval(() => {
    if (i < hopSteps.length) {
      g.tokens[color][tokenIdx] = hopSteps[i++];
      ludoHopKey = `${color}-${tokenIdx}`;
      buzz(10);
      render();
    } else {
      clearInterval(stepTimer);
      ludoHopKey = null;

      const finalStep = g.tokens[color][tokenIdx];
      let captured = false;
      const myTrack = ludoTrackIndex(color, finalStep, unlocked);

      if (myTrack !== null && !LUDO_SAFE_INDICES.has(myTrack)) {
        g.tokens[opp].forEach((oStep, oIdx) => {
          if (ludoTrackIndex(opp, oStep, Boolean(g.hasCut[opp])) === myTrack) {
            captured = true;
            const [cr, cc] = LUDO_TRACK_COORDS[myTrack];
            ludoCutAnim = { oppColor: opp, oppIdx: oIdx, coordKey: `${cr},${cc}` };
          }
        });
      }

      const finishTurn = () => {
        if (captured) {
          g.hasCut[color] = true;
          g.tokens[opp].forEach((oStep, oIdx) => {
            if (ludoTrackIndex(opp, oStep, Boolean(g.hasCut[opp])) === myTrack) g.tokens[opp][oIdx] = -1;
          });
        }
        if (!g.hasCut[color]) {
          g.tokens[color] = g.tokens[color].map((s) => (s >= LUDO_HOME_ENTRY_STEP ? s % 52 : s));
        }
        ludoCutAnim = null;
        ludoAnimating = false;

        if (g.hasCut[color] && g.tokens[color].every((s) => s === LUDO_MAX_STEP)) {
          g.winner = g.turn;
          g.rolled = false;
          g.note = `${PLAYER_NAMES[g.turn]} wins Ludo!`;
          buzz(45);
        } else {
          const bonus = dice === 6 || captured;
          g.rolled = false;
          if (!bonus) g.turn = 3 - g.turn;
          if (captured) {
            g.note = `${color.toUpperCase()} cut a coin! Home lane unlocked & bonus roll!`;
          } else if (dice === 6) {
            g.note = `Rolled 6 — bonus roll!`;
          } else if (!g.hasCut[color] && startStep < LUDO_HOME_ENTRY_STEP && startStep + dice >= LUDO_HOME_ENTRY_STEP) {
            g.note = `Cut 1 opponent coin first to enter ${color} home lane (52–56)!`;
          } else {
            g.note = `${color.toUpperCase()} moved.`;
          }
        }
        saveLocalSnapshot();
        if (local) {
          publishSnapshot();
          send({ type: "sync", activeGame, state, pendingProposal });
        }
        render();
      };

      if (captured) {
        buzz(40);
        render();
        setTimeout(finishTurn, 560);
      } else {
        finishTurn();
      }
    }
  }, 165);
}

function finishPallanguzhiIfNeeded(g) {
  const remaining = g.pits.reduce((a, b) => a + b, 0);
  if (remaining <= 1) {
    g.winner = g.score[1] > g.score[2] ? 1 : g.score[2] > g.score[1] ? 2 : "draw";
    buzz(40);
    g.note = g.winner === "draw" ? "Game Over — Draw!" : `Game Over — ${PLAYER_NAMES[g.winner]} wins!`;
    return true;
  }
  return false;
}

function applyMove(game, p, local) {
  if (game === "ttt") {
    const g = state.ttt; if (g.winner || g.board[p.i]) return;
    g.board[p.i] = g.turn === 1 ? "X" : "O";
    const lines = [[0,1,2,"M18 44 L240 44"],[3,4,5,"M18 133 L240 133"],[6,7,8,"M18 222 L240 222"],[0,3,6,"M44 18 L44 240"],[1,4,7,"M133 18 L133 240"],[2,5,8,"M222 18 L222 240"],[0,4,8,"M20 20 L238 238"],[2,4,6,"M238 20 L20 238"]];
    for (const [a,b,c,path] of lines) if (g.board[a] && g.board[a]===g.board[b] && g.board[a]===g.board[c]) { g.winner = g.board[a]==="X"?1:2; g.winLine={cells:[a,b,c],path}; buzz(40); break; }
    if (!g.winner && g.board.every(Boolean)) g.winner = "draw";
    if (!g.winner) g.turn = 3 - g.turn;
  }
  if (game === "dab") {
    const g = state.dab; if (g.winner) return;
    if (p.dir==="h") { if (g.h[p.r][p.c]) return; g.h[p.r][p.c]=g.turn; } else { if (g.v[p.r][p.c]) return; g.v[p.r][p.c]=g.turn; }
    let got = 0;
    for (let r=0;r<7;r++) for (let c=0;c<7;c++) if (!g.boxes[r][c] && g.h[r][c] && g.h[r+1][c] && g.v[r][c] && g.v[r][c+1]) { g.boxes[r][c]=g.turn; got++; g.turn===1?g.p1++:g.p2++; }
    if (got) buzz(15);
    if (g.p1+g.p2===49) { g.winner = g.p1>g.p2?1:g.p2>g.p1?2:"draw"; buzz(40); } else if (!got) g.turn = 3 - g.turn;
  }
  if (game === "snl") {
    const g = state.snl; if (g.winner) return;
    g.dice = p.roll; let pos = g.pos[g.turn] + p.roll; if (pos > 100) pos = g.pos[g.turn];
    let note = `${PLAYER_NAMES[g.turn]} rolled ${p.roll}`;
    if (LADDERS[pos]) { note += ` 🪜 ${pos}→${LADDERS[pos]}`; pos = LADDERS[pos]; buzz(20); }
    else if (SNAKES[pos]) { note += ` 🐍 ${pos}→${SNAKES[pos]}`; pos = SNAKES[pos]; buzz(35); }
    g.pos[g.turn] = pos; g.note = note;
    if (pos === 100) { g.winner = g.turn; buzz(40); } else if (p.roll !== 6) g.turn = 3 - g.turn;
  }
  if (game === "pal") { const g = state.pal; if (g.winner || palAnimating || !g.pits[p.pit]) return; sowPallanguzhi(p.pit, local); return; }
  if (game === "tod") {
    const g = state.tod;
    if (p.action === "offer") { g.asker = p.asker; g.target = 3 - p.asker; g.offeredKind = p.kind; g.stage = "choose"; g.completed = false; g.answer = ""; }
    if (p.action === "choose") { g.chosenKind = p.kind; g.stage = "ask"; }
    if (p.action === "ask") { g.question = p.question; g.stage = "respond"; }
    if (p.action === "answer") { g.answer = p.answer; g.stage = "done"; }
    if (p.action === "complete") { g.completed = true; g.stage = "done"; }
  }
  if (game === "word") {
    const g = state.word; if (g.winner) return;
    const w = p.word.toLowerCase().replace(/[^a-z]/g, ""); const last = g.chain[g.chain.length - 1].slice(-1);
    if (g.chain.includes(w)) { g.error = `OUT! "${w}" used.`; render(); return; }
    if (!w || w[0] !== last) { g.error = `Needs "${last.toUpperCase()}"!`; render(); return; }
    g.chain.push(w); g.error = ""; g.turn = 3 - g.turn;
  }
  if (game === "gw") {
    const g = state.gw; if (g.winner) return;
    if (p.action === "set_category" && g.phase === "category") {
      const cat = String(p.category || "").trim(); if (!cat) return;
      g.category = cat; g.phase = "word"; g.note = `Category "${cat}" set. ${PLAYER_NAMES[g.setter]}, enter word.`;
    } else if (p.action === "set_word" && g.phase === "word") {
      const clean = String(p.word || "").trim().toLowerCase().replace(/[^a-z]/g, ""); if (!clean) return;
      g.secret = clean; g.phase = "guess"; g.turn = g.guesser; g.note = `${PLAYER_NAMES[g.guesser]}, guess (${clean.length} letters).`;
    } else if (p.action === "guess" && g.phase === "guess") {
      const guess = String(p.word || "").trim().toLowerCase().replace(/[^a-z]/g, ""); if (!guess) return;
      g.guesses.push(guess);
      if (guess === g.secret) {
        g.winner = g.guesser; g.phase = "done"; buzz(40);
        g.note = `${PLAYER_NAMES[g.guesser]} guessed "${g.secret}"!`;
        const prevSetter = g.setter; g.setter = g.guesser; g.guesser = prevSetter;
      } else g.note = `"${guess}" is not the word.`;
    } else if (p.action === "request_hint" && g.phase === "guess") {
      if (g.hints.length >= g.maxHints || g.hintRequested) return;
      g.hintRequested = true; g.note = `${PLAYER_NAMES[g.guesser]} asked for hint ${g.hints.length + 1}/${g.maxHints}.`;
    } else if (p.action === "send_hint" && g.phase === "guess") {
      const fullHint = String(p.hint || "").trim(); if (!fullHint || g.hints.length >= g.maxHints) return;
      g.hints.push(fullHint); g.hintRequested = false; g.note = `Hint #${g.hints.length} received.`;
    } else if (p.action === "pass" && g.phase === "guess") {
      g.winner = g.setter; g.phase = "done"; buzz(40);
      g.note = `${PLAYER_NAMES[g.guesser]} passed — ${PLAYER_NAMES[g.setter]} wins! Word: "${g.secret}".`;
    }
  }
  if (game === "exit") {
    const g = state.exit; if (g.winner) return;
    if (p.action === "roll") {
      g.dice = p.roll; g.pos[g.turn] = Math.min(100, g.pos[g.turn] + p.roll);
      if (g.pos[g.turn] === 100) { g.winner = g.turn; buzz(40); exitQaRenderedFor = null; }
      else { const q = getStoneQuestion(g.pos[g.turn]); g.pendingQ = { id: Date.now()+"-"+g.turn, player: g.turn, stone: g.pos[g.turn], type: q.type, q: q.q, a: q.a }; }
    } else if (p.action === "result") {
      exitQaRenderedFor = null;
      if (p.ok) { g.note = `${PLAYER_NAMES[p.who]} answered right at stone ${g.pos[p.who]}!`; buzz(15); }
      else { g.pos[p.who] = Math.max(1, g.pos[p.who] - 4); g.note = `${PLAYER_NAMES[p.who]} skipped/wrong — back to ${g.pos[p.who]}!`; buzz(30); }
      g.pendingQ = null; g.turn = 3 - g.turn;
    }
  }
  if (game === "ludo") {
    state.ludo = normalizeLudoState(state.ludo);
    const g = state.ludo;
    if (g.winner || ludoAnimating) return;
    const color = g.turn === 1 ? "green" : "yellow";
    const unlocked = Boolean(g.hasCut[color]);
    if (p.action === "roll") {
      g.dice = p.roll;
      g.rolled = true;
      if (!g.tokens[color].some(step => canMoveLudoToken(step, p.roll, unlocked))) {
        g.rolled = false;
        g.note = `${PLAYER_NAMES[g.turn]} rolled ${p.roll} — no valid move.`;
        g.turn = 3 - g.turn;
      } else {
        g.note = `${PLAYER_NAMES[g.turn]} rolled ${p.roll} — tap a ${color} coin.`;
      }
    } else if (p.action === "move" && g.rolled) {
      const idx = p.tokenIdx;
      const cur = g.tokens[color][idx];
      if (!canMoveLudoToken(cur, g.dice, unlocked)) return;
      if (local) send({ type: "move", game, payload: p });
      animateLudoMove(color, idx, g.dice, local);
      return;
    }
  }
  if (game === "mem") {
    const g = state.mem; if (g.winner || memLock || g.matched[p.i] || g.open.includes(p.i)) return;
    g.open.push(p.i);
    if (g.open.length === 2) {
      const [a,b] = g.open;
      if (g.deck[a] === g.deck[b]) { g.matched[a]=g.matched[b]=true; g.pts[g.turn]++; g.open=[]; buzz(15); if (g.matched.every(Boolean)) { g.winner=g.pts[1]>g.pts[2]?1:g.pts[2]>g.pts[1]?2:"draw"; buzz(40); } }
      else { memLock=true; setTimeout(()=>{ g.open=[]; g.turn=3-g.turn; memLock=false; saveLocalSnapshot(); publishSnapshot(); render(); }, 700); }
    }
  }
  saveLocalSnapshot();
  if (local) { send({ type: "move", game, payload: p }); publishSnapshot(); }
  render();
}

function sowPallanguzhi(startPit, local) {
  const g = state.pal; palAnimating = true;
  let hand = g.pits[startPit]; g.pits[startPit] = 0; let cur = startPit; const steps = [];
  for (let i = 0; i < hand; i++) { cur = (cur + 1) % 14; steps.push(cur); }
  let i = 0;
  const timer = setInterval(() => {
    if (i < steps.length) { palCursor = steps[i++]; g.pits[palCursor]++; render(); }
    else {
      clearInterval(timer);
      const nextPit = (palCursor + 1) % 14, capturePit = (palCursor + 2) % 14;
      if (g.pits[nextPit] === 0 && g.pits[capturePit] > 0) { const cap = g.pits[capturePit]; g.pits[capturePit] = 0; g.score[g.turn] += cap; g.note = `${PLAYER_NAMES[g.turn]} captured ${cap}!`; buzz(25); }
      palCursor = null; palAnimating = false;
      if (!finishPallanguzhiIfNeeded(g)) g.turn = 3 - g.turn;
      saveLocalSnapshot();
      render();
      if (local) { send({ type: "sync", activeGame, state, pendingProposal }); publishSnapshot(); }
    }
  }, 190);
}

async function submitWord() {
  const inp = document.getElementById("wbInput"); if (!inp) return;
  const raw = inp.value.trim().toLowerCase(); if (!raw) return;
  const g = state.word;
  if (g.chain.includes(raw)) { g.error = `OUT! "${raw}" used.`; render(); return; }
  const last = g.chain[g.chain.length - 1].slice(-1);
  if (raw[0] !== last) { g.error = `Needs "${last.toUpperCase()}"!`; render(); return; }
  try { const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(raw)}`); if (!res.ok) { g.error = `Incorrect spelling: "${raw}".`; render(); return; } } catch {}
  applyMove("word", { word: raw }, true);
}

function checkExitAns() {
  const g = state.exit; if (!g.pendingQ) return;
  const val = (document.getElementById("exitAns")?.value || "").trim().toLowerCase();
  applyMove("exit", { action: "result", who: myRole || g.pendingQ.player, ok: val === g.pendingQ.a.toLowerCase() }, true);
}

function submitGw(action, fieldId, key) {
  if (gwSubmitLock) return;
  const val = document.getElementById(fieldId)?.value.trim();
  if (!val) return;
  gwSubmitLock = true;
  applyMove("gw", { action, [key]: val }, true);
  setTimeout(() => { gwSubmitLock = false; }, 220);
}
window.submitGw = submitGw;

function render() {
  if (!activeGame) { syncLayoutVisibility(); return; }
  const meta = GAMES.find(x => x.id === activeGame);
  document.getElementById("gameHeading").textContent = meta.name;
  const g = state[activeGame];
  const banner = document.getElementById("turnBanner");
  const sub = document.getElementById("subControls");
  const board = document.getElementById("gameBoard");
  sub.innerHTML = ""; board.innerHTML = "";

  const activeName = PLAYER_NAMES[g.turn] || `Player ${g.turn}`;
  if (g.winner) banner.textContent = g.winner === "draw" ? "Draw!" : `${PLAYER_NAMES[g.winner]} Wins!`;
  else if (activeGame === "tod") banner.textContent = "Interactive Mode";
  else if (activeGame === "ludo") banner.textContent = `Turn: ${g.turn === 1 ? "Lalitha (Green)" : "Hari (Yellow)"}`;
  else banner.textContent = g.turn === myRole ? `Your Turn (${PLAYER_NAMES[myRole]})` : `${activeName}'s Turn`;

  const postBar = document.getElementById("postGameBar");
  const playAgainBtn = document.getElementById("playAgainBtn");
  postBar.style.display = g.winner ? "flex" : "none";
  if (playAgainBtn) {
    playAgainBtn.textContent = activeGame === "gw" ? `Next Round (${PLAYER_NAMES[g.setter]} Sets)` : "Play Again";
  }

  const myTurn = () => !g.winner && g.turn === myRole;

  if (activeGame === "ttt") {
    const wrap = document.createElement("div"); wrap.className = "ttt-wrap";
    const grid = document.createElement("div"); grid.className = "grid-3";
    g.board.forEach((v,i) => { const el = document.createElement("div"); el.className = "cell-3 " + (v==="X"?"p1":v==="O"?"p2":""); el.textContent = v || ""; el.onclick = () => myTurn() && applyMove("ttt",{i},true); grid.appendChild(el); });
    wrap.appendChild(grid);
    if (g.winLine) wrap.innerHTML += `<svg class="strike-svg" viewBox="0 0 258 258"><path class="strike-line" d="${g.winLine.path}"/></svg>`;
    board.appendChild(wrap);
  }
  if (activeGame === "dab") {
    sub.innerHTML = `<span class="p1">Lalitha: ${g.p1}</span> <span class="p2">Hari: ${g.p2}</span>`;
    const d = document.createElement("div"); d.className = "dab-board";
    for (let r=0;r<15;r++) for (let c=0;c<15;c++) {
      const el = document.createElement("div");
      if (r%2===0&&c%2===0) el.className="dab-dot";
      else if (r%2===0) { const hr=r/2,hc=(c-1)/2,o=g.h[hr][hc]; el.className="dab-h"+(o?` p${o}`:""); el.onclick=()=>myTurn()&&applyMove("dab",{dir:"h",r:hr,c:hc},true); }
      else if (c%2===0) { const vr=(r-1)/2,vc=c/2,o=g.v[vr][vc]; el.className="dab-v"+(o?` p${o}`:""); el.onclick=()=>myTurn()&&applyMove("dab",{dir:"v",r:vr,c:vc},true); }
      else { const br=(r-1)/2,bc=(c-1)/2,o=g.boxes[br][bc]; el.className="dab-box"+(o?` p${o}`:""); el.textContent=o?(o===1?"L":"H"):""; }
      d.appendChild(el);
    }
    board.appendChild(d);
  }
  if (activeGame === "snl") {
    sub.innerHTML = `<div class="dice-cube">${DICE_FACES[g.dice]||"🎲"}</div><button class="btn primary" onclick="if(!state.snl.winner&&state.snl.turn===myRole)applyMove('snl',{roll:Math.floor(Math.random()*6)+1},true)">Roll</button><span>${esc(g.note)}</span>`;
    const layout = document.createElement("div"); layout.className = "snl-layout";
    const grid = document.createElement("div"); grid.className = "snl-board";
    for (let row=9;row>=0;row--) { const ltr=(9-row)%2===0; for (let col=0;col<10;col++) { const num=row*10+(ltr?col+1:10-col); const cell=document.createElement("div"); cell.className="snl-cell"+(LADDERS[num]?" ladder":SNAKES[num]?" snake":""); cell.innerHTML=`<span>${num}</span><div>${g.pos[1]===num?'<i class="tok p1"></i>':''}${g.pos[2]===num?'<i class="tok p2"></i>':''}</div>`; grid.appendChild(cell); } }
    layout.append(grid); board.appendChild(layout);
  }
  if (activeGame === "pal") {
    sub.innerHTML = `<span class="p1">Lalitha: ${g.score[1]}</span> <span class="p2">Hari: ${g.score[2]}</span> <span>${esc(g.note)}</span>`;
    const wrap = document.createElement("div"); wrap.className = "pal-board";
    const top = document.createElement("div"); top.className = "pal-row";
    for (let i=13;i>=7;i--) { const b=document.createElement("button"); b.className="pal-pit"+(palCursor===i?" cursor":""); b.innerHTML=`${g.pits[i]}<span>#${i+1}</span>`; b.onclick=()=>myTurn()&&applyMove("pal",{pit:i},true); top.appendChild(b); }
    const bot = document.createElement("div"); bot.className = "pal-row";
    for (let i=0;i<7;i++) { const b=document.createElement("button"); b.className="pal-pit"+(palCursor===i?" cursor":""); b.innerHTML=`${g.pits[i]}<span>#${i+1}</span>`; b.onclick=()=>myTurn()&&applyMove("pal",{pit:i},true); bot.appendChild(b); }
    wrap.append(top,bot); board.appendChild(wrap);
  }
  if (activeGame === "tod") {
    const box = document.createElement("div"); box.className = "tod-box";
    box.innerHTML = `<div class="tod-card"><div>Stage: <strong>${g.stage.toUpperCase()}</strong> • ${PLAYER_NAMES[g.asker]} → ${PLAYER_NAMES[g.target]}</div>${g.question?`<div>Q: ${esc(g.question)}</div>`:""}${g.answer?`<div style="color:var(--ok)">A: ${esc(g.answer)}</div>`:""}${g.completed?`<div style="color:var(--ok)">✅ Done!</div>`:""}</div>`;
    if (g.stage==="offer"&&myRole===g.asker) box.innerHTML+=`<div class="gw-row"><button class="btn primary" onclick="applyMove('tod',{action:'offer',asker:myRole,kind:'TRUTH'},true)">Truth</button><button class="btn primary" onclick="applyMove('tod',{action:'offer',asker:myRole,kind:'DARE'},true)">Dare</button></div>`;
    if (g.stage==="choose"&&myRole===g.target) box.innerHTML+=`<div class="gw-row"><button class="btn ok" onclick="applyMove('tod',{action:'choose',kind:'TRUTH'},true)">Pick Truth</button><button class="btn ok" onclick="applyMove('tod',{action:'choose',kind:'DARE'},true)">Pick Dare</button></div>`;
    if (g.stage==="ask"&&myRole===g.asker) box.innerHTML+=`<div class="gw-row"><input id="todQInp" class="input" placeholder="Write question..."/><button class="btn primary" onclick="applyMove('tod',{action:'ask',question:document.getElementById('todQInp').value.trim()},true)">Send</button></div>`;
    if (g.stage==="respond"&&myRole===g.target) box.innerHTML+=`<div class="gw-row"><input id="todAInp" class="input" placeholder="Answer..."/><button class="btn" onclick="applyMove('tod',{action:'answer',answer:document.getElementById('todAInp').value.trim()},true)">Submit</button><button class="btn ok" onclick="applyMove('tod',{action:'complete'},true)">Done</button></div>`;
    if (g.stage==="done") box.innerHTML+=`<button class="btn primary" onclick="state.tod.stage='offer';state.tod.asker=3-state.tod.asker;render();">Next Round</button>`;
    board.appendChild(box);
  }
  if (activeGame === "word") {
    const chain = document.createElement("div"); chain.className = "word-chain";
    g.chain.forEach((w,i)=>{ const s=document.createElement("span"); s.className="word-chip "+(i%2===1?"p1":"p2"); s.textContent=w; chain.appendChild(s); });
    board.appendChild(chain);
    if (g.error) board.innerHTML += `<div class="alert-bad">${esc(g.error)}</div>`;
    if (myTurn()) board.innerHTML += `<div class="gw-row" style="width:100%;max-width:440px"><input id="wbInput" class="input" placeholder="Next word..."/><button class="btn primary" onclick="submitWord()">Play</button></div>`;
  }
  if (activeGame === "gw") {
    sub.innerHTML = `<span>${esc(g.note)}</span> <span class="muted small">Hints: ${g.hints.length}/${g.maxHints}</span>`;
    const wrap = document.createElement("div"); wrap.className = "gw-wrap";
    const card = document.createElement("div"); card.className = "gw-card";
    if (g.phase === "category") {
      card.innerHTML = myRole === g.setter
        ? `<strong>Step 1: Choose Category</strong><div class="gw-row"><input id="gwCatInp" class="input" placeholder="Movie, Fruit, City..."/><button class="btn primary" onclick="submitGw('set_category','gwCatInp','category')">Set</button></div>`
        : `<div class="muted small">Waiting for ${PLAYER_NAMES[g.setter]} to pick a category...</div>`;
    } else if (g.phase === "word") {
      card.innerHTML = myRole === g.setter
        ? `<div class="tag">Category: ${esc(g.category)}</div><strong>Step 2: Secret Word</strong><div class="gw-row"><input id="gwSecretInp" class="input" placeholder="Letters only..."/><button class="btn primary" onclick="submitGw('set_word','gwSecretInp','word')">Lock</button></div>`
        : `<div class="muted small">Category: <strong>${esc(g.category)}</strong>. Waiting for word...</div>`;
    } else {
      card.innerHTML = `<div class="gw-meta"><span class="tag">Category: ${esc(g.category)}</span><span class="muted small">${g.secret.length} letters</span></div>`;
      const boxes = document.createElement("div"); boxes.className = "gw-word-boxes";
      for (let i = 0; i < g.secret.length; i++) {
        const b = document.createElement("div");
        b.className = "gw-box" + (g.winner ? " revealed" : "");
        b.textContent = g.winner ? g.secret[i].toUpperCase() : "";
        boxes.appendChild(b);
      }
      card.appendChild(boxes);
      if (g.hints.length) {
        const hl = document.createElement("div"); hl.className = "gw-hints";
        g.hints.forEach((h, i) => { const it = document.createElement("div"); it.className = "gw-hint-item"; it.innerHTML = `<strong>Hint ${i+1}:</strong> ${esc(h)}`; hl.appendChild(it); });
        card.appendChild(hl);
      }
      if (!g.winner && myRole === g.guesser) {
        const canHint = !g.hintRequested && g.hints.length < g.maxHints;
        card.innerHTML += `<div class="gw-row"><input id="gwGuessInp" class="input" style="flex:1" placeholder="Guess word..."/><button class="btn primary" onclick="submitGw('guess','gwGuessInp','word')">Guess</button><button class="btn" ${canHint?"":"disabled"} onclick="applyMove('gw',{action:'request_hint'},true)">Hint (${g.maxHints-g.hints.length})</button><button class="btn danger" onclick="applyMove('gw',{action:'pass'},true)">Pass</button></div>`;
      }
      if (!g.winner && myRole === g.setter && g.hintRequested) {
        card.innerHTML += `<div class="gw-row"><input id="gwHintInp" class="input" style="flex:1" placeholder="Type full hint..."/><button class="btn ok" onclick="submitGw('send_hint','gwHintInp','hint')">Send Hint</button></div>`;
      }
      if (g.guesses.length) {
        const gl = document.createElement("div"); gl.className = "gw-guesses";
        g.guesses.forEach((gu, i) => { const it = document.createElement("div"); it.className = "gw-guess-item"; it.textContent = `#${i+1}: ${gu}`; gl.appendChild(it); });
        card.appendChild(gl);
      }
    }
    wrap.appendChild(card); board.appendChild(wrap);
    setTimeout(() => {
      document.getElementById("gwCatInp")?.focus();
      document.getElementById("gwSecretInp")?.focus();
      document.getElementById("gwGuessInp")?.focus();
      document.getElementById("gwHintInp")?.focus();
    }, 10);
  }
  if (activeGame === "exit") {
    sub.innerHTML = `<div class="dice-cube">${DICE_FACES[g.dice]||"🎲"}</div><button class="btn primary" onclick="if(!state.exit.winner&&state.exit.turn===myRole&&!state.exit.pendingQ)applyMove('exit',{action:'roll',roll:Math.floor(Math.random()*6)+1},true)">Roll</button><span>${esc(g.note)}</span>`;
    if (g.pendingQ) {
      const canAnswer = g.pendingQ.player === myRole;
      const box = document.createElement("div"); box.className = "qa-box";
      box.innerHTML = `<span class="tag">${esc(g.pendingQ.type)} • UNLIMITED TIME</span><strong>Stone ${g.pendingQ.stone}: ${esc(g.pendingQ.q)}</strong>` +
        (canAnswer
          ? `<form id="exitQaForm" class="gw-row"><input id="exitAns" class="input" style="flex:1" placeholder="Answer..." autocomplete="off"/><button class="btn ok" type="submit">Answer</button><button class="btn danger" type="button" onclick="applyMove('exit',{action:'result',who:myRole,ok:false},true)">Skip (-4)</button></form>`
          : `<div class="muted small">Waiting for ${PLAYER_NAMES[g.pendingQ.player]}...</div>`);
      board.appendChild(box);
      const form = document.getElementById("exitQaForm");
      if (form) { form.onsubmit = (e) => { e.preventDefault(); checkExitAns(); }; if (exitQaRenderedFor !== g.pendingQ.id) { exitQaRenderedFor = g.pendingQ.id; setTimeout(() => document.getElementById("exitAns")?.focus(), 0); } }
    }
    const track = document.createElement("div"); track.className = "stone-track";
    for (let s=1;s<=100;s++) { const qMeta=getStoneQuestion(s); const node=document.createElement("div"); node.className="stone-node"; node.innerHTML=`<span>${s} <small>${qMeta.type.slice(0,3)}</small></span><div>${g.pos[1]===s?'<i class="tok p1"></i>':''}${g.pos[2]===s?'<i class="tok p2"></i>':''}</div>`; track.appendChild(node); }
    board.appendChild(track);
  }
  if (activeGame === "ludo") {
    state.ludo = normalizeLudoState(g);
    const lg = state.ludo;
    const activeColor = lg.turn === 1 ? "green" : "yellow";
    const hasCut = lg.hasCut;
    const rollDisabled = lg.winner || lg.turn !== myRole || lg.rolled || ludoAnimating;
    sub.innerHTML = `<div class="dice-cube">${lg.dice?DICE_FACES[lg.dice]:"🎲"}</div><button class="btn primary" ${rollDisabled ? "disabled" : ""} onclick="if(!state.ludo.winner&&state.ludo.turn===myRole&&!state.ludo.rolled&&!ludoAnimating)applyMove('ludo',{action:'roll',roll:Math.floor(Math.random()*6)+1},true)">Roll</button><span>${esc(lg.note)}</span>`;

    const wrap = document.createElement("div"); wrap.className = "ludo-board-wrap";
    const statusStrip = document.createElement("div"); statusStrip.className = "ludo-status-strip";
    statusStrip.innerHTML = `<span class="tag">🟢 Green Home: ${hasCut.green ? "UNLOCKED ⚔️" : "LOCKED (Cut 1 coin)"}</span><span class="tag">🟡 Yellow Home: ${hasCut.yellow ? "UNLOCKED ⚔️" : "LOCKED (Cut 1 coin)"}</span>`;
    wrap.appendChild(statusStrip);

    const boardEl = document.createElement("div"); boardEl.className = "ludo-15x15";
    const yardSlots = { green: [], yellow: [] };
    [{color:"green",col:"1 / span 6",row:"1 / span 6"},{color:"yellow",col:"10 / span 6",row:"1 / span 6"},{color:"red",col:"1 / span 6",row:"10 / span 6"},{color:"blue",col:"10 / span 6",row:"10 / span 6"}].forEach(y => {
      const yard=document.createElement("div"); yard.className=`ludo-yard ${y.color}`; yard.style.gridColumn=y.col; yard.style.gridRow=y.row;
      const inner=document.createElement("div"); inner.className="ludo-yard-inner";
      for (let i=0;i<4;i++) { const slot=document.createElement("div"); slot.className=`ludo-slot ${y.color}`; inner.appendChild(slot); if (y.color==="green"||y.color==="yellow") yardSlots[y.color].push(slot); }
      yard.appendChild(inner); boardEl.appendChild(yard);
    });

    const cellMap = new Map();
    for (let r=0;r<15;r++) for (let c=0;c<15;c++) {
      if ((r<6&&c<6)||(r<6&&c>8)||(r>8&&c<6)||(r>8&&c>8)||(r>=6&&r<=8&&c>=6&&c<=8)) continue;
      const cell=document.createElement("div"); cell.className="ludo-cell"; cell.style.gridRow=String(r+1); cell.style.gridColumn=String(c+1);
      if (GREEN_HOME_COORDS.some(([hr,hc])=>hr===r&&hc===c)||(r===6&&c===1)) cell.classList.add("path-green");
      if (YELLOW_HOME_COORDS.some(([hr,hc])=>hr===r&&hc===c)||(r===1&&c===8)) cell.classList.add("path-yellow");
      if (RED_HOME_COORDS.some(([hr,hc])=>hr===r&&hc===c)||(r===13&&c===6)) cell.classList.add("path-red");
      if (BLUE_HOME_COORDS.some(([hr,hc])=>hr===r&&hc===c)||(r===8&&c===13)) cell.classList.add("path-blue");
      const ti=LUDO_TRACK_COORDS.findIndex(([tr,tc])=>tr===r&&tc===c);
      if (LUDO_STAR_INDICES.has(ti)) {
        const star = document.createElement("span");
        star.className = "ludo-star-bg";
        star.textContent = "☆";
        cell.appendChild(star);
      }
      boardEl.appendChild(cell); cellMap.set(`${r},${c}`, cell);
    }

    const center = document.createElement("div"); center.className = "ludo-center";
    center.innerHTML = `<svg viewBox="0 0 100 100"><polygon points="0,0 50,50 0,100" fill="#16a34a" stroke="#0f172a" stroke-width="1.5"/><polygon points="0,0 100,0 50,50" fill="#eab308" stroke="#0f172a" stroke-width="1.5"/><polygon points="100,0 100,100 50,50" fill="#2563eb" stroke="#0f172a" stroke-width="1.5"/><polygon points="0,100 100,100 50,50" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/></svg>`;
    const greenPocket = document.createElement("div"); greenPocket.className = "ludo-home-pocket green";
    const yellowPocket = document.createElement("div"); yellowPocket.className = "ludo-home-pocket yellow";
    center.append(greenPocket, yellowPocket);
    boardEl.appendChild(center);

    if (ludoCutAnim && cellMap.has(ludoCutAnim.coordKey)) {
      const ring = document.createElement("div");
      ring.className = "ludo-cut-ring";
      cellMap.get(ludoCutAnim.coordKey).appendChild(ring);
    }

    const cellPieces = new Map();
    ["green","yellow"].forEach(color => {
      const ownerRole = color==="green"?1:2;
      const unlocked = Boolean(hasCut[color]);
      lg.tokens[color].forEach((step,idx) => {
        const piece = document.createElement("button");
        piece.type = "button";
        const isFinished = step === LUDO_MAX_STEP && unlocked;
        const movable = !lg.winner && !ludoAnimating && lg.rolled && color === activeColor && myRole === ownerRole && canMoveLudoToken(step, lg.dice, unlocked);
        const dimOther = !lg.winner && !ludoAnimating && lg.rolled && myRole === ownerRole && !movable && !isFinished;
        const isHopping = ludoHopKey === `${color}-${idx}`;
        const isCutBlast = ludoCutAnim && ludoCutAnim.oppColor === color && ludoCutAnim.oppIdx === idx;

        piece.className = `ludo-piece ${color}`
          + (isFinished ? " finished" : "")
          + (movable ? " movable" : "")
          + (dimOther ? " dimmed" : "")
          + (isHopping ? " hopping" : "")
          + (isCutBlast ? " cut-blast" : "");
        piece.textContent = color === "green" ? `L${idx+1}` : `H${idx+1}`;
        piece.addEventListener("click", (e) => {
          e.stopPropagation();
          if (movable) applyMove("ludo", { action: "move", tokenIdx: idx }, true);
        });

        if (step === -1) {
          yardSlots[color][idx].appendChild(piece);
        } else if (isFinished) {
          (color === "green" ? greenPocket : yellowPocket).appendChild(piece);
        } else {
          const [r, c] = ludoCoordFor(color, idx, step, unlocked);
          const key = `${r},${c}`;
          if (!cellPieces.has(key)) cellPieces.set(key, []);
          cellPieces.get(key).push(piece);
        }
      });
    });

    cellPieces.forEach((pieces, key) => {
      const cell = cellMap.get(key) || center;
      if (pieces.length === 2) cell.classList.add("multi-2");
      else if (pieces.length >= 3) cell.classList.add("multi-4");
      pieces.forEach(p => cell.appendChild(p));
    });

    wrap.append(boardEl, Object.assign(document.createElement("div"), { className:"ludo-legend", innerHTML:"<span>🟢 Lalitha</span><span>🟡 Hari</span><span>☆ Safe</span><span>⚔️ Cut 1 coin to enter home line</span>" }));
    board.appendChild(wrap);
  }
  if (activeGame === "mem") {
    sub.innerHTML = `<span class="p1">Lalitha: ${g.pts[1]}</span> <span class="p2">Hari: ${g.pts[2]}</span>`;
    const grid = document.createElement("div"); grid.className = "mem-grid";
    g.deck.forEach((em,i)=>{ const show=g.matched[i]||g.open.includes(i); const c=document.createElement("div"); c.className="mem-card"; c.textContent=show?em:"❓"; c.onclick=()=>myTurn()&&applyMove("mem",{i},true); grid.appendChild(c); });
    board.appendChild(grid);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".hero-btn");
  if (btn && !btn.dataset.bound) { btn.dataset.bound = "1"; btn.addEventListener("click", showSeatLobby); }
});
