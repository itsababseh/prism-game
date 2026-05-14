export function radialPos(index, total, radiusPct, offsetDeg = -90) {
  const angle = (offsetDeg + (360 / total) * index) * (Math.PI / 180);
  return {
    x: 50 + radiusPct * Math.cos(angle),
    y: 50 + radiusPct * Math.sin(angle),
  };
}
