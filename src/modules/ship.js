export default class Ship {
  #hits = 0;

  constructor(length) {
    if (length < 1 || !Number.isInteger(length)) {
      throw new RangeError("Ship length must be integer greater than 0");
    }

    this.length = length;
  }

  get hits() {
    return this.#hits;
  }

  hit() {
    if (!this.isSunk()) this.#hits++;
  }

  isSunk() {
    return this.#hits >= this.length;
  }
}
