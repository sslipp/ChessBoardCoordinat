# Chess Coordinates Overlay

A lightweight **Chrome extension (Manifest V3)** that writes the coordinate (`a1`…`h8`) on **every square** of the Chess.com board. It's handy for learning board vision and calculating variations without looking at the edge labels.

## Features

- Labels all 64 squares with their algebraic coordinates
- Detects a **flipped board** (playing as Black) and inverts the labels
- Re-renders on board changes without duplicating labels
- Minimal permissions: `activeTab`, runs only on `chess.com`

## Installation

1. Clone or download this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the project folder.
4. Open any game on chess.com. The coordinates appear automatically.

## Project structure

| File | Purpose |
|---|---|
| `manifest.json` | Extension config (MV3, content script for chess.com) |
| `content.js` | Calculates square size, orientation and places labels |
| `style.css` | Label styling |

## Tech

JavaScript · Chrome Extensions API (MV3) · CSS
