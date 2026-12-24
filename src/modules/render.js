function renderBoard(gameboard, container, hideShips = false) {
  gameboard.board.forEach((row, rowIndex) => {
    row.forEach((cell, columnIndex) => {
      const square = document.createElement("button");
      square.setAttribute("class", "board__square");
      square.setAttribute("data-row", rowIndex);
      square.setAttribute("data-column", columnIndex);

      if (gameboard.missedAttacks.has(`${rowIndex},${columnIndex}`)) {
        square.classList.add("board__square--miss");
      }

      if (gameboard.hitAttacks.has(`${rowIndex},${columnIndex}`)) {
        square.classList.add("board__square--hit");
      }

      if (!hideShips && gameboard.shipPositions.has(`${rowIndex},${columnIndex}`)) {
        square.classList.add("ship");
      }

      container.appendChild(square);
    });
  });
}

function renderPlayer(gameboard, playerName, isBot) {
  const gameDiv = document.getElementById("game");
  const playerDiv = document.getElementById(`${playerName}-div`) || document.createElement("div");
  playerDiv.setAttribute("id", `${playerName}-div`);
  playerDiv.setAttribute("class", "player");

  const player = document.getElementById(playerName) || document.createElement("div");
  player.setAttribute("id", playerName);

  const playerTitle =
    document.getElementById(`${playerName}-title`) || document.createElement("h1");
  playerTitle.textContent = isBot ? "Enemy Waters" : "Friendly Waters";
  playerTitle.setAttribute("id", `${playerName}-title`);
  playerTitle.setAttribute("class", "player__title");

  const playerBoard =
    document.getElementById(`${playerName}-board`) || document.createElement("div");
  playerBoard.setAttribute("class", "board");
  playerBoard.setAttribute("id", `${playerName}-board`);

  player.appendChild(playerTitle);
  player.appendChild(playerBoard);
  playerDiv.appendChild(player);
  gameDiv.appendChild(playerDiv);

  playerBoard.textContent = "";
  renderBoard(gameboard, playerBoard, isBot);
}

function renderPlacement(gameboard) {
  const section = document.getElementById("placement");
  section.textContent = "";
  const placement = document.createElement("div");
  placement.setAttribute("class", "placement");
  const board = document.createElement("div");
  board.setAttribute("class", "placement__board board");

  placement.appendChild(board);
  section.appendChild(placement);
  renderBoard(gameboard, board, false);
}

function hidePlacement() {
  const section = document.getElementById("placement");
  section.textContent = "";
}

function hideButtons() {
  const placeButton = document.getElementById("place-button");
  const playButton = document.getElementById("play-button");

  placeButton.style.display = "none";
  playButton.style.display = "none";
}

export { renderPlayer, renderPlacement, hidePlacement, hideButtons };
