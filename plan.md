# Simple Productivity Webapp - Timer

This document outlines the plan for creating a simple web app to manage timers.

## 1. Core Functionality

- **Timer Input:** Users will input timers in a markdown-formatted text box.
- **Timer Types:**
    - **Local Time:** Timers can be set to trigger at a specific local time (e.g., `[14:30] My Timer`).
    - **Time Elapsed:** Timers can be set to trigger after a certain amount of time has elapsed (e.g., `[+5m] My Other Timer`).
- **Alerts:** The web app will provide an alert when a timer triggers.
- **UI:** The UI will be styled to look like the Anthropic website.

## 2. File Structure

```
simple-productivity-webapp/
├── index.html
├── style.css
└── script.js
```

## 3. Development Steps

1.  **HTML Structure:** Create the `index.html` file with a text area for input and a container for displaying the timers.
2.  **CSS Styling:** Create the `style.css` file to style the UI, mimicking the Anthropic website's design.
3.  **JavaScript Logic:** Create the `script.js` file to handle:
    - Parsing the markdown input to extract timers.
    - Managing the timers (starting, stopping, and alerting).
    - Updating the UI to reflect the timer status.
