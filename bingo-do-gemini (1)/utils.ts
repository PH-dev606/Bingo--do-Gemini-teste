
import { BingoBoard } from './types';

export const generateBoard = (): BingoBoard => {
  const board: any[][] = [[], [], [], [], []];
  const ranges = [
    [1, 15],  // B
    [16, 30], // I
    [31, 45], // N
    [46, 60], // G
    [61, 75], // O
  ];

  for (let col = 0; col < 5; col++) {
    const [min, max] = ranges[col];
    const available = Array.from({ length: max - min + 1 }, (_, i) => i + min);
    const shuffled = available.sort(() => Math.random() - 0.5);
    
    for (let row = 0; row < 5; row++) {
      if (row === 2 && col === 2) {
        board[row][col] = { value: "FREE", marked: true };
      } else {
        board[row][col] = { value: shuffled[row], marked: false };
      }
    }
  }

  return board as BingoBoard;
};

export const checkWin = (board: BingoBoard): number[][] | null => {
  for (let i = 0; i < 5; i++) {
    if (board[i].every(cell => cell.marked)) return Array.from({ length: 5 }, (_, j) => [i, j]);
  }
  for (let j = 0; j < 5; j++) {
    let allMarked = true;
    for (let i = 0; i < 5; i++) if (!board[i][j].marked) { allMarked = false; break; }
    if (allMarked) return Array.from({ length: 5 }, (_, i) => [i, j]);
  }
  let diag1 = true;
  for (let i = 0; i < 5; i++) if (!board[i][i].marked) { diag1 = false; break; }
  if (diag1) return Array.from({ length: 5 }, (_, i) => [i, i]);
  let diag2 = true;
  for (let i = 0; i < 5; i++) if (!board[i][4 - i].marked) { diag2 = false; break; }
  if (diag2) return Array.from({ length: 5 }, (_, i) => [i, 4 - i]);
  return null;
};
