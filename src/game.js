import { hideButtons, hidePlacement, renderPlacement, renderPlayer } from "./modules/render.js";
import { BOARD_SIZE } from "./modules/gameboard.js";
import Player from "./modules/player.js";
import Ship from "./modules/ship.js";
import { randomAttackCoords } from "./modules/attack.js";

const PLAYER_ONE_NAME = "Human";
const PLAYER_TWO_NAME = "Computer";
const DIRECTIONS = ["up", "down", "left", "right"];
const SHIPS = [5, 4, 3, 3, 2];

export default class Game {
  playerOne = new Player(PLAYER_ONE_NAME);
  playerTwo = new Player(PLAYER_TWO_NAME);
  activePlayer = this.playerOne;
  winner = null;

  get opponent() {
    return this.activePlayer === this.playerOne ? this.playerTwo : this.playerOne;
  }

  isGameOver() {
    return this.playerOne.gameboard.isAllSunk() || this.playerTwo.gameboard.isAllSunk();
  }

  placeShipRandomly(player, ship) {
    let direction = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
    let randomRow = Math.floor(Math.random() * BOARD_SIZE);
    let randomCol = Math.floor(Math.random() * BOARD_SIZE);
    let placed = false;

    while (!placed) {
      direction = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];

      randomRow = Math.floor(Math.random() * BOARD_SIZE);
      randomCol = Math.floor(Math.random() * BOARD_SIZE);

      placed = player.gameboard.placeShip(ship, [randomRow, randomCol], direction);
    }
  }

  handleCellClick(event) {
    const row = Number(event.target.dataset.row);
    const column = Number(event.target.dataset.column);

    if (row >= 0 && column >= 0) {
      if (this.opponent.gameboard.isAttacked([row, column])) return;
      if (this.winner) return;
      this.opponent.gameboard.receiveAttack([row, column]);

      if (this.isGameOver()) {
        this.winner = this.playerOne;
        alert(`game over ${this.playerOne.name} wins!`);
        renderPlayer(this.playerOne.gameboard, PLAYER_ONE_NAME, false);
        renderPlayer(this.playerTwo.gameboard, PLAYER_TWO_NAME, true);
        return;
      }

      this.switchPlayer();
      const attackCoords = randomAttackCoords(this.opponent.gameboard);
      this.opponent.gameboard.receiveAttack(attackCoords);

      if (this.isGameOver()) {
        this.winner = this.playerTwo;
        alert(`game over ${this.playerTwo.name} wins!`);
        renderPlayer(this.playerOne.gameboard, PLAYER_ONE_NAME, false);
        renderPlayer(this.playerTwo.gameboard, PLAYER_TWO_NAME, true);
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
    let shipsPlaced = false;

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
      shipsPlaced = true;
    });

    const playButton = document.getElementById("play-button");

    playButton.addEventListener("click", () => {
      if (!shipsPlaced) return;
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
