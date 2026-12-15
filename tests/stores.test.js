import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";
import { useCanvasStore, useHeatmapStore, useSandStore } from "../src/js/stores/index.js";

beforeEach(() => {
    setActivePinia(createPinia());
});

describe("sand", () => {
    it("starts with an empty grid", () => {
        expect(useSandStore().sandTotal).toBe(0);
    });

    it("recalculates the total when replacing a cell", () => {
        const store = useSandStore();
        store.setSand([1, 2, 3]);
        expect(store.sandTotal).toBe(6);
        store.updateSand({ idx: 1, amount: 5 });
        expect(store.sand).toEqual([1, 5, 3]);
        expect(store.sandTotal).toBe(9);
    });

    it("parses amounts from form inputs", () => {
        const store = useSandStore();
        store.setBaseSand("2");
        store.setStartingSand("500");
        expect(store.baseSand).toBe(2);
        expect(store.startingSand).toBe(500);
    });

    it("resets both sand settings", () => {
        const store = useSandStore();
        store.setBaseSand(3);
        store.setStartingSand(10);
        store.resetSand();
        expect(store.baseSand).toBe(0);
        expect(store.startingSand).toBe(1000);
    });
});

describe("canvas", () => {
    it("counts only complete cells after resizing", () => {
        const store = useCanvasStore();
        store.setWidth("359");
        store.setHeight("315");
        store.setResolution("10");
        expect(store.cols).toBe(35);
        expect(store.rows).toBe(31);
    });

    it.each([5, 10, 15])("keeps grid limits odd at resolution %i", (resolution) => {
        const store = useCanvasStore();
        store.setResolution(resolution);
        for (const limit of [store.minWidth, store.maxWidth, store.minHeight, store.maxHeight]) {
            expect(Math.floor(limit / resolution) % 2).toBe(1);
        }
    });

    it("restores the initial size and resolution", () => {
        const store = useCanvasStore();
        store.setWidth(500);
        store.setHeight(400);
        store.setResolution(10);
        store.resetDimensions();
        expect([store.width, store.height, store.resolution]).toEqual([325, 325, 5]);
    });
});

describe("heatmap", () => {
    it("changes only the selected colour", () => {
        const store = useHeatmapStore();
        const original = { ...store.$state };
        store.updateColor({ step: "color2", color: "#ffffff" });
        expect(store.$state).toEqual({ ...original, color2: "#ffffff" });
    });

    it("restores the original palette", () => {
        const store = useHeatmapStore();
        const original = { ...store.$state };
        for (const step of Object.keys(original)) {
            store.updateColor({ step, color: "#000000" });
        }
        store.resetColors();
        expect(store.$state).toEqual(original);
    });
});
