const canvasWidth = 640;
const canvasHeight = 480;

// UI spacing
const headerHeight = 50;
const borderSize = 2;

// Playfield dimensions
const playFieldMinX = 20;
const playFieldMinY = headerHeight;
const playFieldMaxX = canvasWidth - 20;
const playFieldMaxY = canvasHeight - 20;

const playFieldWidth = playFieldMaxX - playFieldMinX;
const playFieldHeight = playFieldMaxY - playFieldMinY;

// Random start position generator
const generateStartPos = (min, max, padding = 0) => {
  return Math.floor(
    Math.random() * (max - min - padding) + min
  );
};

// Export everything needed by the game
const canvasCalcs = {
  canvasWidth,
  canvasHeight,
  playFieldMinX,
  playFieldMinY,
  playFieldMaxX,
  playFieldMaxY,
  playFieldWidth,
  playFieldHeight
};

export { generateStartPos, canvasCalcs };
