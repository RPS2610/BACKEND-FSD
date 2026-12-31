# Experiment 1: Event Handling and Event Loop in Node.js

## Objective
To understand event handling and the Node.js event loop using the built-in `events` module.

## 1. Custom EventEmitter
Created a custom EventEmitter that triggers two events:
- `greet` – Displays a welcome message.
- `exit` – Displays a goodbye message.

**File:** `eventEmitter.js`

## 2. DOM-like Event Handling
Simulated DOM-like events in Node.js using EventEmitter:
- `click` – Simulates a button click.
- `mouseover` – Simulates mouse movement over a button.

**File:** `domEvents.js`

## 3. Node.js Event Loop
Visualized the Node.js event loop using:
- `setTimeout()`
- `setImmediate()`
- `process.nextTick()`

**File:** `eventLoop.js`

## How to Run

Execute the following commands in the terminal:

```bash
node eventEmitter.js
node domEvents.js
node eventLoop.js
```

## Result
Successfully implemented custom event handling, DOM-like event simulation, and visualized the Node.js event loop using JavaScript.