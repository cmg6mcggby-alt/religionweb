const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

// Alle Fragen: [Option A, Option B]. Hier kannst du Fragen ergänzen oder ändern.
const POOL = [["Für immer Sommer","Für immer Winter"],
  ["Gedanken lesen können","In die Zukunft sehen können"],
  ["Nie wieder Musik hören","Nie wieder Filme schauen"],
  ["Immer die Wahrheit sagen müssen","Immer lügen müssen"],
  ["Berühmt sein","Unbekannt und sehr glücklich sein"],
  ["Mit Tieren sprechen können","Alle Sprachen sprechen können"],
  ["Teleportieren können","Fliegen können"],
  ["Eine Woche ohne Handy","Eine Woche ohne Süßigkeiten"],
  ["Lieber reich","Lieber berühmt"],
  ["Jeden Tag Pizza","Jeden Tag Burger"],
  ["Am Meer wohnen","In den Bergen wohnen"],
  ["Zeit anhalten können","Zeit zurückdrehen können"],
  ["Nie mehr Hausaufgaben","Nie mehr Prüfungen"],
  ["Immer 10 Minuten zu früh","Immer 10 Minuten zu spät"],
  ["Ein Jahr um die Welt reisen","Ein Traumhaus bekommen"],
  ["Gedanken anderer hören","Unsichtbar sein können"],
  ["Nur noch flüstern","Nur noch schreien"],
  ["Ein Leben ohne Internet","Ein Leben ohne Fernsehen"],
  ["Mit jeder Person befreundet sein","Eine beste Freundschaft fürs Leben"],
  ["Immer Glück haben","Immer genau wissen, was richtig ist"],
  ["Lieber Vergangenheit besuchen","Lieber Zukunft besuchen"],
  ["Nie wieder frieren","Nie wieder schwitzen"],
  ["Ein eigenes Kino","Ein eigenes Schwimmbad"],
  ["Jeden Tag ausschlafen","Jeden Tag früher Feierabend"],
  ["Ein Jahr kostenlos essen","Ein Jahr kostenlos reisen"],
  ["Alle Instrumente spielen können","Perfekt tanzen können"],
  ["Auf dem Land leben","In einer Großstadt leben"],
  ["Nie wieder aufräumen","Nie wieder putzen"],
  ["Ein Haustier-Drache","Ein sprechender Papagei"],
  ["Immer den perfekten Film finden","Immer den perfekten Song finden"],
  ["Einmal die Welt retten","Einmal einen großen Wunsch erfüllen"],
  ["Nur noch Sommerkleidung","Nur noch Winterkleidung"],
  ["Ein Haus voller Bücher","Ein Haus voller Spiele"],
  ["Jeden Tag etwas Neues lernen","Jeden Tag etwas Neues erleben"],
  ["Lieber mutig","Lieber besonders kreativ"],
  ["Einmal mit einem Star essen","Einmal mit einer historischen Person reden"],
  ["Nie wieder warten müssen","Nie wieder Entscheidungen treffen müssen"],
  ["Einen Monat ohne Social Media","Einen Monat ohne Gaming"],
  ["Immer die passende Antwort haben","Immer die passende Frage stellen"],
  ["Ein eigenes Café","Ein eigener Freizeitpark"],
  ["Reich, aber unglücklich","Arm, aber glücklich"],
  ["Nie wieder Schokolade","Nie wieder Chips"],
  ["Immer barfuß laufen","Immer Schuhe tragen, auch im Bett"],
  ["Jeden Tag Regen","Jeden Tag extreme Hitze"],
  ["Einen Tag lang ein Tier sein","Einen Tag lang ein Superheld sein"],
  ["Nur noch kalt duschen","Nur noch kalt essen"],
  ["Immer müde sein","Immer hungrig sein"],
  ["Doppelt so schnell laufen","Doppelt so schlau sein"],
  ["Nie wieder lügen","Nie wieder belogen werden"],
  ["Einen Tag im Mittelalter","Einen Tag in der Zukunft"],
  ["Jede Woche ein Konzert","Jede Woche ein Kinobesuch"],
  ["Immer Kopfhörer tragen","Nie wieder Kopfhörer tragen"],
  ["Ein riesiges Haus ganz allein","Eine kleine Wohnung mit Freunden"],
  ["Jeden Tag das Gleiche essen","Nie wieder zweimal dasselbe essen"],
  ["Einen Tag ohne Strom","Einen Tag ohne Wasser"],
  ["Immer 5 Grad zu kalt","Immer 5 Grad zu warm"],
  ["Ein Superhirn fürs Merken","Eine Superkonzentration"],
  ["Mit dem Zug reisen","Mit dem Flugzeug reisen"],
  ["Nur noch Süßes essen","Nur noch Salziges essen"],
  ["Früh aufstehen und viel Zeit haben","Lange schlafen und alles hetzen"],
  ["Einen Tag ganz allein","Einen Tag nur unter Menschen"],
  ["Nie wieder Hausschuhe","Nie wieder Socken"],
  ["Auf dem Mond leben","Auf dem Meeresgrund leben"],
  ["Wunderschön singen können","Wunderschön malen können"],
  ["Immer im Mittelpunkt stehen","Immer im Hintergrund bleiben"],
  ["Jeden Tag Sport machen","Nie wieder Sport machen"],
  ["Nur noch Bus fahren","Nur noch Fahrrad fahren"],
  ["Sehr lang leben, aber langweilig","Kürzer leben, aber aufregend"],
  ["Jedes Spiel gewinnen","Jede Wette gewinnen"],
  ["Immer Sonne","Immer Schnee"],
  ["Alle Bücher lesen können","Alle Filme sehen können"],
  ["Im Zoo arbeiten","Im Museum arbeiten"],
  ["Nie wieder einen Wecker brauchen","Nie wieder Hunger haben"],
  ["Einen Roboter-Helfer","Ein fliegendes Auto"],
  ["Immer Schluckauf","Immer Niesen"],
  ["Nur noch Nudeln essen","Nur noch Reis essen"],
  ["Eine Million Euro sofort","Für immer jeden Monat 5000 Euro"],
  ["Einen Tag ohne Smartphone","Einen Tag ohne Freunde"],
  ["Lieber einen Hund","Lieber eine Katze"],
  ["Lieber Frühling","Lieber Herbst"],
  ["Lieber Pommes","Lieber Kartoffelbrei"],
  ["Eis im Winter","Suppe im Sommer"],
  ["Eine pferdegroße Ente","Hundert entengroße Pferde"],
  ["Ewig jung bleiben","Ewig weise sein"],
  ["Nur noch Hörbücher hören","Nur noch Podcasts hören"],
  ["Eine Zeitmaschine","Ein Raumschiff"],
  ["Einen Tag Chef der Welt","Einen Tag Superstar"],
  ["Nur noch sitzen","Nur noch stehen"],
  ["Immer ehrlich zu Freunden","Immer nett zu Freunden"],
  ["Jeden Morgen frische Brötchen","Jeden Abend ein Dessert"],
  ["Immer pünktlich sein","Nie wieder krank werden"],
  ["Einen Tag auf einer einsamen Insel","Einen Tag im Dschungel"],
  ["Alle Rätsel lösen können","Alle Geheimnisse wissen"],
  ["Immer reimen müssen","Immer singen müssen"],
  ["Nie wieder Stau","Nie wieder Warteschlange"],
  ["Ein großes Abenteuer","Ein gemütliches Wochenende"],
  ["Superkraft: unglaubliche Stärke","Superkraft: alles heilen können"],
  ["Im Schloss wohnen","Im Baumhaus wohnen"],
  ["Nie wieder Montag","Nie wieder Mathe"],
  ["Immer rückwärts laufen","Immer hüpfen"],
  ["Nur noch Wasser trinken","Nur noch Saft trinken"]];

const PAGE = `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><title>Würdest du eher</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#46178f;color:#fff;min-height:100vh}
#app{max-width:900px;margin:0 auto;padding:24px 16px;text-align:center}
h1{font-size:32px;margin:8px 0 12px}
.sub{opacity:.85;margin:0 0 20px}
.err{color:#ffd0d0;min-height:22px}
input{width:100%;max-width:360px;padding:16px;border-radius:12px;border:0;font-size:20px;text-align:center;margin:6px auto;display:block}
button{font:inherit;font-weight:700;border:0;border-radius:12px;padding:16px 22px;font-size:20px;cursor:pointer;color:#fff;background:#26890c;display:block;width:100%;max-width:360px;margin:10px auto}
button.alt{background:#1368ce}
button:disabled{opacity:.5}
.code{font-size:84px;font-weight:800;letter-spacing:12px;background:#fff;color:#46178f;border-radius:16px;padding:12px 24px;display:inline-block;margin:10px 0}
.names{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:18px 0}
.chip{background:rgba(255,255,255,.18);padding:10px 16px;border-radius:999px;font-size:20px}
.lbl{display:block;margin-top:14px}
.vs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
.opt{border-radius:14px;padding:34px 12px;font-size:24px;font-weight:700;border:0;color:#fff;max-width:none;margin:0;word-break:break-word}
.a{background:#e21b3c}.b{background:#1368ce}
.dim{opacity:.35}
.mine{outline:5px solid #fff}
.pct{font-size:46px;font-weight:800;display:block;margin-top:8px}
.item{background:rgba(255,255,255,.12);border-radius:12px;padding:12px;margin:12px 0;text-align:left}
.stack{display:flex;height:30px;border-radius:8px;overflow:hidden;margin-top:8px;font-weight:700;font-size:15px}
.stack span{display:block;padding:4px 8px;white-space:nowrap}
</style></head><body><div id="app"></div>
<script src="/socket.io/socket.io.js"></script>
<script>
var socket = io();
var app = document.getElementById("app");
var S = { role: null, code: "", max: 100, cnt: null };
function h(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function show() {
  app.innerHTML = "";
  for (var i = 0; i < arguments.length; i++) app.appendChild(arguments[i]);
}
function home() {
  S.role = null;
  var b1 = h("button", "", "Spiel hosten (Tafel)");
  b1.onclick = function () { S.role = "host"; socket.emit("host:create"); };
  var b2 = h("button", "alt", "Spiel beitreten");
  b2.onclick = joinForm;
  show(h("h1", "", "Würdest du eher ...?"), h("p", "sub", "Hosten auf der Tafel oder mit dem eigenen Gerät beitreten."), b1, b2);
}
function joinForm() {
  var code = h("input"); code.placeholder = "4-stelliger Code"; code.inputMode = "numeric"; code.maxLength = 4;
  var name = h("input"); name.placeholder = "Dein Name"; name.maxLength = 15;
  var err = h("p", "err", "");
  var go = h("button", "", "Beitreten");
  go.onclick = function () {
    socket.emit("player:join", { code: code.value.trim(), name: name.value.trim() }, function (r) {
      if (!r.ok) { err.textContent = r.error; return; }
      S.role = "player";
      show(h("h1", "", "Du bist drin, " + r.name + "!"), h("p", "sub", "Warte, bis der Host das Spiel startet."));
    });
  };
  var back = h("button", "alt", "Zurück"); back.onclick = home;
  show(h("h1", "", "Beitreten"), code, name, err, go, back);
}
var numInput = null;
function lobbyHost(players) {
  var keep = numInput ? numInput.value : "20";
  var names = h("div", "names");
  players.forEach(function (n) { names.appendChild(h("div", "chip", n)); });
  numInput = h("input"); numInput.type = "number"; numInput.min = 10; numInput.max = S.max; numInput.value = keep;
  var lbl = h("span", "lbl", "Anzahl Fragen (10 bis " + S.max + ")");
  var start = h("button", "", "Spiel starten");
  start.disabled = players.length === 0;
  start.onclick = function () { socket.emit("host:start", { n: parseInt(numInput.value, 10) }); };
  show(h("h1", "", "Tritt mit diesem Code bei"), h("div", "code", S.code),
    h("p", "sub", players.length + " Spieler in der Lobby"), names, lbl, numInput, start);
}
function vsBoard(d, mine, pct) {
  var vs = h("div", "vs");
  [d.a, d.b].forEach(function (txt, i) {
    var o = h(mine === undefined ? "div" : "div", "opt " + (i === 0 ? "a" : "b"), txt);
    if (pct) { o.appendChild(h("span", "pct", pct[i] + "%")); }
    if (mine === i) o.className += " mine";
    vs.appendChild(o);
  });
  return vs;
}
function questionHost(d) {
  S.cnt = h("p", "sub", "0 Antworten");
  var rev = h("button", "alt", "Ergebnis zeigen");
  rev.onclick = function () { socket.emit("host:reveal"); };
  show(h("p", "sub", "Frage " + (d.i + 1) + " von " + d.total), h("h1", "", "Würdest du eher ...?"), vsBoard(d), S.cnt, rev);
}
function questionPlayer(d) {
  var vs = h("div", "vs");
  [d.a, d.b].forEach(function (txt, i) {
    var o = h("button", "opt " + (i === 0 ? "a" : "b"), txt);
    o.onclick = function () {
      socket.emit("player:vote", i);
      show(h("h1", "", "Gewählt!"), h("p", "sub", "Warte auf die anderen ..."));
    };
    vs.appendChild(o);
  });
  show(h("p", "sub", "Frage " + (d.i + 1) + " von " + d.total), h("h1", "", "Würdest du eher ...?"), vs);
}
function revealHost(d) {
  var next = h("button", "", d.last ? "Zusammenfassung" : "Weiter");
  next.onclick = function () { socket.emit("host:next"); };
  show(h("h1", "", "Ergebnis"), vsBoard(d, undefined, d.pct), h("p", "sub", d.total + " Stimmen"), next);
}
function revealPlayer(d) {
  var same = d.pct[d.choice];
  var msg = d.choice < 0 ? "Du hast nicht gewählt." : same + "% haben wie du gewählt.";
  show(h("h1", "", "Ergebnis"), vsBoard(d, d.choice, d.pct), h("p", "sub", msg));
}
function finalView(d) {
  var list = h("div", "");
  d.list.forEach(function (it, i) {
    var box = h("div", "item");
    box.appendChild(h("div", "", (i + 1) + ". " + it.a + "  oder  " + it.b));
    var st = h("div", "stack");
    var s1 = h("span", "a", it.pct[0] + "%"); s1.style.width = it.pct[0] + "%";
    var s2 = h("span", "b", it.pct[1] + "%"); s2.style.width = it.pct[1] + "%";
    if (it.pct[0] > 0) st.appendChild(s1);
    if (it.pct[1] > 0) st.appendChild(s2);
    box.appendChild(st);
    list.appendChild(box);
  });
  var again = h("button", "", "Neues Spiel"); again.onclick = function () { location.reload(); };
  show(h("h1", "", "Zusammenfassung"), h("p", "sub", "Rot = erste Option, Blau = zweite Option"), list, again);
}
socket.on("host:created", function (d) { S.code = d.code; S.max = d.max; numInput = null; lobbyHost([]); });
socket.on("lobby", function (d) { if (S.role === "host") lobbyHost(d.players); });
socket.on("question", function (d) { if (S.role === "host") questionHost(d); else if (S.role === "player") questionPlayer(d); });
socket.on("voted", function (d) { if (S.cnt) S.cnt.textContent = d.count + " von " + d.total + " haben gewählt"; });
socket.on("reveal", function (d) { if (S.role === "host") revealHost(d); else if (S.role === "player") revealPlayer(d); });
socket.on("final", function (d) { if (S.role) finalView(d); });
socket.on("closed", function () {
  var b = h("button", "", "Zur Startseite"); b.onclick = function () { location.reload(); };
  show(h("h1", "", "Spiel beendet"), h("p", "sub", "Der Host hat die Lobby geschlossen."), b);
});
home();
</script></body></html>`;

app.get("/", (req, res) => res.type("html").send(PAGE));

const rooms = new Map();

function makeCode() {
  let c;
  do { c = String(1000 + Math.floor(Math.random() * 9000)); } while (rooms.has(c));
  return c;
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function percents(c0, c1) {
  const t = c0 + c1;
  if (t === 0) return [0, 0];
  const p0 = Math.round((c0 / t) * 100);
  return [p0, 100 - p0];
}
function lobbyUpdate(room) {
  io.to(room.code).emit("lobby", { players: Array.from(room.players.values()).map(p => p.name) });
}
function ask(room) {
  room.q++;
  room.phase = "question";
  room.players.forEach(p => { p.vote = null; });
  const q = room.qs[room.q];
  io.to(room.code).emit("question", { i: room.q, total: room.qs.length, a: q[0], b: q[1] });
}
function reveal(room) {
  if (room.phase !== "question") return;
  room.phase = "reveal";
  const q = room.qs[room.q];
  let c0 = 0, c1 = 0;
  room.players.forEach(p => { if (p.vote === 0) c0++; else if (p.vote === 1) c1++; });
  const pct = percents(c0, c1);
  room.history.push({ a: q[0], b: q[1], pct });
  room.players.forEach((p, id) => {
    io.to(id).emit("reveal", { a: q[0], b: q[1], pct, choice: p.vote === null ? -1 : p.vote });
  });
  io.to(room.host).emit("reveal", { a: q[0], b: q[1], pct, total: c0 + c1, last: room.q >= room.qs.length - 1 });
}

io.on("connection", socket => {
  socket.on("host:create", () => {
    const code = makeCode();
    rooms.set(code, { code, host: socket.id, players: new Map(), phase: "lobby", q: -1, qs: [], history: [] });
    socket.data.code = code;
    socket.data.isHost = true;
    socket.join(code);
    socket.emit("host:created", { code, max: Math.min(100, POOL.length) });
  });

  socket.on("player:join", (data, cb) => {
    if (typeof cb !== "function") return;
    const room = rooms.get(String((data && data.code) || ""));
    const name = String((data && data.name) || "").trim().slice(0, 15);
    if (!room) return cb({ ok: false, error: "Diesen Code gibt es nicht." });
    if (room.phase !== "lobby") return cb({ ok: false, error: "Das Spiel läuft schon." });
    if (!name) return cb({ ok: false, error: "Bitte gib einen Namen ein." });
    room.players.set(socket.id, { name, vote: null });
    socket.data.code = room.code;
    socket.join(room.code);
    cb({ ok: true, name });
    lobbyUpdate(room);
  });

  socket.on("host:start", data => {
    const room = rooms.get(socket.data.code);
    if (!room || room.host !== socket.id || room.phase !== "lobby" || room.players.size === 0) return;
    const max = Math.min(100, POOL.length);
    const n = Math.max(10, Math.min(max, parseInt(data && data.n, 10) || 20));
    room.qs = shuffle(POOL).slice(0, n);
    ask(room);
  });

  socket.on("player:vote", i => {
    const room = rooms.get(socket.data.code);
    if (!room || room.phase !== "question") return;
    const p = room.players.get(socket.id);
    if (!p || p.vote !== null || (i !== 0 && i !== 1)) return;
    p.vote = i;
    let n = 0;
    room.players.forEach(x => { if (x.vote !== null) n++; });
    io.to(room.host).emit("voted", { count: n, total: room.players.size });
    if (n === room.players.size) reveal(room);
  });

  socket.on("host:reveal", () => {
    const room = rooms.get(socket.data.code);
    if (room && room.host === socket.id) reveal(room);
  });

  socket.on("host:next", () => {
    const room = rooms.get(socket.data.code);
    if (!room || room.host !== socket.id || room.phase !== "reveal") return;
    if (room.q >= room.qs.length - 1) {
      room.phase = "final";
      io.to(room.code).emit("final", { list: room.history });
    } else {
      ask(room);
    }
  });

  socket.on("disconnect", () => {
    const room = rooms.get(socket.data.code);
    if (!room) return;
    if (socket.data.isHost) {
      io.to(room.code).emit("closed");
      rooms.delete(room.code);
    } else if (room.players.has(socket.id) && room.phase === "lobby") {
      room.players.delete(socket.id);
      lobbyUpdate(room);
    }
  });
});

server.listen(PORT, () => console.log("Läuft auf Port " + PORT));
