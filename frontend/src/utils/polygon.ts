export const calculatePolygonCentroid = (points: {x: number, y: number}[]) => {
  let x = 0, y = 0;
  points.forEach(p => { x += p.x; y += p.y; });
  return { x: x / points.length, y: y / points.length };
};
