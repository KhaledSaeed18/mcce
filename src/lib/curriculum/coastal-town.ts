interface House {
  id: string;
  roof: string;
  transform: string;
}
function buildHillside() {
  const houses: House[] = [];
  for (let row = 0; row < 4; row += 1) {
    const step = 24 + row * 7;
    for (let x = 510 + row * 84; x < 1140; x += step) {
      const rise = (x - 510) * 0.19;
      const scale = 0.56 + row * 0.19;
      const y =
        229 - rise + row * 32 + Math.sin(x * 0.07) * 10 + Math.sin(x) * 5;
      houses.push({
        id: `${row}-${x}`,
        transform: `translate(${x} ${Math.floor(y)}) scale(${scale})`,
        roof: (x + row) % 5 < 2 ? "#tram-flat" : "#tram-villa",
      });
    }
  }
  return houses;
}
export const HILLSIDE = buildHillside();
export const WAVES = Array.from({ length: 64 }, (_, i) => ({
  x: (i * 137) % 705,
  y: 244 + ((i * 29) % 80),
  width: 6 + ((i * 31) % 55),
}));
export const STARS = Array.from({ length: 48 }, (_, i) => ({
  x: (i * 257) % 1100,
  y: 7 + ((i * i * 31 + i * 17) % 124),
}));
