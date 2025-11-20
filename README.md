# Framesink — GStreamer Pipeline Designer (v0.0.1)

Framesink is a desktop app built with **Tauri v2**, **Rust**, and **React + Vite**. This first release is intentionally tiny: it sends a sample pipeline graph from the UI to the Rust backend and returns a generated `gst-launch-1.0` string. Future versions will grow into a drag-and-drop visual editor for GStreamer pipelines.

## Prerequisites
- [Rust](https://www.rust-lang.org/tools/install) (latest stable)
- [Node.js](https://nodejs.org/) (18+ recommended) and `npm`
- macOS, Windows, or Linux with the usual Tauri prerequisites (see the [Tauri docs](https://tauri.app/v1/guides/getting-started/prerequisites)).

## Install dependencies
```bash
npm install
```

## Run in development
Tauri handles starting the Vite dev server for you:
```bash
npm run dev:tauri
```
This opens a desktop window and wires the frontend to the Rust command.

## Build the desktop binary
```bash
npm run build:tauri
```
The built application will appear under `src-tauri/target/release/` (platform-specific subfolder).

## What works today
- A Rust backend that accepts a `PipelineGraph` and generates a naive `gst-launch-1.0` command by assuming a linear chain.
- A React UI with a placeholder canvas, a button to send a sample graph, and display of the generated command.

## Roadmap
This is **v0.0.1**—a foundation for a visual editor. Next steps include adding a real canvas, drag-and-drop nodes, validation, and smarter pipeline generation.
