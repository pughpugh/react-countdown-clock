import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ReactCountdownClock from "./index.jsx";

describe("ReactCountdownClock", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it("renders the container and canvases", () => {
		const { container } = render(<ReactCountdownClock seconds={60} />);
		const wrapper = container.querySelector(".react-countdown-clock");
		expect(wrapper).toBeTruthy();

		const canvases = container.querySelectorAll("canvas");
		expect(canvases).toHaveLength(2); // Background and timer
	});

	it("calls onComplete when the timer finishes", () => {
		const onCompleteMock = vi.fn();
		render(<ReactCountdownClock seconds={2} onComplete={onCompleteMock} />);

		act(() => {
			// 200ms initial start delay + 2s countdown + some buffer
			vi.advanceTimersByTime(2500);
		});

		expect(onCompleteMock).toHaveBeenCalledTimes(1);
	});

	it("does not tick when paused", () => {
		const onCompleteMock = vi.fn();
		render(
			<ReactCountdownClock
				seconds={1}
				paused={true}
				onComplete={onCompleteMock}
			/>,
		);

		act(() => {
			vi.advanceTimersByTime(2000);
		});

		expect(onCompleteMock).not.toHaveBeenCalled();
	});

	it("calls onClick when clicked", () => {
		const onClickMock = vi.fn();
		const { container } = render(
			<ReactCountdownClock seconds={10} onClick={onClickMock} />,
		);

		const wrapper = container.querySelector(".react-countdown-clock");
		wrapper.click();

		expect(onClickMock).toHaveBeenCalledTimes(1);
	});

	it("restarts when the key prop changes", () => {
		const onCompleteMock = vi.fn();
		const { rerender } = render(
			<ReactCountdownClock key={0} seconds={2} onComplete={onCompleteMock} />,
		);

		act(() => {
			vi.advanceTimersByTime(1000);
		});
		expect(onCompleteMock).not.toHaveBeenCalled();

		rerender(
			<ReactCountdownClock key={1} seconds={2} onComplete={onCompleteMock} />,
		);

		// Old timer would have completed by now if unmount cleanup failed
		act(() => {
			vi.advanceTimersByTime(1500);
		});
		expect(onCompleteMock).not.toHaveBeenCalled();

		// New timer completes after its full 2s duration
		act(() => {
			vi.advanceTimersByTime(1000);
		});
		expect(onCompleteMock).toHaveBeenCalledTimes(1);
	});

	it("falls back to color for text and background when fontColor and backgroundColor are omitted", () => {
		const draws = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => {
			const ctx = {
				fillStyle: "",
				globalAlpha: 1,
				clearRect: vi.fn(),
				save: vi.fn(),
				scale: vi.fn(),
				beginPath: vi.fn(),
				arc: vi.fn(),
				closePath: vi.fn(),
				restore: vi.fn(),
				fillText: vi.fn(() => {
					draws.push({
						type: "text",
						fillStyle: ctx.fillStyle,
						globalAlpha: ctx.globalAlpha,
					});
				}),
				fill: vi.fn(() => {
					draws.push({
						type: "fill",
						fillStyle: ctx.fillStyle,
						globalAlpha: ctx.globalAlpha,
					});
				}),
			};
			return ctx;
		};

		try {
			render(
				<ReactCountdownClock
					seconds={10}
					color="#ff0000"
					alpha={0.9}
					paused={true}
				/>,
			);

			expect(draws).toContainEqual({
				type: "fill",
				fillStyle: "#ff0000",
				globalAlpha: 0.3,
			});
			expect(draws).toContainEqual({
				type: "text",
				fillStyle: "#ff0000",
				globalAlpha: 0.9,
			});
			expect(draws).toContainEqual({
				type: "fill",
				fillStyle: "#ff0000",
				globalAlpha: 0.9,
			});
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("uses fontColor and backgroundColor when provided", () => {
		const draws = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => {
			const ctx = {
				fillStyle: "",
				globalAlpha: 1,
				clearRect: vi.fn(),
				save: vi.fn(),
				scale: vi.fn(),
				beginPath: vi.fn(),
				arc: vi.fn(),
				closePath: vi.fn(),
				restore: vi.fn(),
				fillText: vi.fn(() => {
					draws.push({
						type: "text",
						fillStyle: ctx.fillStyle,
						globalAlpha: ctx.globalAlpha,
					});
				}),
				fill: vi.fn(() => {
					draws.push({
						type: "fill",
						fillStyle: ctx.fillStyle,
						globalAlpha: ctx.globalAlpha,
					});
				}),
			};
			return ctx;
		};

		try {
			render(
				<ReactCountdownClock
					seconds={10}
					color="#3b82f6"
					fontColor="#ffffff"
					backgroundColor="#334155"
					alpha={0.8}
					paused={true}
				/>,
			);

			expect(draws).toContainEqual({
				type: "fill",
				fillStyle: "#334155",
				globalAlpha: 0.8,
			});
			expect(draws).toContainEqual({
				type: "text",
				fillStyle: "#ffffff",
				globalAlpha: 0.8,
			});
			expect(draws).toContainEqual({
				type: "fill",
				fillStyle: "#3b82f6",
				globalAlpha: 0.8,
			});
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});
});
