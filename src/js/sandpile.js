import { pixelToCoord } from "./utilities.js";

export function topple(sand, cols, rows) {
    const next = Array.from(sand);

    sand.forEach((grains, idx) => {
        if (grains >= 4) {
            const { x, y } = pixelToCoord(idx, cols);
            next[idx] -= 4;

            if (x > 0) {
                next[idx - 1] += 1;
            }
            if (x < cols - 1) {
                next[idx + 1] += 1;
            }
            if (y > 0) {
                next[idx - cols] += 1;
            }
            if (y < rows - 1) {
                next[idx + cols] += 1;
            }
        }
    });

    return next;
}
