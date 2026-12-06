[![npm version](https://img.shields.io/npm/v/react-countdown-clock.svg)](https://www.npmjs.com/package/react-countdown-clock)
[![npm downloads](https://img.shields.io/npm/dm/react-countdown-clock.svg)](https://www.npmjs.com/package/react-countdown-clock)
[![Tests](https://github.com/pughpugh/react-countdown-clock/actions/workflows/test.yml/badge.svg)](https://github.com/pughpugh/react-countdown-clock/actions/workflows/test.yml)
[![Lint and Format](https://github.com/pughpugh/react-countdown-clock/actions/workflows/lint.yml/badge.svg)](https://github.com/pughpugh/react-countdown-clock/actions/workflows/lint.yml)
[![License: ISC](https://img.shields.io/npm/l/react-countdown-clock.svg)](./LICENSE.md)

# React Countdown Clock

A lightweight, customizable HTML5 canvas countdown clock component for React.

<p>
  <a href="https://pughpugh.github.io/react-countdown-clock/">
    <img src="https://raw.githubusercontent.com/pughpugh/react-countdown-clock/master/animated.gif" alt="React Countdown Clock preview" />
  </a>
</p>

<p>
  <a href="https://pughpugh.github.io/react-countdown-clock/">
    <img src="https://img.shields.io/badge/Try_the_Live_Demo-3b82f6?style=for-the-badge" alt="Try the Live Demo" />
  </a>
</p>

## Features

- **Smooth 60fps rendering** — Driven by `requestAnimationFrame` on HTML5 `<canvas>`
- **Retina / High-DPI ready** — Automatically scales to `window.devicePixelRatio`
- **Flexible time formatting** — Supports `hh:mm:ss` and raw `seconds` modes, with optional tenths-of-a-second precision in the final 10 seconds
- **Customizable styling** — Configure size, ring weight, arc/text/track colors, opacity, font family, and font size
- **Interactive** — Built-in pause/resume state with custom paused text, click and keyboard (`Enter`) handlers, and completion callbacks
- **Modern packaging** — Ships ESM, CommonJS, and TypeScript declarations, SSR-safe, and supports React 18 & 19

## Installation

```bash
npm install react-countdown-clock
```

Or with Yarn / pnpm:

```bash
yarn add react-countdown-clock
# or
pnpm add react-countdown-clock
```

> **Peer dependencies:** Requires `react` `^18.2.0 || ^19.0.0`.

## Quick Start

```jsx
import ReactCountdownClock from "react-countdown-clock";

export function Timer() {
  return (
    <ReactCountdownClock
      seconds={60}
      color="#3b82f6"
      alpha={0.9}
      size={300}
      onComplete={() => console.log("Time's up!")}
    />
  );
}
```

## Examples

### Pausing, resuming, and tracking progress

Use `paused` to control playback, `onPause` to capture remaining seconds when paused, and `onTick` to react to each whole-second transition (e.g. sound cues):

```jsx
import { useState } from "react";
import ReactCountdownClock from "react-countdown-clock";

export function PausableTimer() {
  const [paused, setPaused] = useState(false);

  return (
    <ReactCountdownClock
      seconds={90}
      color="#10b981"
      paused={paused}
      pausedText="Paused"
      onClick={() => setPaused((prev) => !prev)}
      onPause={(remaining) => console.log(`Paused with ${remaining.toFixed(1)}s left`)}
      onTick={(remaining) => {
        if (remaining <= 5 && remaining > 0) {
          console.log(`Beep: ${remaining}`);
        }
      }}
    />
  );
}
```

### Restarting the timer

Changing `seconds` automatically resets the countdown. To restart back to the *same* `seconds` value, update React's `key` prop to remount the component:

```jsx
import { useState } from "react";
import ReactCountdownClock from "react-countdown-clock";

export function ResettableTimer() {
  const [key, setKey] = useState(0);

  return (
    <div>
      <ReactCountdownClock key={key} seconds={60} />
      <button type="button" onClick={() => setKey((k) => k + 1)}>
        Restart
      </button>
    </div>
  );
}
```

### Starting mid-way through a countdown

Use `duration` to define the full ring length separately from the starting `seconds` (for example, restoring an in-progress timer):

```jsx
{/* Starts at 30s with the ring half-full */}
<ReactCountdownClock seconds={30} duration={60} color="#3b82f6" />
```

### Custom time formatting

Use `"mm:ss"` or `"hh:mm:ss"` for zero-padded, fixed-width formatting throughout the countdown, or pass a custom `formatTime` function:

```jsx
{/* Always renders 03:00 -> 00:59 -> 00:01 */}
<ReactCountdownClock
  seconds={180}
  timeFormat="mm:ss"
  showMilliseconds={false}
/>

{/* Custom formatter */}
<ReactCountdownClock
  seconds={45}
  formatTime={(secs) => `${Math.ceil(secs)}s`}
/>
```

### Custom colors and ring styling

```jsx
<ReactCountdownClock
  seconds={300}
  size={240}
  weight={24}
  color="#6366f1"
  backgroundColor="#e0e7ff"
  fontColor="#1e1b4b"
  font="Inter, sans-serif"
  timeFormat="hms"
/>
```

## API Reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alpha` | `number` | `1` | Opacity of the canvas (`0` to `1`). |
| `backgroundColor` | `string` | `color` | Color of the background ring track. Defaults to `color` at `alpha / 3` opacity; renders at full `alpha` when set explicitly. |
| `color` | `string` | `"#000"` | Primary color of the countdown arc (also used as the fallback for `fontColor` and `backgroundColor`). |
| `completedText` | `string` | — | Optional text displayed when the countdown reaches `0` (e.g. `"0"`, `"Done"`, `"00:00"`). Leaves the center blank when omitted. |
| `duration` | `number` | `seconds` | Total duration in seconds represented by a full ring. Useful for starting mid-way through a countdown (e.g. `seconds={30} duration={60}`). |
| `font` | `string` | `"Arial"` | CSS font family used for the countdown text. |
| `fontColor` | `string` | `color` | Color of the countdown text. |
| `fontSize` | `string` | `"auto"` | CSS font size (e.g. `"32px"`). When `"auto"`, scales dynamically with `size` and text length. |
| `formatTime` | `(secondsRemaining: number) => string` | — | Custom formatter for the displayed text. Takes precedence over `timeFormat` when provided. |
| `onClick` | `() => void` | — | Callback fired when the clock is clicked or activated via the `Enter` key. |
| `onComplete` | `() => void` | — | Callback fired when the countdown reaches `0`. |
| `onPause` | `(secondsRemaining: number) => void` | — | Callback fired with the exact remaining seconds when `paused` transitions from `false` to `true`. |
| `onTick` | `(secondsRemaining: number) => void` | — | Callback fired once per whole-second transition (e.g. `5`, `4`, `3`, `2`, `1`, `0`). |
| `paused` | `boolean` | `false` | Pauses the countdown when `true`. |
| `pausedText` | `string` | — | Text displayed while paused. Defaults to the current remaining time. |
| `seconds` | `number` | `60` | Countdown duration in seconds. Updating this value resets the timer. |
| `showMilliseconds` | `boolean` | `true` | Shows tenths of a second (`0.1s`) during the final 10 seconds. |
| `size` | `number` | `300` | Width and height of the canvas element in pixels. |
| `timeFormat` | `"hms" \| "mm:ss" \| "hh:mm:ss" \| "seconds"` | `"hms"` | Display format: `"hms"` (drops zero hours/minutes), `"mm:ss"` or `"hh:mm:ss"` (always zero-padded), or `"seconds"` (total remaining seconds). |
| `weight` | `number` | *auto* | Thickness of the countdown ring in pixels. Defaults to `radius - radius / 1.8` (~22% of `size`). |

## Development

```bash
# Install dependencies
npm install

# Run the test suite (Vitest)
npm test

# Lint and check formatting (Biome)
npm run lint

# Build CJS, ESM, and demo bundles
npm run build

# Preview the interactive demo locally
npx serve
```

See [CHANGELOG.md](./CHANGELOG.md) for release history.

## Contributing

Bug reports, feature requests, and pull requests are welcome on [GitHub Issues](https://github.com/pughpugh/react-countdown-clock/issues).

If you're using `react-countdown-clock` in a project, feel free to say hello:

- Email: [hugh@hcgallagher.co.uk](mailto:hugh@hcgallagher.co.uk)
- Web: [hughgallagher.co.uk](https://www.hughgallagher.co.uk/)

## License

[ISC](./LICENSE.md) © Hugh Gallagher
