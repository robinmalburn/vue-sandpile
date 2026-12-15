import { expect, it } from "vitest";
import { coordToPixel, pixelToCoord } from "../src/js/utilities.js";

it.each([
    [0, 0, 0],
    [4, 0, 4],
    [0, 1, 5],
    [2, 3, 17],
])("maps (%i, %i) to index %i and back on a five-column grid", (x, y, index) => {
    expect(coordToPixel(x, y, 5)).toBe(index);
    expect(pixelToCoord(index, 5)).toEqual({ x, y });
});
