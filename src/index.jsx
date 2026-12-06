import PropTypes from "prop-types";
import { useCallback, useEffect, useRef } from "react";

const ReactCountdownClock = ({
	seconds = 60,
	duration,
	size = 300,
	weight,
	color = "#000",
	fontColor,
	backgroundColor,
	fontSize = "auto",
	font = "Arial",
	alpha = 1,
	timeFormat = "hms",
	formatTime,
	onComplete,
	onClick,
	onTick,
	onPause,
	showMilliseconds = true,
	paused = false,
	pausedText,
	completedText,
}) => {
	const backgroundCanvasRef = useRef(null);
	const timerCanvasRef = useRef(null);
	const containerRef = useRef(null);

	const timerIdRef = useRef(null);
	const lastFrameTimeRef = useRef(null);
	const secondsLeftRef = useRef(paused ? seconds : seconds - 0.01);
	const completedRef = useRef(false);
	const lastTickSecondRef = useRef(Math.ceil(secondsLeftRef.current));
	const onCompleteRef = useRef(onComplete);
	const onTickRef = useRef(onTick);
	const onPauseRef = useRef(onPause);
	const formatTimeRef = useRef(formatTime);
	const digitWidthCacheRef = useRef({ font: "", width: 0 });
	const hasFormatTime = typeof formatTime === "function";
	const prevPausedRef = useRef(paused);
	const prevSecondsRef = useRef(seconds);
	const prevColorRef = useRef(color);
	const prevFontColorRef = useRef(fontColor);
	const prevBackgroundColorRef = useRef(backgroundColor);

	const scale =
		typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
	const radius = size / 2;
	const totalDuration = duration ?? seconds;
	const fraction = totalDuration > 0 ? 2 / totalDuration : 0;
	const innerRadius = weight ? radius - weight : radius / 1.8;

	const formattedTime = useCallback(
		(secs) => {
			if (hasFormatTime && formatTimeRef.current) {
				return String(formatTimeRef.current(secs));
			}

			const decimals = secs < 10 && showMilliseconds ? 1 : 0;

			if (timeFormat === "mm:ss") {
				const minutes = Math.floor(secs / 60);
				const s = decimals
					? (Math.floor(secs * 10) / 10).toFixed(decimals)
					: Math.floor(secs % 60);
				const minutesStr = String(minutes).padStart(2, "0");
				const secondsStr = Number(s) < 10 ? `0${s}` : `${s}`;
				return `${minutesStr}:${secondsStr}`;
			}

			if (timeFormat === "hh:mm:ss") {
				const hours = Math.floor(secs / 3600);
				const minutes = Math.floor(secs / 60) % 60;
				const s = decimals
					? (Math.floor(secs * 10) / 10).toFixed(decimals)
					: Math.floor(secs % 60);
				const hoursStr = String(hours).padStart(2, "0");
				const minutesStr = String(minutes).padStart(2, "0");
				const secondsStr = Number(s) < 10 ? `0${s}` : `${s}`;
				return `${hoursStr}:${minutesStr}:${secondsStr}`;
			}

			if (timeFormat === "hms") {
				const hours = parseInt(secs / 3600, 10) % 24;
				const minutes = parseInt(secs / 60, 10) % 60;

				let s;
				if (decimals) {
					s = (Math.floor(secs * 10) / 10).toFixed(decimals);
				} else {
					s = Math.floor(secs % 60);
				}

				let hoursStr = `${hours}`;
				let minutesStr = `${minutes}`;
				let secondsStr = `${s}`;

				if (hours < 10) hoursStr = `0${hours}`;
				if (minutes < 10 && hours >= 1) minutesStr = `0${minutes}`;
				if (s < 10 && (minutes >= 1 || hours >= 1)) secondsStr = `0${s}`;

				const timeParts = [];
				if (hours > 0) timeParts.push(hoursStr);
				if (minutes > 0 || hours > 0) timeParts.push(minutesStr);
				timeParts.push(secondsStr);

				return timeParts.join(":");
			} else {
				return (Math.floor(secs * 10) / 10).toFixed(decimals);
			}
		},
		[timeFormat, showMilliseconds, hasFormatTime],
	);

	const getFontSize = useCallback(
		(timeString) => {
			if (fontSize === "auto") {
				let scaleSize;
				if (timeString.length >= 9) {
					scaleSize = 5;
				} else if (timeString.length >= 7) {
					scaleSize = 4; // hh:mm:ss or mm:ss.s
				} else if (timeString.length >= 5) {
					scaleSize = 3; // mm:ss
				} else {
					scaleSize = 2; // ss or ss.s
				}
				const sizePx = radius / scaleSize;
				return `${sizePx}px`;
			}
			return fontSize;
		},
		[fontSize, radius],
	);

	const clearTimer = useCallback(() => {
		const canvas = timerCanvasRef.current;
		if (canvas) {
			const ctx = canvas.getContext("2d");
			ctx.clearRect(0, 0, canvas.width, canvas.height);
		}
	}, []);

	const clearBackground = useCallback(() => {
		const canvas = backgroundCanvasRef.current;
		if (canvas) {
			const ctx = canvas.getContext("2d");
			ctx.clearRect(0, 0, canvas.width, canvas.height);
		}
	}, []);

	const drawBackground = useCallback(() => {
		clearBackground();
		const canvas = backgroundCanvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");

		ctx.save();
		ctx.scale(scale, scale);
		ctx.beginPath();
		ctx.globalAlpha = backgroundColor ? alpha : alpha / 3;
		ctx.fillStyle = backgroundColor || color;
		ctx.arc(radius, radius, radius, 0, Math.PI * 2, false);
		ctx.arc(radius, radius, innerRadius, Math.PI * 2, 0, true);
		ctx.closePath();
		ctx.fill();
		ctx.restore();
	}, [
		clearBackground,
		scale,
		alpha,
		color,
		backgroundColor,
		radius,
		innerRadius,
	]);

	const drawCenteredText = useCallback((ctx, text, cx, cy) => {
		if (typeof ctx.measureText === "function" && /^[0-9:.]+$/.test(text)) {
			let digitWidth;
			if (digitWidthCacheRef.current.font === ctx.font) {
				digitWidth = digitWidthCacheRef.current.width;
			} else {
				digitWidth = 0;
				for (let d = 0; d <= 9; d++) {
					digitWidth = Math.max(digitWidth, ctx.measureText(`${d}`).width);
				}
				digitWidthCacheRef.current = { font: ctx.font, width: digitWidth };
			}
			const widths = Array.from(text, (ch) =>
				ch >= "0" && ch <= "9" ? digitWidth : ctx.measureText(ch).width,
			);
			const totalWidth = widths.reduce((sum, w) => sum + w, 0);
			let x = cx - totalWidth / 2;
			for (let i = 0; i < text.length; i++) {
				ctx.fillText(text[i], x + widths[i] / 2, cy);
				x += widths[i];
			}
		} else {
			ctx.fillText(text, cx, cy);
		}
	}, []);

	const drawTimer = useCallback(
		(secs) => {
			const canvas = timerCanvasRef.current;
			if (!canvas) return;
			const ctx = canvas.getContext("2d");

			if (secs <= 0) {
				if (completedText != null) {
					ctx.save();
					ctx.scale(scale, scale);
					ctx.textAlign = "center";
					ctx.textBaseline = "middle";
					ctx.globalAlpha = alpha;
					ctx.fillStyle = fontColor || color;
					ctx.font = `bold ${getFontSize(completedText)} ${font}`;
					drawCenteredText(ctx, completedText, radius, radius);
					ctx.restore();
				}
				return;
			}

			const clampedSecs = Math.min(secs, totalDuration);
			const percent = fraction * clampedSecs + 1.5;
			const fTime = formattedTime(secs);
			const text = paused && pausedText != null ? pausedText : fTime;

			ctx.save();
			ctx.scale(scale, scale);
			ctx.textAlign = "center";
			ctx.textBaseline = "middle";
			ctx.globalAlpha = alpha;
			ctx.fillStyle = fontColor || color;
			ctx.font = `bold ${getFontSize(fTime)} ${font}`;
			drawCenteredText(ctx, text, radius, radius);
			ctx.fillStyle = color;
			ctx.beginPath();
			ctx.arc(radius, radius, radius, Math.PI * 1.5, Math.PI * percent, false);
			ctx.arc(
				radius,
				radius,
				innerRadius,
				Math.PI * percent,
				Math.PI * 1.5,
				true,
			);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
		},
		[
			fraction,
			totalDuration,
			formattedTime,
			paused,
			pausedText,
			completedText,
			scale,
			alpha,
			color,
			fontColor,
			getFontSize,
			drawCenteredText,
			font,
			radius,
			innerRadius,
		],
	);

	const updateCanvas = useCallback(
		(secs) => {
			clearTimer();
			drawTimer(secs);
		},
		[clearTimer, drawTimer],
	);

	const stopTimer = useCallback(() => {
		if (timerIdRef.current) {
			cancelAnimationFrame(timerIdRef.current);
			timerIdRef.current = null;
		}
	}, []);

	useEffect(() => {
		onCompleteRef.current = onComplete;
		onTickRef.current = onTick;
		onPauseRef.current = onPause;
		formatTimeRef.current = formatTime;
	}, [onComplete, onTick, onPause, formatTime]);

	const tick = useCallback(
		(timestamp) => {
			if (lastFrameTimeRef.current === null) {
				lastFrameTimeRef.current = timestamp;
			}

			const elapsed = (timestamp - lastFrameTimeRef.current) / 1000;
			lastFrameTimeRef.current = timestamp;

			secondsLeftRef.current -= elapsed;

			if (secondsLeftRef.current <= 0) {
				secondsLeftRef.current = 0;
				completedRef.current = true;
				if (lastTickSecondRef.current !== 0) {
					lastTickSecondRef.current = 0;
					onTickRef.current?.(0);
				}
				onCompleteRef.current?.();
				updateCanvas(0);
			} else {
				const currentSecond = Math.ceil(secondsLeftRef.current);
				if (currentSecond < lastTickSecondRef.current) {
					lastTickSecondRef.current = currentSecond;
					onTickRef.current?.(currentSecond);
				}
				updateCanvas(secondsLeftRef.current);
				timerIdRef.current = requestAnimationFrame(tick);
			}
		},
		[updateCanvas],
	);

	const startTimer = useCallback(() => {
		stopTimer(); // Ensure no overlapping timers
		lastFrameTimeRef.current = null; // Reset delta time
		timerIdRef.current = requestAnimationFrame(tick);
	}, [tick, stopTimer]);

	// Initial setup and prop changes
	useEffect(() => {
		let shouldStart = false;

		// Check if seconds changed
		if (prevSecondsRef.current !== seconds) {
			secondsLeftRef.current = paused ? seconds : seconds - 0.01;
			completedRef.current = false;
			lastTickSecondRef.current = Math.ceil(secondsLeftRef.current);
			stopTimer();
			drawBackground();
			updateCanvas(secondsLeftRef.current);
			if (!paused) {
				shouldStart = true;
			} else if (prevPausedRef.current !== paused) {
				onPauseRef.current?.(secondsLeftRef.current);
			}
		}
		// Check if color props changed
		else if (
			prevColorRef.current !== color ||
			prevFontColorRef.current !== fontColor ||
			prevBackgroundColorRef.current !== backgroundColor
		) {
			drawBackground();
			updateCanvas(secondsLeftRef.current);
		}
		// Check if paused changed
		else if (prevPausedRef.current !== paused) {
			if (!paused && !completedRef.current) {
				shouldStart = true;
			} else if (paused) {
				stopTimer();
				updateCanvas(secondsLeftRef.current);
				onPauseRef.current?.(secondsLeftRef.current);
			}
		}

		if (shouldStart) {
			startTimer();
		}

		prevSecondsRef.current = seconds;
		prevPausedRef.current = paused;
		prevColorRef.current = color;
		prevFontColorRef.current = fontColor;
		prevBackgroundColorRef.current = backgroundColor;
	}, [
		seconds,
		paused,
		color,
		fontColor,
		backgroundColor,
		stopTimer,
		drawBackground,
		updateCanvas,
		startTimer,
	]);

	// ComponentDidMount logic
	useEffect(() => {
		drawBackground();
		updateCanvas(secondsLeftRef.current);
		if (!paused && !completedRef.current) {
			startTimer();
		}
		return () => {
			stopTimer();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [stopTimer, startTimer, paused, drawBackground, updateCanvas]); // Only run once on mount

	const canvasStyle = { position: "absolute", width: size, height: size };
	const canvasProps = {
		style: canvasStyle,
		height: size * scale,
		width: size * scale,
	};

	return (
		// biome-ignore lint/a11y/useSemanticElements: This is a container for canvas elements
		<div
			ref={containerRef}
			className="react-countdown-clock"
			style={{ width: size, height: size, outline: "none" }}
			onClick={onClick}
			onKeyDown={(e) => e.key === "Enter" && onClick?.()}
			role="button"
			tabIndex={0}
		>
			<canvas ref={backgroundCanvasRef} {...canvasProps} />
			<canvas ref={timerCanvasRef} {...canvasProps} />
		</div>
	);
};

ReactCountdownClock.propTypes = {
	seconds: PropTypes.number,
	duration: PropTypes.number,
	size: PropTypes.number,
	weight: PropTypes.number,
	color: PropTypes.string,
	fontColor: PropTypes.string,
	backgroundColor: PropTypes.string,
	fontSize: PropTypes.string,
	font: PropTypes.string,
	alpha: PropTypes.number,
	timeFormat: PropTypes.string,
	formatTime: PropTypes.func,
	onComplete: PropTypes.func,
	onClick: PropTypes.func,
	onTick: PropTypes.func,
	onPause: PropTypes.func,
	showMilliseconds: PropTypes.bool,
	paused: PropTypes.bool,
	pausedText: PropTypes.string,
	completedText: PropTypes.string,
};

export default ReactCountdownClock;
