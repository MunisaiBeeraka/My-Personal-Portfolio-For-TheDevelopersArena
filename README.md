# 🌐 Personal Portfolio Website

A fully responsive personal portfolio website designed to showcase professional skills, projects, and contact information. Built using HTML5, CSS3, and JavaScript with modern UI principles, smooth animations, and accessibility standards.

---

# 📌 Project Overview

This project demonstrates frontend development skills by implementing:

- Responsive design for mobile, tablet, and desktop
- Semantic HTML5 structure
- CSS Grid and Flexbox layouts
- Interactive UI elements with animations
- Contact form validation using JavaScript
- Accessibility best practices using ARIA roles

## 🎯 Project Objectives

- Present professional profile clearly and effectively  
- Demonstrate responsive web design principles  
- Implement structured frontend architecture  
- Apply smooth animations and transformations  
- Ensure accessibility and cross-browser compatibility  

---

# 🚀 Setup Instructions

## 🔧 Prerequisites

- Modern Web Browser (Chrome, Firefox, Edge)
- VS Code (recommended)
- Git (optional)

## 📥 Installation Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/MunisaiBeeraka/My-Personal-Portfolio-For-TheDevelopersArena.git

2. Navigate to the project directory:
cd week1-portfolio

3. Open index.html in your browser
OR
Use VS Code Live Server extension.


## 📂 Project Structure
week1-portfolio/
│── index.html
│
│── css/
│   ├── variables.css
│   ├── style.css
│   └── responsive.css
│
│── js/
│   └── navigation.js
│
│── images/
│
│── README.md
└── .gitignore

## 📖 Code Structure Explanation

index.html → Semantic website structure
variables.css → Global CSS variables for colors and fonts
style.css → Core styling, animations, layout
responsive.css → Media queries for mobile & tablet
navigation.js → Interactivity, smooth scroll, form validation
The project follows separation of concerns:
Structure → HTML
Styling → CSS
Behavior → JavaScript

## 🖥️ Features

Fully responsive layout
Glassmorphism and gradient UI design
Animated hero section
Hover effects and smooth transitions
Scroll-triggered animations
Accessible navigation with keyboard support
Contact form with validation
Smooth scrolling navigation
Mobile hamburger menu animation

## ⚙️ Technical Details
🏗 Architecture

The website follows a layered frontend architecture:
Presentation Layer → HTML5
Styling Layer → CSS3 (Grid, Flexbox, Animations)
Interaction Layer 

## 📐 Layout Implementation

CSS Grid → Skills and Projects sections
Flexbox → Navigation and hero alignment
Media Queries → Breakpoints at 768px and 480px

## 🔎 JavaScript Logic & Algorithms
## 1️⃣ Mobile Navigation Toggle
burger.classList.toggle('toggle');

## 2️⃣ Smooth Scroll Navigation
target.scrollIntoView({ behavior: 'smooth' });

## 3️⃣ Contact Form Validation

Validation Logic:
Name → Minimum 4 characters + must include a capital letter
Email → Valid email format using regular expression
Message → Minimum 10 characters
Regex Used:
/^[^\s@]+@[^\s@]+\.[^\s@]+$/

## 4️⃣ Scroll-Based Animation

Uses Intersection Observer API to detect when sections enter the viewport and apply animation classes.
Advantages:
Better performance
Efficient rendering
No heavy scroll event listeners

## ♿ Accessibility Implementation

Semantic HTML elements (header, nav, main, section, footer)
ARIA labels and roles
Keyboard accessibility for navigation toggle
aria-required for form fields
Proper image alt attributes

## 🧪 Testing Evidence
✅ Test Case 1 – Valid Form Submission

Input:
Name: Munisai
Email: test@gmail.com
Message: Valid message content

Expected Result:
Success messages appear

Alert displayed
Form resets

Status: Passed

❌ Test Case 2 – Invalid Email

Input:
Email: test@wrong

Expected Result:
Error message displayed

Status: Passed

📱 Test Case 3 – Mobile Navigation

Action:
Click hamburger menu

Expected Result:
Sidebar opens

Icon animation works

Status: Passed

🎬 Test Case 4 – Scroll Animation

Action:

Scroll to About/Skills section

Expected Result:
Animation triggers smoothly

Status: Passed

## 📊 Technologies Used

HTML5
CSS3
JavaScript (ES6)
Intersection Observer API
Git (Version Control)

## 🚀 Performance Optimization
Lightweight static structure
Minimal external dependencies
Optimized CSS transitions
Efficient DOM event handling
Clean modular file organization
## 👨‍💻 Author

**Munisai Beeraka**
Full Stack Developer
Bangalore, Karnataka, India