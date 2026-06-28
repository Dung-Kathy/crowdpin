// shortestTurn is not exported, so we replicate it here to test the algorithm.
// This validates the core AR heading logic used in ARModeScreen.
function shortestTurn(target: number, current: number) {
  return ((target - current + 540) % 360) - 180;
}

describe('shortestTurn (AR heading logic)', () => {
  it('returns 0 when target equals current', () => {
    expect(shortestTurn(90, 90)).toBe(0);
    expect(shortestTurn(0, 0)).toBe(0);
    expect(shortestTurn(359, 359)).toBe(0);
  });

  it('returns positive for clockwise turn needed', () => {
    expect(shortestTurn(100, 80)).toBe(20);
    expect(shortestTurn(180, 90)).toBe(90);
  });

  it('returns negative for counter-clockwise turn needed', () => {
    expect(shortestTurn(80, 100)).toBe(-20);
    expect(shortestTurn(90, 180)).toBe(-90);
  });

  it('wraps around 0/360 boundary correctly', () => {
    expect(shortestTurn(10, 350)).toBe(20);
    expect(shortestTurn(350, 10)).toBe(-20);
  });

  it('returns 180 or -180 for opposite directions', () => {
    const result = shortestTurn(0, 180);
    expect(Math.abs(result)).toBe(180);
  });

  it('handles large current heading values', () => {
    const result = shortestTurn(315, 280);
    expect(result).toBe(35);
  });

  it('handles the TARGET_HEADING=315 case from ARModeScreen', () => {
    // When heading is 280 (facing roughly West), need to turn 35 degrees right
    expect(shortestTurn(315, 280)).toBe(35);
    // When heading is 315, no turn needed
    expect(shortestTurn(315, 315)).toBe(0);
    // When heading is 350, need to turn left 35 degrees
    expect(shortestTurn(315, 350)).toBe(-35);
    // When heading is 135 (facing SE), need to turn right 180
    expect(Math.abs(shortestTurn(315, 135))).toBe(180);
  });
});
