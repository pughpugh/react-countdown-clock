import type { FC } from "react";

export type TimeFormat = "hms" | "mm:ss" | "hh:mm:ss" | "seconds";

export interface ReactCountdownClockProps {
	/** Countdown duration in seconds. Defaults to `60`. */
	seconds?: number;
	/** Total duration in seconds represented by a full ring. Defaults to `seconds`. */
	duration?: number;
	/** Width and height of the canvas element in pixels. Defaults to `300`. */
	size?: number;
	/** Thickness of the countdown ring in pixels. Defaults to `radius - radius / 1.8`. */
	weight?: number;
	/** Primary color of the countdown arc (also fallback for `fontColor` and `backgroundColor`). Defaults to `"#000"`. */
	color?: string;
	/** Color of the countdown text. Defaults to `color`. */
	fontColor?: string;
	/** Color of the background ring track. Defaults to `color` at `alpha / 3` opacity. */
	backgroundColor?: string;
	/** CSS font size (e.g. `"32px"`) or `"auto"` for dynamic sizing. Defaults to `"auto"`. */
	fontSize?: string;
	/** CSS font family for the countdown text. Defaults to `"Arial"`. */
	font?: string;
	/** Opacity of the canvas (`0` to `1`). Defaults to `1`. */
	alpha?: number;
	/** Built-in display format. Defaults to `"hms"`. */
	timeFormat?: TimeFormat;
	/** Custom formatter for the displayed text. Takes precedence over `timeFormat`. */
	formatTime?: (secondsRemaining: number) => string;
	/** Callback fired when the countdown reaches `0`. */
	onComplete?: () => void;
	/** Callback fired when the clock is clicked or activated with `Enter`. */
	onClick?: () => void;
	/** Callback fired once per whole-second transition down to `0`. */
	onTick?: (secondsRemaining: number) => void;
	/** Callback fired with remaining seconds when `paused` transitions from `false` to `true`. */
	onPause?: (secondsRemaining: number) => void;
	/** Show tenths of a second (`0.1s`) during the final 10 seconds. Defaults to `true`. */
	showMilliseconds?: boolean;
	/** Pause or resume the countdown. Defaults to `false`. */
	paused?: boolean;
	/** Custom text displayed while paused. Defaults to the current remaining time. */
	pausedText?: string;
	/** Optional text displayed when the countdown reaches `0`. Leaves center blank when omitted. */
	completedText?: string;
}

declare const ReactCountdownClock: FC<ReactCountdownClockProps>;

export default ReactCountdownClock;
