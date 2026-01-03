🕒 Office Logger Web Application
📌 Project Overview

The Office Logger Web Application is a front-end–based employee time tracking system developed using HTML, CSS, and JavaScript.
It simulates a realistic office attendance and activity logger where employees can log in, track working time, monitor inactivity, and store session logs using browser LocalStorage.

This project is designed to demonstrate real-world system behavior without using a backend.

🎯 Key Objectives
Track employee working hours accurately
Detect inactivity automatically
Store daily logs securely in LocalStorage
Simulate real corporate login behavior
Provide a clean, professional UI

🛠️ Technologies Used
HTML5 – Structure
CSS3 – Styling (Corporate UI)
JavaScript (ES6) – Logic & functionality
LocalStorage – Data persistence

🔐 Authentication Logic (Realistic Flow)
🆕 New Employee
Employee enters their name
System checks LocalStorage
If employee does not exist:
User is prompted to create a password
Password is stored (encoded) in LocalStorage
Login session starts

🔁 Existing Employee
Employee enters name
Password field appears
Password is validated from LocalStorage
Login allowed only if password matches
⏱️ Time Tracking Features
✅ Working Time
Starts immediately after login
Stops on logout
Updated every second

💤 Inactivity Detection
If no mouse/keyboard activity for 15 minutes
Status changes to Inactive
Inactive time is tracked separately
Inactive time is not counted as working time

🟢 Status Indicator
Active – User is interacting
Inactive – No activity detected

📊 Session Data Stored
Each login session stores the following:
Date
Login Time
Total Working Time
Total Inactive Time

🖥️ User Interface Highlights
Corporate-style card layout
Status indicator (Active / Inactive)
Live system clock
Session summary panel
Clean typography and spacing
Responsive and minimal design
