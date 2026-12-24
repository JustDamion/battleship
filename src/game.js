import { hideButtons, hidePlacement, renderPlacement, renderPlayer } from "./modules/render.js";
import Player from "./modules/player.js";
import Ship from "./modules/ship.js";
import { randomAttackCoords } from "./modules/attack.js";

const PLAYER_ONE_NAME = "playerOne";
const PLAYER_TWO_NAME = "playerTwo";
const DIRECTIONS = ["up", "down", "left", "right"];

export default class Game {
  playerOne = new Player(PLAYER_ONE_NAME);
  playerTwo = new Player(PLAYER_TWO_NAME);
  activePlayer = this.playerOne;

  get opponent() {
    return this.activePlayer === this.playerOne ? this.playerTwo : this.playerOne;
  }

  isGameOver() {
    return this.playerOne.gameboard.isAllSunk() || this.playerTwo.gameboard.isAllSunk();
  }

  placeShipRandomly(player, ship) {
    let direction = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
    let randomRow = Math.floor(Math.random() * 10);
    let randomCol = Math.floor(Math.random() * 10);
    let placed = false;

    while (!placed) {
      direction = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];

      randomRow = Math.floor(Math.random() * 10);
      randomCol = Math.floor(Math.random() * 10);

      placed = player.gameboard.placeShip(ship, [randomRow, randomCol], direction);
    }
  }

  handleCellClick(event) {
    const row = Number(event.target.dataset.row);
    const column = Number(event.target.dataset.column);

    if (row >= 0 && column >= 0) {
      if (this.opponent.gameboard.isSquareAlreadyAttacked([row, column])) return;
      this.opponent.gameboard.receiveAttack([row, column]);

      if (this.isGameOver()) {
        alert("game over");
        return;
      }

      this.switchPlayer();
      const attackCoords = randomAttackCoords(this.opponent.gameboard);
      this.opponent.gameboard.receiveAttack(attackCoords);

      if (this.isGameOver()) {
        alert("game over");
        return;
      }

      this.switchPlayer();

      renderPlayer(this.playerOne.gameboard, PLAYER_ONE_NAME, false);
      renderPlayer(this.playerTwo.gameboard, PLAYER_TWO_NAME, true);
    }
  }

  switchPlayer() {
    this.activePlayer = this.activePlayer === this.playerOne ? this.playerTwo : this.playerOne;
  }

  start() {
    const SHIPS = [5, 4, 3, 3, 2];

    for (const length of SHIPS) {
      this.placeShipRandomly(this.playerTwo, new Ship(length));
    }

    renderPlacement(this.playerOne.gameboard);

    const placeButton = document.getElementById("place-button");

    let shipCount = 0;

    placeButton.addEventListener("click", () => {
      while (shipCount < SHIPS.length) {
        this.placeShipRandomly(this.playerOne, new Ship(SHIPS[shipCount]));
        renderPlacement(this.playerOne.gameboard);
        shipCount++;
      }
    });

    const playButton = document.getElementById("play-button");

    playButton.addEventListener("click", () => {
      renderPlayer(this.playerOne.gameboard, PLAYER_ONE_NAME, false);
      renderPlayer(this.playerTwo.gameboard, PLAYER_TWO_NAME, true);
      hidePlacement();
      hideButtons();

      const playerOneBoardElement = document.getElementById(`${PLAYER_ONE_NAME}-board`);
      const playerTwoBoardElement = document.getElementById(`${PLAYER_TWO_NAME}-board`);

      playerOneBoardElement.addEventListener("click", (event) => {
        if (this.activePlayer !== this.playerTwo) return;
        this.handleCellClick(event);
      });

      playerTwoBoardElement.addEventListener("click", (event) => {
        if (this.activePlayer !== this.playerOne) return;
        this.handleCellClick(event);
      });
    });
  }
}
