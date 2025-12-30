# Terminal Screenshot  
Save the **visible area of your VSCode terminal** as a **PNG image** — exactly as you see it on the screen.

This extension adds a new item to the **terminal action menu** (the blue round button on the left side of the terminal), letting you instantly export the current terminal appearance as an image.

<p align="center">
  <img src="media/screenshot.png" width="600">
</p>

---

## ✨ Features

- Captures **only the visible area** of the terminal (not the entire scrollback)
- Keeps:
  - Font  
  - Colors  
  - Theme background  
  - Line spacing / layout  
  - ANSI colors  
- Integrated directly into:
  - Terminal Action Button (● blue circle)
  - Terminal right-click context menu
  - Command Palette (`Save Terminal as PNG`)
- Fully cross-platform (macOS / Windows / Linux)

---

## 📦 Installation

### ▶ Install from VSIX  
(For local builds / development)

```bash
vsce package
code --install-extension terminal-screenshot-0.0.1.vsix
