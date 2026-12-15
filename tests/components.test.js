// @vitest-environment jsdom
import { createPinia } from "pinia";
import { nextTick } from "vue";
import { enableAutoUnmount, mount, shallowMount } from "@vue/test-utils";
import { afterEach, expect, it, vi } from "vitest";
import ButtonToggle from "../src/js/components/ButtonToggle.vue";
import MenuCollapsible from "../src/js/components/MenuCollapsible.vue";
import MainApp from "../src/js/components/MainApp.vue";
import { useCanvasStore, useSandStore } from "../src/js/stores/index.js";

enableAutoUnmount(afterEach);
afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

it("toggles the button label and emits the new state on each click", async () => {
    const wrapper = mount(ButtonToggle, {
        props: { inactiveText: "Pause", activeText: "Play" },
    });
    const button = wrapper.get("button");
    expect(button.text()).toBe("Pause");
    await button.trigger("click");
    expect(button.text()).toBe("Play");
    await button.trigger("click");
    expect(button.text()).toBe("Pause");
    expect(wrapper.emitted("toggle")).toEqual([[true], [false]]);
});

it("can start with the active label", () => {
    const wrapper = mount(ButtonToggle, {
        props: { startActive: true, activeText: "Play" },
    });
    expect(wrapper.text()).toBe("Play");
});

it("opens and closes the menu contents", async () => {
    const wrapper = mount(MenuCollapsible, {
        attachTo: document.body,
        slots: { default: "<span>Controls</span>" },
    });
    const contents = wrapper.get("span");
    expect(contents.isVisible()).toBe(false);
    await wrapper.get("button").trigger("click");
    expect(contents.isVisible()).toBe(true);
    await wrapper.get("button").trigger("click");
    expect(contents.isVisible()).toBe(false);
});

it("seeds the centre, advances a frame and restarts the simulation", async () => {
    const frame = vi.fn();
    vi.stubGlobal("requestAnimationFrame", frame);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
        width: 325, height: 325,
    });
    const pinia = createPinia();
    const sand = useSandStore(pinia);
    const canvas = useCanvasStore(pinia);
    sand.setStartingSand(4);
    const wrapper = shallowMount(MainApp, { global: { plugins: [pinia] } });
    await nextTick();

    const centre = Math.floor(canvas.rows * canvas.cols / 2);
    expect(sand.sand[centre]).toBe(4);
    expect(sand.sandTotal).toBe(4);
    frame.mock.calls[0][0]();
    expect(sand.sand[centre]).toBe(0);
    expect(sand.sand[centre + canvas.cols]).toBe(1);
    expect(sand.sandTotal).toBe(4);

    await wrapper.get("button").trigger("click");
    expect(sand.sand[centre]).toBe(4);
    expect(sand.sandTotal).toBe(4);
});
