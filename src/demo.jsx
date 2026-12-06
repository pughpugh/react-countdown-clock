import { useState } from "react";
import { createRoot } from "react-dom/client";
import ReactCountdownClock from "./index.jsx";

const Field = ({ label, htmlFor, onReset, children }) => (
	<div className="field">
		<div className="field-header">
			<label htmlFor={htmlFor}>{label}</label>
			{onReset && (
				<button type="button" className="field-reset" onClick={onReset}>
					Reset
				</button>
			)}
		</div>
		{children}
	</div>
);

const Demo = () => {
	const [seconds, setSeconds] = useState(90);
	const [duration, setDuration] = useState(0); // 0 = same as seconds
	const [size, setSize] = useState(350);
	const [weight, setWeight] = useState(50); // 0 = auto
	const [color, setColor] = useState("#3b82f6");
	const [fontColor, setFontColor] = useState("");
	const [backgroundColor, setBackgroundColor] = useState("");
	const [fontSize, setFontSize] = useState("auto");
	const [font, setFont] = useState("Inter, sans-serif");
	const [alpha, setAlpha] = useState(1);
	const [timeFormat, setTimeFormat] = useState("hms");
	const [showMilliseconds, setShowMilliseconds] = useState(true);
	const [paused, setPaused] = useState(false);
	const [pausedText, setPausedText] = useState("⏸");
	const [completedText, setCompletedText] = useState("");
	const [completed, setCompleted] = useState(false);
	const [resetKey, setResetKey] = useState(0);

	const restartTimer = () => {
		setCompleted(false);
		setPaused(false);
		setResetKey((k) => k + 1);
	};

	return (
		<div className="demo-container">
			<div className="controls">
				<h2>Configuration</h2>

				<Field label="Seconds" htmlFor="seconds">
					<input
						id="seconds"
						type="number"
						value={seconds}
						onChange={(e) => {
							setSeconds(Number(e.target.value));
							setCompleted(false);
						}}
					/>
				</Field>

				<Field label="Total Duration (Seconds) [0 = auto]" htmlFor="duration">
					<input
						id="duration"
						type="number"
						value={duration}
						onChange={(e) => setDuration(Number(e.target.value))}
					/>
				</Field>

				<Field label="Size (px)" htmlFor="size">
					<input
						id="size"
						type="number"
						value={size}
						onChange={(e) => setSize(Number(e.target.value))}
					/>
				</Field>

				<Field label="Weight (px) [0 = auto]" htmlFor="weight">
					<input
						id="weight"
						type="number"
						value={weight}
						onChange={(e) => setWeight(Number(e.target.value))}
					/>
				</Field>

				<Field label="Color" htmlFor="color">
					<input
						id="color"
						type="color"
						value={color}
						onChange={(e) => setColor(e.target.value)}
					/>
				</Field>

				<Field
					label="Font Color"
					htmlFor="fontColor"
					onReset={fontColor ? () => setFontColor("") : undefined}
				>
					<input
						id="fontColor"
						type="color"
						value={fontColor || color}
						onChange={(e) => setFontColor(e.target.value)}
					/>
				</Field>

				<Field
					label="Background Color"
					htmlFor="backgroundColor"
					onReset={backgroundColor ? () => setBackgroundColor("") : undefined}
				>
					<input
						id="backgroundColor"
						type="color"
						value={backgroundColor || color}
						onChange={(e) => setBackgroundColor(e.target.value)}
					/>
				</Field>

				<Field label={`Alpha (${alpha})`} htmlFor="alpha">
					<input
						id="alpha"
						type="range"
						min={0.1}
						max={1}
						step={0.1}
						value={alpha}
						onChange={(e) => setAlpha(Number(e.target.value))}
					/>
				</Field>

				<Field label="Font Family" htmlFor="font">
					<select
						id="font"
						value={font}
						onChange={(e) => setFont(e.target.value)}
					>
						<option value="Inter, sans-serif">Inter</option>
						<option value="Courier New, monospace">Courier New</option>
						<option value="system-ui, sans-serif">System UI</option>
						<option value="Impact, sans-serif">Impact</option>
					</select>
				</Field>

				<Field label="Font Size" htmlFor="fontSize">
					<input
						id="fontSize"
						type="text"
						value={fontSize}
						placeholder="e.g., auto, 30px"
						onChange={(e) => setFontSize(e.target.value)}
					/>
				</Field>

				<Field label="Time Format" htmlFor="timeFormat">
					<select
						id="timeFormat"
						value={timeFormat}
						onChange={(e) => setTimeFormat(e.target.value)}
					>
						<option value="hms">Dynamic (hms)</option>
						<option value="mm:ss">Fixed (mm:ss)</option>
						<option value="hh:mm:ss">Fixed (hh:mm:ss)</option>
						<option value="seconds">Seconds</option>
					</select>
				</Field>

				<Field label="Paused Text" htmlFor="pausedText">
					<input
						id="pausedText"
						type="text"
						value={pausedText}
						onChange={(e) => setPausedText(e.target.value)}
					/>
				</Field>

				<Field label="Completed Text" htmlFor="completedText">
					<input
						id="completedText"
						type="text"
						value={completedText}
						placeholder="e.g., Done, 00:00"
						onChange={(e) => setCompletedText(e.target.value)}
					/>
				</Field>

				<label className="field field-row">
					<input
						type="checkbox"
						checked={showMilliseconds}
						onChange={(e) => setShowMilliseconds(e.target.checked)}
					/>
					<span>Show Milliseconds</span>
				</label>

				<label className="field field-row">
					<input
						type="checkbox"
						checked={paused}
						onChange={(e) => setPaused(e.target.checked)}
					/>
					<span>Paused</span>
				</label>

				<div style={{ marginTop: "30px" }}>
					<button type="button" className="reset" onClick={restartTimer}>
						Reset Timer
					</button>
				</div>
			</div>

			<div className="preview">
				<ReactCountdownClock
					key={resetKey}
					seconds={seconds}
					duration={duration > 0 ? duration : undefined}
					size={size}
					weight={weight > 0 ? weight : undefined}
					color={color}
					fontColor={fontColor || undefined}
					backgroundColor={backgroundColor || undefined}
					fontSize={fontSize}
					font={font}
					alpha={alpha}
					timeFormat={timeFormat}
					showMilliseconds={showMilliseconds}
					paused={paused}
					pausedText={pausedText}
					completedText={completedText || undefined}
					onComplete={() => {
						console.log("Timer completed!");
						setCompleted(true);
					}}
					onTick={(remaining) => console.log(`Tick: ${remaining}s remaining`)}
					onPause={(remaining) =>
						console.log(`Paused with ${remaining.toFixed(2)}s remaining`)
					}
					onClick={() => {
						if (completed) {
							restartTimer();
						} else {
							setPaused((p) => !p);
						}
					}}
				/>
				<div className="preview-actions">
					{!completed && (
						<button
							type="button"
							className="preview-btn"
							onClick={() => setPaused((p) => !p)}
						>
							{paused ? "Resume" : "Pause"}
						</button>
					)}
					<button
						type="button"
						className={`preview-btn${completed ? " preview-btn-primary" : ""}`}
						onClick={restartTimer}
					>
						{completed ? "Restart Timer" : "Reset"}
					</button>
				</div>
			</div>
		</div>
	);
};

createRoot(document.getElementById("root")).render(<Demo />);
