const controls = (player, socket) => {
  const keyMap = {
    w: 'up',
    a: 'left',
    s: 'down',
    d: 'right',
    ArrowUp: 'up',
    ArrowLeft: 'left',
    ArrowDown: 'down',
    ArrowRight: 'right'
  };

  const pressed = {};

  const emitMove = dir => {
    socket.emit('move-player', {
      id: player.id,
      dir,
      posObj: { x: player.x, y: player.y }
    });
  };

  const emitStop = dir => {
    socket.emit('stop-player', {
      id: player.id,
      dir,
      posObj: { x: player.x, y: player.y }
    });
  };

  document.addEventListener('keydown', e => {
    const dir = keyMap[e.key];
    if (!dir || pressed[e.key]) return;

    pressed[e.key] = true;
    player.moveDir(dir);
    emitMove(dir);
  });

  document.addEventListener('keyup', e => {
    const dir = keyMap[e.key];
    if (!dir) return;

    pressed[e.key] = false;
    player.stopDir(dir);
    emitStop(dir);
  });

  // Prevent stuck movement if window loses focus
  window.addEventListener('blur', () => {
    Object.keys(pressed).forEach(key => {
      if (pressed[key]) {
        const dir = keyMap[key];
        player.stopDir(dir);
        emitStop(dir);
        pressed[key] = false;
      }
    });
  });
};

export default controls;
