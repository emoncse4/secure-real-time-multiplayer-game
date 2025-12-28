import { canvasCalcs } from './canvas-data.mjs';

class Player {
  constructor({ x, y, score = 0, id, main = false }) {
    this.x = x;
    this.y = y;
    this.id = id;
    this.score = score;
    this.main = main;

    this.size = 20;
    this.speed = 2;

    this.moving = {
      up: false,
      down: false,
      left: false,
      right: false
    };
  }

  moveDir(dir) {
    if (this.moving.hasOwnProperty(dir)) {
      this.moving[dir] = true;
    }
  }

  stopDir(dir) {
    if (this.moving.hasOwnProperty(dir)) {
      this.moving[dir] = false;
    }
  }

  updatePosition() {
    if (this.moving.up) this.y -= this.speed;
    if (this.moving.down) this.y += this.speed;
    if (this.moving.left) this.x -= this.speed;
    if (this.moving.right) this.x += this.speed;

    // Keep player inside playfield
    this.x = Math.max(
      canvasCalcs.playFieldMinX,
      Math.min(
        this.x,
        canvasCalcs.playFieldMaxX - this.size
      )
    );

    this.y = Math.max(
      canvasCalcs.playFieldMinY,
      Math.min(
        this.y,
        canvasCalcs.playFieldMaxY - this.size
      )
    );
  }

  collision(item) {
    if (!item || item.destroyed) return false;

    const hit =
      this.x < item.x + item.size &&
      this.x + this.size > item.x &&
      this.y < item.y + item.size &&
      this.y + this.size > item.y;

    if (hit) {
      item.destroyed = this.id;
      this.score += item.value;
    }

    return hit;
  }

  calculateRank(players) {
    const sorted = [...players].sort((a, b) => b.score - a.score);
    return sorted.findIndex(p => p.id === this.id) + 1;
  }

  draw(context, item, assets, players) {
    this.updatePosition();
    this.collision(item);

    const img = this.main
      ? assets.mainPlayerArt
      : assets.otherPlayerArt;

    context.drawImage(img, this.x, this.y, this.size, this.size);

    // Draw score
    context.fillStyle = 'white';
    context.font = `10px 'Press Start 2P'`;
    context.textAlign = 'center';
    context.fillText(
      this.score,
      this.x + this.size / 2,
      this.y - 5
    );

    // Draw rank for main player
    if (this.main) {
      const rank = this.calculateRank(players);
      context.font = `13px 'Press Start 2P'`;
      context.textAlign = 'right';
      context.fillText(
        `Rank: ${rank} / ${players.length}`,
        canvasCalcs.canvasWidth - 10,
        32.5
      );
    }
  }
}

export default Player;
