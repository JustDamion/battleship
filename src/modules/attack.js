function randomAttackCoords(board) {
  const cells = board.getUnattackedCells();
  if (cells.length === 0) return null;
  return cells[Math.floor(Math.random() * cells.length)];
}

export { randomAttackCoords };
