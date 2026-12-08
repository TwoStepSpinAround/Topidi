// Pladsholder-spil: "4 på stribe" med jeres avatarer som brikker.
// Ren logik uden netværk, så spillet nemt kan skiftes ud senere.
export const COLS = 7, ROWS = 6;

export function emptyBoard() { return Array(COLS * ROWS).fill(0); }

// Returnerer rækken brikken lander i, eller -1 hvis kolonnen er fuld.
export function dropRow(board, col) {
  for (let r = ROWS - 1; r >= 0; r--) if (board[r * COLS + col] === 0) return r;
  return -1;
}

// Returnerer {winner: 1|2, cells:[...]}, {winner:'draw'} eller null.
export function checkResult(board) {
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const p = board[r * COLS + c];
    if (!p) continue;
    for (const [dr, dc] of dirs) {
      const cells = [];
      for (let k = 0; k < 4; k++) {
        const rr = r + dr * k, cc = c + dc * k;
        if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS || board[rr * COLS + cc] !== p) break;
        cells.push(rr * COLS + cc);
      }
      if (cells.length === 4) return { winner: p, cells };
    }
  }
  return board.every(v => v) ? { winner: 'draw', cells: [] } : null;
}
