// Keep the last direction through small jitters near the screen midpoint.
export function thumbSide(x, width, last = 0) {
  const offset = x - width/2;
  if (last && Math.abs(offset) < Math.min(16,width*.04)) return last;
  return offset < 0 ? 1 : -1;
}

// A light tap nudges the ship. Sustained input reaches full speed.
export function thumbGain(seconds) {
  const t = Math.min(1,seconds/.18);
  return .48 + .52*t*t*(3-2*t);
}
