# Smart FoodGuard AI — Screening Prototype

A responsive front-end prototype for a proposed food-quality screening workflow. Users can enter three sample readings and receive a preliminary result based on illustrative, configurable rules.

## Important project scope

This repository contains a **software demonstration only**:
- It does not connect to physical sensors or an ESP32.
- It does not contain a trained AI/ML model.
- The thresholds in `script.js` are illustrative demo values, not validated food-safety standards.
- The output must not be used to decide whether food is safe to consume.
- Laboratory testing remains necessary for reliable food-safety assessment.

## Features

- Responsive interface for desktop and mobile
- Food sample selection
- Three numeric reading inputs
- Sample-value shortcut for demonstration
- Rule-based screening output
- Input escaping for optional notes
- Clear limitation notice

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it with VS Code and use a local preview extension.
4. Select a sample type, enter three readings, and click **Analyze sample**.

No package installation or build step is required.

## Project structure

```text
Smart-FoodGuard-AI/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technologies

- HTML
- CSS
- JavaScript

## Future improvements

- Connect calibrated food-specific sensors through an ESP32.
- Store measurements with sample IDs and timestamps.
- Replace illustrative rules with validated, food-specific criteria.
- Collect a properly labelled dataset and evaluate an ML model.
- Add user authentication and a backend API.

## Author

Add your name and GitHub profile link here before publishing.
