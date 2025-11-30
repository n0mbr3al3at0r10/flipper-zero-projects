// LED Control Script for Flipper Zero
// Cycles: Green (5s) -> Red (5s) -> Off

// Turn LED green
notification.success();  // Optional: vibrate to indicate start
led.set(0, 255, 0);      // RGB: Green
delay(5000);             // Wait 5 seconds

// Turn LED red  
led.set(255, 0, 0);      // RGB: Red
delay(5000);             // Wait 5 seconds

// Turn LED off
led.set(0, 0, 0);        // RGB: Off

