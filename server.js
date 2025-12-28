require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
const helmet = require('helmet');

const fccTestingRoutes = require('./routes/fcctesting.js');
const runner = require('./test-runner.js');

// Server-side Collectible (CommonJS fallback works)
const Collectible = require('./public/Collectible.mjs');

const app = express();

/* ======================
   SECURITY (FCC REQUIRED)
====================== */

app.disable('x-powered-by');

app.use(helmet());
app.use(helmet.noSniff());
app.use(helmet.xssFilter());
app.use(
  helmet.noCache({
    noEtag: true
  })
);

app.use((req, res, next) => {
  res.setHeader('X-Powered-By', 'PHP 7.4.3');
  next();
});

/* ======================
   STATIC & MIDDLEWARE
====================== */

app.use('/public', express.static(process.cwd() + '/public'));
app.use('/assets', express.static(process.cwd() + '/assets'));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors({ origin: '*' }));

/* ======================
   ROUTES
====================== */

app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/views/index.html');
});

fccTestingRoutes(app);

// 404 handler
app.use((req, res) => {
  res.status(404).type('text').send('Not Found');
});

/* ======================
   SOCKET.IO GAME SERVER
====================== */

const server = http.createServer(app);
const io = socketIO(server);

// Game state
let players = {};
let coin = Collectible.randomCoin(0);
let coinId = 1;

io.on('connection', socket => {
  console.log('Player connected:', socket.id);

  // Send initial state
  socket.emit('init', {
    id: socket.id,
    players: Object.values(players),
    coin
  });

  socket.on('new-player', player => {
    players[socket.id] = player;
    socket.broadcast.emit('new-player', player);
  });

  socket.on('move-player', data => {
    socket.broadcast.emit('move-player', data);
  });

  socket.on('stop-player', data => {
    socket.broadcast.emit('stop-player', data);
  });

  socket.on('destroy-item', ({ playerId, coinValue }) => {
    if (players[playerId]) {
      players[playerId].score += coinValue;
      io.emit('update-player', players[playerId]);
    }

    coin = Collectible.randomCoin(coinId++);
    io.emit('new-coin', coin);
  });

  socket.on('disconnect', () => {
    delete players[socket.id];
    io.emit('remove-player', socket.id);
    console.log('Player disconnected:', socket.id);
  });
});

/* ======================
   START SERVER
====================== */

const portNum = process.env.PORT || 3000;

server.listen(portNum, () => {
  console.log(`Listening on port ${portNum}`);

  if (process.env.NODE_ENV === 'test') {
    console.log('Running Tests...');
    setTimeout(() => {
      try {
        runner.run();
      } catch (err) {
        console.error(err);
      }
    }, 1500);
  }
});

module.exports = app;
