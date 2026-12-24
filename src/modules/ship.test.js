import { beforeEach, describe, expect, it } from "@jest/globals";
import Ship from "./ship.js";

let ship = null;

beforeEach(() => {
  ship = new Ship(3);
});

describe("ship creation", () => {
  it("should error when length is 0", () => {
    expect(() => new Ship(0)).toThrow(RangeError);
  });

  it("should error when length is less than 0", () => {
    expect(() => new Ship(-1)).toThrow(RangeError);
  });
});

describe("hit and sink", () => {
  it("should not increase number of hits if ship is sunk", () => {
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
    ship.hit();
    expect(ship.hits).toBe(3);
  });

  it("should check that the ship is not sunk", () => {
    expect(ship.isSunk()).toBe(false);
  });

  it("should hit ship and check that ship is sunk", () => {
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});
