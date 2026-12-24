const BOARD_SIZE = 10;
const DIRECTIONS = {
  up: [-1, 0],
  down: [1, 0],
  left: [0, -1],
  right: [0, 1],
};

export default class GameBoard {
  board = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
  shipPositions = new Set();
  missedAttacks = new Set();
  hitAttacks = new Set();

  key([row, col]) {
    return `${row},${col}`;
  }

  isInBounds([row, col]) {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
  }

  isAttacked([row, col]) {
    return this.getCellState([row, col]) === "hit" || this.getCellState([row, col]) === "miss";
  }

  getUnattackedCells() {
    const cells = [];
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (!this.isAttacked([row, col])) cells.push([row, col]);
      }
    }

    return cells;
  }

  getCellState([row, col]) {
    if (!this.isInBounds([row, col])) throw new RangeError("Out of bounds");
    const key = this.key([row, col]);

    if (this.hitAttacks.has(key)) return "hit";
    if (this.missedAttacks.has(key)) return "miss";
    return this.board[row][col] ? "ship" : "empty";
  }

  placeShip(ship, [row, col], direction) {
    for (let i = 0; i < ship.length; i++) {
      const placeRow = row + i * DIRECTIONS[direction][0];
      const placeCol = col + i * DIRECTIONS[direction][1];

      if (
        !this.isInBounds([placeRow, placeCol]) ||
        this.getCellState([placeRow, placeCol]) === "ship"
      )
        return false;
    }

    for (let i = 0; i < ship.length; i++) {
      const placeRow = row + i * DIRECTIONS[direction][0];
      const placeCol = col + i * DIRECTIONS[direction][1];

      this.board[placeRow][placeCol] = ship;
      this.shipPositions.add(this.key([placeRow, placeCol]));
    }

    return true;
  }

  receiveAttack([row, col]) {
    if (!this.isInBounds([row, col]) || this.isAttacked([row, col])) {
      throw new Error();
    }

    const ship = this.board[row][col];
    if (!ship) {
      this.missedAttacks.add(this.key([row, col]));
      return "miss";
    }

    this.board[row][col].hit();
    this.hitAttacks.add(this.key([row, col]));
    return ship.isSunk() ? "sunk" : "hit";
  }

  isAllSunk() {
    for (const row of this.board) {
      for (const square of row) {
        if (square && !square.isSunk()) {
          return false;
        }
      }
    }

    return true;
  }
}
