# 🎓 University Nexus Portal

A premium, modern glassmorphic web application built for academic institutions. It features fully separated dynamic dashboards for **Students** and **Administrators** built natively with Vanilla HTML, CSS, and Javascript. 

No frameworks. No build steps. Pure aesthetics and performance! 🚀

## ✨ Features

### 💻 Student Hub
* **Dynamic Routing:** Beautifully animated tabs for swapping between Dashboard, Productivity, Courses, Academic Records, and Exam Timetables.
* **Productivity Module:** Fully featured, interactive "To-Do" list allowing task and study-topic creation. Checks and unchecks interact natively and save via localStorage.
* **Syllabus Overlays:** Enrolled courses attach to interactive modal views that smoothly load deep-dive syllabus components.
* **Academic Records:** Interactive dropdowns traverse 4 historical semesters computing GPAs, individual course grades, and credits on the fly.
* **Exam Timetables:** Beautiful grid arrays for tracking schedules.

### 💼 Administrator Portal
* **Live System Metrics:** Readout widgets displaying active users, system load, and server-side activity logs. 
* **User Management System:** Deep data tables loaded with system users hooked into a live textual search filtering system.
* **Live Account Creation:** Capable "+ Add New Web User" modal logic directly pushing users to the database tables without reload.

### 🎨 Universal UI/UX
* **Ultra-Premium Glassmorphism:** High-blur glass cards over a living, animated CSS Aurora gradient mesh layout.
* **Secure Faux-Authentication Routing:** Validates active tokens across HTML files to maintain portal security boundaries.

## 🛠️ Technology Stack
* **Markup:** Semantic HTML5
* **Styling:** CSS3 (Custom Variables, Keyframe Animations, Complex Modals, Mesh Backgrounds)
* **Interactivity:** Vanilla JavaScript (ES6+)
* **Database:** Browser `localStorage` APIs

---

## 🚀 How To Run Locally

Since this relies purely on Vanilla Web Technologies, no extensive installations are required! 

### Option 1: Python HTTP Server (Recommended)
You should run this on a localized server to guarantee that CORS policies don't interrupt your `localStorage` tokens. 
1. Open your terminal inside this project's base directory.
2. Run the simple Python server module:
   ```bash
   python -m http.server 8080
   ```
3. Open your browser and navigate to: `http://localhost:8080`

### Option 2: Visual Studio Code
1. Install the **Live Server** extension inside VS Code.
2. Open `index.html` inside your editor. 
3. Click the `Go Live` button in the bottom right corner!

---

## 🔐 Mock Authentication Login
From the `index.html` login screen, you can provide **any mock username** and **any password**. 
The router dictates your portal experience solely based on the specific **Select Role** dropdown (`Student` vs `Administrator`).
