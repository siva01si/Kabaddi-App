const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173" }
});

let waitingPlayer = null;

io.on('connection', (socket) => {
  console.log('Warrior Connected:', socket.id);

  // SOLO AI MODE: Instant Battle with Puluthi
  socket.on('start_solo_ai', (data) => {
    const aiOpponent = {
      name: 'PULUTHI',
      role: 'STREET LEGEND',
      weapon: 'Rusty Chain',
      color: '#ffaa00',
      isAI: true
    };
    socket.emit('match_found', {
      player: data.character,
      opponent: aiOpponent,
      arena: "THE PIT (AI ARENA)"
    });
  });

  // MULTIPLAYER MODE: Match with another human
  socket.on('join_multiplayer', (data) => {
    if (waitingPlayer && waitingPlayer.id !== socket.id) {
      // Match found!
      const opponentData = waitingPlayer.data;
      
      // Notify both players
      io.to(waitingPlayer.id).emit('match_found', {
        player: opponentData,
        opponent: data.character,
        arena: "LORD'S STADIUM"
      });
      
      socket.emit('match_found', {
        player: data.character,
        opponent: opponentData,
        arena: "LORD'S STADIUM"
      });
      
      waitingPlayer = null;
    } else {
      waitingPlayer = { id: socket.id, data: data.character };
      console.log('Player waiting for human opponent...');
    }
  });

  socket.on('disconnect', () => {
    if (waitingPlayer && waitingPlayer.id === socket.id) waitingPlayer = null;
  });
});

server.listen(5000, () => console.log('Battle Server running on port 5000'));