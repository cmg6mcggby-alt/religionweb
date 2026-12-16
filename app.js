const socket = io();
const $ = id => document.getElementById(id);
let state = { code: null, playerId: null, room: null, myVote: null, isHost: false };
let toastTimer;
function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.remove("hidden");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}
function showGame() { $("home").classList.add("hidden"); $("game").classList.remove("hidden"); }
function showHome() { $("game").classList.add("hidden"); $("home").classList.remove("hidden"); state = {code:null,playerId:null,room:null,myVote:null,isHost:false}; }
function enter(data) {
  state.code = data.room.code; state.playerId = data.playerId;
  state.room = data.room; state.isHost = data.room.players.some(p => p.id === data.playerId && p.isHost);
  state.myVote = null; showGame(); render(data.room);
}
function render(room) {
  state.room = room;
  $("roomCodeDisplay").textContent = room.code;
  $("playerCount").textContent = room.players.length;
  $("playerTotal").textContent = room.players.length;
  $("playerList").innerHTML = room.players.map(p => `<span class="player-tag ${p.isHost?'host':''}">${escapeHtml(p.name)}${p.isHost?' ✦':''}</span>`).join("");
  $("hostControls").classList.toggle("hidden", !state.isHost || room.phase !== "playing");
  if (room.phase === "finished") {
    $("playingArea").classList.add("hidden"); $("finishedArea").classList.remove("hidden");
    const r = room.lastResults || room.results;
    $("finishSummary").textContent = `${room.total} Fragen sind gespielt. Danke fürs Mitmachen!`;
    $("finalScore").innerHTML = r ? `<div>Letzte Frage · A<strong>${r.percentages[0]}%</strong></div><div>Letzte Frage · B<strong>${r.percentages[1]}%</strong></div>` : "";
    return;
  }
  $("playingArea").classList.remove("hidden"); $("finishedArea").classList.add("hidden");
  $("questionNumber").innerHTML = `FRAGE ${String(room.current+1).padStart(2,"0")} <span>/ ${room.total}</span>`;
  $("progressBar").style.width = `${(room.current/room.total)*100}%`;
  $("optionA").textContent = room.question[0]; $("optionB").textContent = room.question[1];
  $("resultLabelA").textContent = room.question[0]; $("resultLabelB").textContent = room.question[1];
  const myPlayer = room.players.find(p => p.id === state.playerId);
  state.isHost = !!myPlayer?.isHost;
  document.querySelectorAll(".choice").forEach(btn => btn.classList.toggle("selected", Number(btn.dataset.choice) === state.myVote));
  const results = room.results || {counts:[0,0],percentages:[0,0],totalVotes:0};
  $("percentA").textContent = `${results.percentages[0]}%`; $("percentB").textContent = `${results.percentages[1]}%`;
  $("barA").style.width = `${results.percentages[0]}%`; $("barB").style.width = `${results.percentages[1]}%`;
  $("voteCount").textContent = `${results.totalVotes} ${results.totalVotes === 1 ? "Stimme" : "Stimmen"}`;
  $("waitingText").textContent = results.totalVotes ? `${results.totalVotes} von ${room.players.length} Personen haben abgestimmt.` : "Noch keine Stimmen — sei die erste Person!";
  $("voteStatus").textContent = state.myVote === null ? "Wähle deine Antwort — du kannst sie ändern, solange die Frage läuft." : "Deine Stimme ist gezählt. Du kannst sie noch ändern.";
  $("hostHint").textContent = results.totalVotes < room.players.length ? `Noch ${room.players.length-results.totalVotes} Stimme(n) fehlen.` : "Alle haben abgestimmt — weiter geht's!";
  $("nextBtn").disabled = results.totalVotes < room.players.length;
  $("nextBtn").style.opacity = $("nextBtn").disabled ? ".45" : "1";
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
$("questionCount").addEventListener("input", e => $("rangeValue").textContent = `${e.target.value} Fragen`);
$("createBtn").addEventListener("click", () => {
  const name = $("hostName").value.trim();
  socket.emit("room:create", {name, total:Number($("questionCount").value)}, res => res.error ? toast(res.error) : enter(res));
});
$("joinCode").addEventListener("input", e => e.target.value = e.target.value.replace(/\D/g,"").slice(0,4));
$("joinBtn").addEventListener("click", () => {
  socket.emit("room:join", {code:$("joinCode").value, name:$("joinName").value.trim()}, res => res.error ? toast(res.error) : enter(res));
});
document.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => {
  if (!state.code) return;
  const choice = Number(btn.dataset.choice);
  socket.emit("vote", {code:state.code, choice}, res => {
    if (res.error) toast(res.error);
    else { state.myVote = choice; if (state.room) render(state.room); }
  });
}));
$("nextBtn").addEventListener("click", () => socket.emit("round:next", {code:state.code}, res => { if (res.error) toast(res.error); else state.myVote = null; }));
$("copyCode").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(state.code); toast("Zugangscode kopiert!"); }
  catch { toast(`Dein Zugangscode: ${state.code}`); }
});
$("leaveBtn").addEventListener("click", showHome);
$("backHomeBtn").addEventListener("click", showHome);
socket.on("room:update", room => { if (state.code === room.code) render(room); });
socket.on("connect_error", () => toast("Verbindung fehlgeschlagen. Bitte neu laden."));
