const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

const rooms = new Map();
const questions = [
  ["Für immer Sommer", "Für immer Winter"],
  ["Gedanken lesen können", "In die Zukunft sehen können"],
  ["Nie wieder Musik hören", "Nie wieder Filme schauen"],
  ["Immer die Wahrheit sagen müssen", "Immer lügen müssen"],
  ["Berühmt sein", "Unbekannt und sehr glücklich sein"],
  ["Mit Tieren sprechen können", "Alle Sprachen sprechen können"],
  ["Teleportieren können", "Fliegen können"],
  ["Eine Woche ohne Handy", "Eine Woche ohne Süßigkeiten"],
  ["Lieber reich", "Lieber berühmt"],
  ["Jeden Tag Pizza", "Jeden Tag Burger"],
  ["Am Meer wohnen", "In den Bergen wohnen"],
  ["Zeit anhalten können", "Zeit zurückdrehen können"],
  ["Nie mehr Hausaufgaben", "Nie mehr Prüfungen"],
  ["Immer 10 Minuten zu früh", "Immer 10 Minuten zu spät"],
  ["Ein Jahr um die Welt reisen", "Ein Traumhaus bekommen"],
  ["Gedanken anderer hören", "Unsichtbar sein können"],
  ["Nur noch flüstern", "Nur noch schreien"],
  ["Ein Leben ohne Internet", "Ein Leben ohne Fernsehen"],
  ["Mit jeder Person befreundet sein", "Eine beste Freundschaft fürs Leben"],
  ["Immer Glück haben", "Immer genau wissen, was richtig ist"],
  ["Lieber Vergangenheit besuchen", "Lieber Zukunft besuchen"],
  ["Nie wieder frieren", "Nie wieder schwitzen"],
  ["Ein eigenes Kino", "Ein eigenes Schwimmbad"],
  ["Jeden Tag ausschlafen", "Jeden Tag früher Feierabend"],
  ["Ein Jahr kostenlos essen", "Ein Jahr kostenlos reisen"],
  ["Alle Instrumente spielen können", "Perfekt tanzen können"],
  ["Auf dem Land leben", "In einer Großstadt leben"],
  ["Nie wieder aufräumen", "Nie wieder putzen"],
  ["Ein Haustier-Drache", "Ein sprechender Papagei"],
  ["Immer den perfekten Film finden", "Immer den perfekten Song finden"],
  ["Einmal die Welt retten", "Einmal einen großen Wunsch erfüllen"],
  ["Nur noch Sommerkleidung", "Nur noch Winterkleidung"],
  ["Ein Haus voller Bücher", "Ein Haus voller Spiele"],
  ["Jeden Tag etwas Neues lernen", "Jeden Tag etwas Neues erleben"],
  ["Lieber mutig", "Lieber besonders kreativ"],
  ["Einmal mit einem Star essen", "Einmal mit einer historischen Person reden"],
  ["Nie wieder warten müssen", "Nie wieder Entscheidungen treffen müssen"],
  ["Einen Monat ohne Social Media", "Einen Monat ohne Gaming"],
  ["Immer die passende Antwort haben", "Immer die passende Frage stellen"],
  ["Ein eigenes Café", "Ein eigener Freizeitpark"]
];

function makeCode() {
  let code;
  do { code = String(Math.floor(1000 + Math.random() * 9000)); }
  while (rooms.has(code));
  return code;
}
function publicRoom(room) {
  return {
    code: room.code,
    phase: room.phase,
    total: room.total,
    current: room.current,
    question: room.question,
    players: [...room.players.values()].map(p => ({ id: p.id, name: p.name, isHost: p.isHost })),
    votes: Object.keys(room.votes).length,
    results: room.results,
    lastResults: room.lastResults || null
  };
}
function emitRoom(room) { io.to(room.code).emit("room:update", publicRoom(room)); }
function nextQuestion(room) {
  room.lastResults = room.results;
  room.current++;
  room.votes = {};
  room.results = null;
  if (room.current >= room.total) {
    room.phase = "finished";
    room.question = null;
  } else {
    room.phase = "playing";
    room.question = room.deck[room.current];
  }
}

io.on("connection", socket => {
  socket.on("room:create", ({ name, total }, cb) => {
    name = String(name || "").trim().slice(0, 18);
    total = Math.max(10, Math.min(100, Number(total) || 10));
    if (!name) return cb?.({ error: "Bitte gib einen Namen ein." });
    const code = makeCode();
    const deck = [];
    const pool = [...questions].sort(() => Math.random() - 0.5);
    while (deck.length < total) deck.push(...pool);
    const room = {
      code, total, current: 0, phase: "playing", deck: deck.slice(0, total),
      question: null, players: new Map(), votes: {}, results: null, hostId: socket.id
    };
    room.question = room.deck[0];
    room.players.set(socket.id, { id: socket.id, name, isHost: true });
    rooms.set(code, room);
    socket.join(code);
    cb?.({ room: publicRoom(room), playerId: socket.id });
    emitRoom(room);
  });

  socket.on("room:join", ({ code, name }, cb) => {
    code = String(code || "").trim();
    name = String(name || "").trim().slice(0, 18);
    const room = rooms.get(code);
    if (!room) return cb?.({ error: "Diesen Raum gibt es nicht." });
    if (!name) return cb?.({ error: "Bitte gib einen Namen ein." });
    if (room.phase === "finished") return cb?.({ error: "Diese Runde ist bereits beendet." });
    if (room.players.size >= 40) return cb?.({ error: "Der Raum ist voll (max. 40 Personen)." });
    room.players.set(socket.id, { id: socket.id, name, isHost: false });
    socket.join(code);
    cb?.({ room: publicRoom(room), playerId: socket.id });
    emitRoom(room);
  });

  socket.on("vote", ({ code, choice }, cb) => {
    const room = rooms.get(String(code || ""));
    if (!room || room.phase !== "playing") return cb?.({ error: "Diese Runde ist gerade nicht aktiv." });
    if (!room.players.has(socket.id)) return cb?.({ error: "Du bist nicht in diesem Raum." });
    if (choice !== 0 && choice !== 1) return cb?.({ error: "Ungültige Auswahl." });
    room.votes[socket.id] = choice;
    const counts = [0, 0];
    Object.values(room.votes).forEach(v => counts[v]++);
    room.results = { counts, percentages: counts.map(c => Math.round(c / Object.keys(room.votes).length * 100)), totalVotes: Object.keys(room.votes).length };
    cb?.({ ok: true });
    emitRoom(room);
  });

  socket.on("round:next", ({ code }, cb) => {
    const room = rooms.get(String(code || ""));
    if (!room || room.hostId !== socket.id) return cb?.({ error: "Nur die Person, die den Raum erstellt hat, kann weiterklicken." });
    if (room.phase !== "playing") return cb?.({ error: "Die Runde ist nicht aktiv." });
    const playerCount = room.players.size;
    if (Object.keys(room.votes).length < playerCount) return cb?.({ error: "Warte, bis alle abgestimmt haben." });
    nextQuestion(room);
    cb?.({ ok: true });
    emitRoom(room);
  });

  socket.on("disconnect", () => {
    for (const [code, room] of rooms) {
      if (room.players.has(socket.id)) {
        room.players.delete(socket.id);
        delete room.votes[socket.id];
        if (room.hostId === socket.id) {
          const nextHost = room.players.keys().next();
          if (!nextHost.done) {
            room.hostId = nextHost.value;
            room.players.get(room.hostId).isHost = true;
          }
        }
        if (room.players.size === 0) rooms.delete(code);
        else emitRoom(room);
      }
    }
  });
});

server.listen(PORT, () => console.log(`Entweder-Oder läuft auf http://localhost:${PORT}`));
