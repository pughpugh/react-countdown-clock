# Changelog

## 3.2.1 - Dec 6, 2026
  * Add TypeScript declaration file (`build/index.d.ts`) and `exports` map #80

## 3.2.0 - Dec 6, 2026
  * Add `duration` prop for partial / mid-countdown starts #40 #50
  * Add `onTick` and `onPause` callbacks and stabilize callback refs #28 #33
  * Add `"mm:ss"` and `"hh:mm:ss"` fixed-width `timeFormat` options and custom `formatTime` prop #19
  * Add `completedText` prop for optional text when the timer finishes
  * Render numeric digits in fixed-width slots to eliminate horizontal text jitter
  * Update README and capture new animated preview GIF

## 3.1.0 - Dec 5, 2026
  * Add fontColor and backgroundColor props #25
  * Document restarting the timer with the key prop #42
  * Move demo page to JSX and add colour pickers

## 3.0.1 - Dec 5, 2026
  * Update npm dependencies
  * Move serve to devDependencies
  * Clean up published package files and remove legacy config

## 3.0.0 - Sep 3, 2026
  * Rewrite component in modern JavaScript with Hooks
  * Build with esbuild and support ESM and CJS modules
  * Upgrade to React 18
  * Add Vitest test suite and GitHub Actions for CI
  * Add Biome for linting and formatting
  * Replace setTimeout with requestAnimationFrame for smooth 60fps rendering
  * Fix canvas rendering bugs and a11y focus outline
  * Complete UI overhaul of the demo page

## 2.12.0 - Sep 2, 2026
  * Update npm dependencies

## 2.11.0 - Apr 30, 2024
  * Update npm dependencies

## 2.10.0 - Oct 26, 2022
  * Update npm dependencies

## 2.9.0 - Aug 24, 2021
  * Update npm dependencies

## 2.8.1 - Dec 29, 2020
  * Fix window error on server side #60

## 2.8.0 - Dec 13, 2020
  * Update npm dependencies

## 2.7.0 - Sep 17, 2019
  * Update npm dependencies

## 2.6.0 - May 6, 2019
  * Update npm dependencies

## 2.5.0 - Oct 20, 2018
  * Update npm dependencies

## 2.4.0 - Mar 7, 2018
  * Fix code not transpilling to ES5

## 2.3.0 - Mar 6, 2018
  * Fix 60 seconds showing at minute transition #38 - Thanks @7022Andre
  * Fix Uncaught TypeError: Cannot read property 'width' of undefined at Object._clearTimer #34
  * Only show full start time when starting paused

## 2.2.0 - Mar 6, 2018
  * Build with Webpack 4
  * Update npm dependencies
  * Fix issue with background being re-rendered over itself. Thanks @mbstrauss

## 2.1.0 - Mar 6, 2018
	* Reset timer if seconds change. Thanks @mmajis
	* Makes div the same size as the countdown clock. Thanks @Miniland1333
	* Fix old props being assigned rather than new. Thanks @zaidchauhan
	* Scale canvas for high DPI devices. Thanks @gravitypersists 

## 2.0.0 - Jul 19, 2017
 * Fix deprecation warnings in React 15.6.0. Thanks @AaronKalair
 * Fix Fixes missing minute components when hour is > 0. Thanks @KTachyon

## 1.1.0 - Dec 30, 2016
  * Move to semantic versioning
  * Reduce the ammount of canvas drawing
  * Allow colour to be updated without resetting the timer
  * Allow timer to be paused

## 1.0.9 - Aug 31, 2016
  * Fix invalid react proptype for showMilliseconds. Thanks @sabazusi.

## 1.0.8 - Aug 8, 2016

  * Updated React version in peerDependencies
  * Added new props for fontSize, font, timeFormat and showMilliseconds
  * Added ability to render minutes and hours
  * Fixed long countdowns having a tick period longer than 1 second

## 1.0.7 - Aug 7, 2016

  * Weight of circle can now be configured. Thanks @rutan.

## 1.0.6 - Feb 18, 2016

  * Added licence

## 1.0.5 - Dec 22, 2015

  * Removed React into peerDependencies
  * Removed Shrinkwrap

## 1.0.5 - Dec 21, 2015

  * Removed ReactDOM dependency

## 1.0.4 - Dec 20, 2015

  * Upgraded React (0.14.3) and dev dependencies
  * Clear timeouts on componentWillUnmount

## 1.0.3 - May 25, 2015

  * General fixes from @dvilchez
  * Added npm shrinkwrap
  * Fixed issue where seconds would never reach zero.

## 1.0.2 - Jan 18, 2015

  * Updated README with more details

## 1.0.1 - Jan 17, 2015

  * Added README

## 1.0.0 - Jan 17, 2015

  * Counter with demo
