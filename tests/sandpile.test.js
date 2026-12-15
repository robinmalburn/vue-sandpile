import { describe, expect, it } from "vitest";
import { topple } from "../src/js/sandpile.js";

describe("one sandpile step", () => {
    it("leaves stable cells unchanged", () => {
        expect(topple([0, 1, 2, 3], 2, 2)).toEqual([0, 1, 2, 3]);
    });

    it("distributes grains to the four orthogonal neighbours without mutating the input", () => {
        const grid = Object.freeze([0, 0, 0, 0, 4, 0, 0, 0, 0]);
        expect(topple(grid, 3, 3)).toEqual([
            0, 1, 0,
            1, 0, 1,
            0, 1, 0,
        ]);
    });

    it("loses two grains at a corner", () => {
        expect(topple([4, 0, 0, 0], 2, 2)).toEqual([0, 1, 1, 0]);
    });

    it("loses one grain at the right edge without wrapping to the next row", () => {
        expect(topple([0, 0, 0, 4, 0, 0], 2, 3)).toEqual([0, 1, 1, 0, 0, 1]);
    });

    it("topples adjacent unstable cells simultaneously", () => {
        expect(topple([4, 4, 0, 0], 2, 2)).toEqual([1, 1, 1, 1]);
    });

    it("defers newly unstable cells to the next step", () => {
        const next = topple([4, 3, 4], 3, 1);
        expect(next).toEqual([0, 5, 0]);
        expect(topple(next, 3, 1)).toEqual([1, 1, 1]);
    });

    it("topples each cell at most once per step", () => {
        expect(topple([9], 1, 1)).toEqual([5]);
    });
});
