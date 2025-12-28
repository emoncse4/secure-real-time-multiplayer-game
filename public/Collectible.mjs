import { canvasCalcs } from './canvas-data.mjs';

class Collectible {
  constructor({ x, y, value, id }) {
    this.x = x;
    this.y = y;
    this.value = value;
    this.id = id;

    this.size = 15;
    this.destroyed = false;
  }

  draw(context, assets) {
    if (this.destroyed) return;

    let img;

    switch (this.value) {
      case 1:
        img = assets.bronzeCoinArt;
        break;
      case 5:
        img = assets.silverCoinArt;
        break;
      case 10:
        img = assets.goldCoinArt;
        break;
      default:
        return;
    }

    context.drawImage(img, this.x, this.y, this.size, this.size);
  }

  static randomCoin(id) {
    const values = [1, 5, 10];
    const value = values[Math.floor(Math.random() * values.length)];

    return {
      id,
      value,
      x:
        Math.floor(
          Math.random() *
            (canvasCalcs.playFieldWidth - 20)
        ) + canvasCalcs.playFieldMinX,
      y:
        Math.floor(
          Math.random() *
            (canvasCalcs.playFieldHeight - 20)
        ) + canvasCalcs.playFieldMinY
    };
  }
}

/*
  Note: Attempt to export this for use
  in server.js
*/
try {
  module.exports = Collectible;
} catch (e) {}

export default Collectible;
