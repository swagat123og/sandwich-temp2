# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
🍔🍕 Burger & Pizza Restaurant – Landing Page

A modern, animated, and fully responsive landing page for a Burger & Pizza Restaurant, built using React, Tailwind CSS, GSAP, and Slider.js.
The project focuses on smooth animations, engaging UI, and a premium food-brand feel.

📸 Preview

A visually rich landing page featuring:

Hero section with animations

Burger & Pizza showcase slider

Smooth scroll-based GSAP animations

Mobile-first responsive design

🚀 Features

🍔 Burger & Pizza Focused UI

⚡ Fast & Lightweight React App

🎨 Modern Tailwind CSS Styling

🎞 Smooth GSAP Animations

🖼 Slider.js for Food Carousels

📱 Fully Responsive (Mobile / Tablet / Desktop)

✨ Premium Restaurant Landing Page Feel

🧩 Reusable React Components

🛠 Tech Stack
Technology	Usage
React.js	Component-based UI
Tailwind CSS	Styling & responsiveness
GSAP	Animations & transitions
Slider.js / Swiper.js	Food sliders & carousels
JavaScript (ES6+)	Logic & interactions
Vite / CRA	Project bundler
📂 Project Structure
restaurant-landing-page/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── MenuSlider.jsx
│   │   ├── About.jsx
│   │   ├── Testimonials.jsx
│   │   └── Footer.jsx
│   │
│   ├── animations/
│   │   └── gsapAnimations.js
│   │
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md

🎞 Animations (GSAP)

GSAP is used for:

Hero section text entrance

Scroll-based animations

Menu card reveal effects

Smooth transitions between sections

Example:

gsap.from(".hero-text", {
  y: 80,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

🖼 Slider Functionality

Slider.js / Swiper.js is used to display:

🍔 Burger menu items

🍕 Pizza menu items

⭐ Customer testimonials

Features:

Autoplay

Touch support

Responsive breakpoints

📦 Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/restaurant-landing-page.git

2️⃣ Navigate to Project
cd restaurant-landing-page

3️⃣ Install Dependencies
npm install

4️⃣ Run Development Server
npm run dev


Open in browser:

http://localhost:5173

🎨 Tailwind CSS Configuration

Tailwind is used for:

Utility-first styling

Responsive layouts

Custom colors for food branding

Dark & vibrant gradients

Custom theme example:

theme: {
  extend: {
    colors: {
      primary: "#ff4d00",
      secondary: "#1f2937",
    },
  },
}

📱 Responsive Design

✔ Desktop
✔ Tablet
✔ Mobile

Built using:

Flexbox & Grid

Tailwind breakpoints (sm, md, lg, xl)

Mobile-first approach

🌟 Use Cases

Restaurant website landing page

Food startup showcase

Portfolio project

UI/UX animation demo

React + GSAP practice project

🔮 Future Enhancements

🛒 Online ordering integration

📍 Google Maps location

📩 Contact form with backend

🔐 Admin dashboard

🍽 Full menu page

🤝 Contributing

Contributions are welcome!

Fork the repo

Create a new branch

Make changes

Submit a pull request

📜 License

This project is open-source and available under the MIT License.

👨‍💻 Author

Swagat
Frontend Developer | React | Tailwind | GSAP

If you want:

More premium README

Company-level documentation

Deployment section (Netlify/Vercel)

Screenshots section

Just tell me 👍
