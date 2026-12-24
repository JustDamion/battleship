import GameBoard from "./gameboard.js";

export default class Player {
  gameboard = new GameBoard();

  constructor(name) {
    if (!name) throw new TypeError("Player requires a name");
    this.name = name;
  }
}
