# React Countdown Clock

A HTML 5 canvas countdown clock as a React component.

![Screenshot](http://pughpugh.github.io/react-countdown-clock/animated.gif)

## Demo

[pughpugh.github.io/react-countdown-clock](http://pughpugh.github.io/react-countdown-clock)

## Installation

```
npm install react-countdown-clock
```

## Usage

```javascript
<ReactCountdownClock seconds={60}
                     color="#000"
                     alpha={0.9}
                     size={300}
                     onComplete={myCallback} />
```

## Props

| prop             | type           | default | description                                               |
|------------------|----------------|---------|-----------------------------------------------------------|
| alpha            | float          | 1.0     | Alpha transparency of counter                             |
| backgroundColor  | string         | `color` | Colour of background ring (at 1/3 alpha if unset)         |
| color            | string         | #000    | Colour of counter                                         |
| font             | string         | Arial   | Font of counter                                           |
| fontColor        | string         | `color` | Colour of counter text                                    |
| fontSize         | integer/string | auto    | px size of font. `auto` for dynamic sizing.               |
| onComplete       | func           |         | Callback when time completes                              |
| paused           | boolean        | false   | Pause countdown of the timer                              |
| pausedText       | string         |         | Text to display when paused, defaults to the current time |
| seconds          | integer        | 60      | Seconds to countdown                                      |
| showMilliseconds | boolean        | true    | Show milliseconds for last 10 seconds                     |
| size             | integer        | 300     | Width & height of canvas element                          |
| timeFormat       | string         | seconds | Counter style; `seconds` or `hms`                         |
| weight           | integer        |         | Weight of circle, in pixels                               |

## Restarting the timer

To reset the timer back to the same `seconds` value, change React's `key` prop to remount the component:

```jsx
const [key, setKey] = useState(0);

<ReactCountdownClock key={key} seconds={60} />
<button onClick={() => setKey(key + 1)}>Restart</button>
```

## Bugs & Contributions

Bugs, features and pull requests always welcome.

[github.com/pughpugh/react-countdown-clock/issues](https://github.com/pughpugh/react-countdown-clock/issues)

Also, it's always just nice to hear how people are using it. Feel free to get in touch.

* Email: [hugh@hcgallagher.co.uk](mailto:hugh@hcgallagher.co.uk)
* Web: [www.hughgallagher.co.uk](http://www.hughgallagher.co.uk/)
