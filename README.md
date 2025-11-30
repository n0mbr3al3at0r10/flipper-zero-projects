# Flipper Zero Projects

A collection of scripts and applications for Flipper Zero.

## Project Structure

```
flipper-zero-projects/
├── README.md              # This file
└── scripts/               # JavaScript scripts for Flipper Zero
    └── led_control.js     # LED color cycling demo
```

## Scripts

### led_control.js

A simple script that demonstrates LED control on Flipper Zero:
- Turns LED **green** for 5 seconds
- Turns LED **red** for 5 seconds
- Turns LED **off**

## How to Deploy and Run

1. **Connect Flipper Zero** to your computer via USB
2. **Open qFlipper** (download from https://flipperzero.one/update if needed)
3. **Copy the script**: Navigate to `SD Card/apps/Scripts/` and drag the `.js` file there
4. **Run on Flipper**: Go to `Apps` → `Scripts` → select the script you want to run

## Requirements

- Flipper Zero with latest firmware (JavaScript support is built-in)
- qFlipper app for file transfer (or any file manager that can access the SD card)

## Adding New Projects

To add new scripts:
1. Create a new `.js` file in the `scripts/` folder
2. Copy it to your Flipper Zero's `SD Card/apps/Scripts/` directory
3. Run it from `Apps` → `Scripts`

## Flipper Zero JavaScript API Reference

Common functions available in Flipper Zero JavaScript:

| Function | Description |
|----------|-------------|
| `led.set(r, g, b)` | Set LED color using RGB values (0-255) |
| `delay(ms)` | Pause execution for specified milliseconds |
| `notification.success()` | Trigger success notification (vibration + sound) |
| `notification.error()` | Trigger error notification |
| `print(text)` | Print text to console |

For full API documentation, visit: https://developer.flipper.net/flipperzero/doxygen/js.html

