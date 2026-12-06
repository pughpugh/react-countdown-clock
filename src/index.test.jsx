import fs from "node:fs";
import path from "node:path";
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

	it("scales the countdown arc relative to duration when provided", () => {
		const arcs = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn((...args) => arcs.push(args)),
			closePath: vi.fn(),
			restore: vi.fn(),
			fillText: vi.fn(),
			fill: vi.fn(),
		});

		try {
			render(
				<ReactCountdownClock
					seconds={30}
					duration={60}
					size={200}
					paused={true}
				/>,
			);

			// Foreground outer arc starts at 1.5*PI and ends at (2/60 * 30 + 1.5)*PI = 2.5*PI (half circle)
			expect(arcs).toContainEqual([
				100,
				100,
				100,
				Math.PI * 1.5,
				Math.PI * 2.5,
				false,
			]);
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("clamps the arc to a full circle if seconds exceeds duration and completes after seconds", () => {
		const arcs = [];
		const onCompleteMock = vi.fn();
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn((...args) => arcs.push(args)),
			closePath: vi.fn(),
			restore: vi.fn(),
			fillText: vi.fn(),
			fill: vi.fn(),
		});

		try {
			render(
				<ReactCountdownClock
					seconds={2}
					duration={1}
					size={200}
					onComplete={onCompleteMock}
				/>,
			);

			// Clamped to full circle: (2/1 * 1 + 1.5)*PI = 3.5*PI
			expect(arcs).toContainEqual([
				100,
				100,
				100,
				Math.PI * 1.5,
				Math.PI * 3.5,
				false,
			]);

			act(() => {
				vi.advanceTimersByTime(1200);
			});
			expect(onCompleteMock).not.toHaveBeenCalled();

			act(() => {
				vi.advanceTimersByTime(1300);
			});
			expect(onCompleteMock).toHaveBeenCalledTimes(1);
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("calls onTick once per whole-second transition down to 0", () => {
		const onTickMock = vi.fn();
		const onCompleteMock = vi.fn();
		render(
			<ReactCountdownClock
				seconds={3}
				onTick={onTickMock}
				onComplete={onCompleteMock}
			/>,
		);

		act(() => {
			vi.advanceTimersByTime(3500);
		});

		expect(onTickMock.mock.calls.map(([s]) => s)).toEqual([2, 1, 0]);
		expect(onCompleteMock).toHaveBeenCalledTimes(1);
	});

	it("calls onPause with remaining seconds when paused transitions from false to true", () => {
		const onPauseMock = vi.fn();
		const { rerender } = render(
			<ReactCountdownClock seconds={10} paused={false} onPause={onPauseMock} />,
		);

		act(() => {
			vi.advanceTimersByTime(2500);
		});
		expect(onPauseMock).not.toHaveBeenCalled();

		rerender(
			<ReactCountdownClock seconds={10} paused={true} onPause={onPauseMock} />,
		);

		expect(onPauseMock).toHaveBeenCalledTimes(1);
		const remaining = onPauseMock.mock.calls[0][0];
		expect(remaining).toBeGreaterThan(7);
		expect(remaining).toBeLessThan(8);
	});

	it("does not call onPause when mounted already paused", () => {
		const onPauseMock = vi.fn();
		render(
			<ReactCountdownClock seconds={10} paused={true} onPause={onPauseMock} />,
		);

		expect(onPauseMock).not.toHaveBeenCalled();
	});

	it("does not interrupt countdown when inline callback props change across renders", () => {
		const onCompleteMock = vi.fn();
		const { rerender } = render(
			<ReactCountdownClock
				seconds={2}
				onTick={() => {}}
				onComplete={() => onCompleteMock()}
			/>,
		);

		act(() => {
			vi.advanceTimersByTime(1000);
		});

		rerender(
			<ReactCountdownClock
				seconds={2}
				onTick={() => {}}
				onComplete={() => onCompleteMock()}
			/>,
		);

		act(() => {
			vi.advanceTimersByTime(1200);
		});

		expect(onCompleteMock).toHaveBeenCalledTimes(1);
	});

	it("maintains MM:SS format under 60 seconds when timeFormat is mm:ss", () => {
		const texts = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn(),
			closePath: vi.fn(),
			restore: vi.fn(),
			fill: vi.fn(),
			fillText: vi.fn((text) => texts.push(text)),
		});

		try {
			const { rerender } = render(
				<ReactCountdownClock
					seconds={180}
					timeFormat="mm:ss"
					showMilliseconds={false}
					paused={true}
				/>,
			);
			expect(texts).toContain("03:00");

			rerender(
				<ReactCountdownClock
					seconds={30}
					timeFormat="mm:ss"
					showMilliseconds={false}
					paused={true}
				/>,
			);
			expect(texts).toContain("00:30");

			rerender(
				<ReactCountdownClock
					seconds={5}
					timeFormat="mm:ss"
					showMilliseconds={false}
					paused={true}
				/>,
			);
			expect(texts).toContain("00:05");

			rerender(
				<ReactCountdownClock
					seconds={5.4}
					timeFormat="mm:ss"
					showMilliseconds={true}
					paused={true}
				/>,
			);
			expect(texts).toContain("00:05.4");
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("maintains HH:MM:SS format when timeFormat is hh:mm:ss", () => {
		const texts = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn(),
			closePath: vi.fn(),
			restore: vi.fn(),
			fill: vi.fn(),
			fillText: vi.fn((text) => texts.push(text)),
		});

		try {
			const { rerender } = render(
				<ReactCountdownClock
					seconds={3665}
					timeFormat="hh:mm:ss"
					showMilliseconds={false}
					paused={true}
				/>,
			);
			expect(texts).toContain("01:01:05");

			rerender(
				<ReactCountdownClock
					seconds={30}
					timeFormat="hh:mm:ss"
					showMilliseconds={false}
					paused={true}
				/>,
			);
			expect(texts).toContain("00:00:30");
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("uses custom formatTime callback when provided", () => {
		const texts = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn(),
			closePath: vi.fn(),
			restore: vi.fn(),
			fill: vi.fn(),
			fillText: vi.fn((text) => texts.push(text)),
		});

		try {
			render(
				<ReactCountdownClock
					seconds={45}
					formatTime={(secs) => `${Math.ceil(secs)}s left`}
					paused={true}
				/>,
			);
			expect(texts).toContain("45s left");
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("leaves the timer canvas blank on completion when completedText is omitted", () => {
		const fillTextCalls = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn(),
			closePath: vi.fn(),
			restore: vi.fn(),
			fill: vi.fn(),
			fillText: vi.fn((text) => fillTextCalls.push(text)),
		});

		try {
			const onCompleteMock = vi.fn();
			render(<ReactCountdownClock seconds={1} onComplete={onCompleteMock} />);

			fillTextCalls.length = 0;
			act(() => {
				vi.advanceTimersByTime(1500);
			});

			expect(onCompleteMock).toHaveBeenCalledTimes(1);
			// The last clear happened on completion without drawing any completion text
			expect(fillTextCalls).not.toContain("0");
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("renders completedText on completion without re-firing onComplete on prop updates", () => {
		const fillTextCalls = [];
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn(),
			closePath: vi.fn(),
			restore: vi.fn(),
			fill: vi.fn(),
			fillText: vi.fn((text) => fillTextCalls.push(text)),
		});

		try {
			const onCompleteMock = vi.fn();
			const { rerender } = render(
				<ReactCountdownClock
					seconds={1}
					completedText="Done"
					onComplete={onCompleteMock}
				/>,
			);

			act(() => {
				vi.advanceTimersByTime(1500);
			});

			expect(onCompleteMock).toHaveBeenCalledTimes(1);
			expect(fillTextCalls[fillTextCalls.length - 1]).toBe("Done");

			rerender(
				<ReactCountdownClock
					seconds={1}
					completedText="00:00"
					onComplete={onCompleteMock}
				/>,
			);

			act(() => {
				vi.advanceTimersByTime(500);
			});

			expect(onCompleteMock).toHaveBeenCalledTimes(1);
			expect(fillTextCalls[fillTextCalls.length - 1]).toBe("00:00");
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("draws numeric digits in fixed-width slots so positions do not jitter across proportional widths", () => {
		const calls = [];
		const charWidths = { 1: 12, 8: 20, 9: 20, ".": 6 };
		const originalGetContext = HTMLCanvasElement.prototype.getContext;
		HTMLCanvasElement.prototype.getContext = () => ({
			fillStyle: "",
			font: "",
			globalAlpha: 1,
			clearRect: vi.fn(),
			save: vi.fn(),
			scale: vi.fn(),
			beginPath: vi.fn(),
			arc: vi.fn(),
			closePath: vi.fn(),
			restore: vi.fn(),
			fill: vi.fn(),
			measureText: (str) => ({ width: charWidths[str] ?? 18 }),
			fillText: vi.fn((text, x, y) => calls.push({ text, x, y })),
		});

		try {
			const { rerender } = render(
				<ReactCountdownClock
					seconds={9.1}
					size={200}
					showMilliseconds={true}
					paused={true}
				/>,
			);
			const draws91 = calls.slice(-3);

			calls.length = 0;
			rerender(
				<ReactCountdownClock
					seconds={9.8}
					size={200}
					showMilliseconds={true}
					paused={true}
				/>,
			);
			const draws98 = calls.slice(-3);

			// Same x positions for all 3 slots ("9", ".", "1" vs "9", ".", "8")
			expect(draws91.map((d) => d.text)).toEqual(["9", ".", "1"]);
			expect(draws98.map((d) => d.text)).toEqual(["9", ".", "8"]);
			expect(draws91.map((d) => d.x)).toEqual(draws98.map((d) => d.x));

			// Non-numeric text (pausedText) still draws as a single proportional string
			calls.length = 0;
			rerender(
				<ReactCountdownClock
					seconds={9.8}
					size={200}
					paused={true}
					pausedText="Paused"
				/>,
			);
			expect(calls[calls.length - 1]).toEqual({
				text: "Paused",
				x: 100,
				y: 100,
			});
		} finally {
			HTMLCanvasElement.prototype.getContext = originalGetContext;
		}
	});

	it("keeps TypeScript declaration props in sync with propTypes", () => {
		const dts = fs.readFileSync(
			path.resolve(process.cwd(), "src/index.d.ts"),
			"utf8",
		);
		const interfaceMatch = dts.match(
			/interface ReactCountdownClockProps\s*\{([\s\S]*?)\}/,
		);
		expect(interfaceMatch).toBeTruthy();

		const dtsProps = Array.from(
			interfaceMatch[1].matchAll(/^\s*(\w+)\??:/gm),
			(m) => m[1],
		).sort();
		const propTypeKeys = Object.keys(ReactCountdownClock.propTypes).sort();

		expect(dtsProps).toEqual(propTypeKeys);
	});
});
