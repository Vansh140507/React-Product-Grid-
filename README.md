# React Product Grid 🛍️

My first React project — a responsive, e-commerce-style product card grid (inspired by the Myntra layout), built while learning React fundamentals: components, props, JSX, and rendering lists with `.map()`.

![React](https://img.shields.io/badge/React-18-blue)
![Parcel](https://img.shields.io/badge/Bundler-Parcel-orange)
![Status](https://img.shields.io/badge/Status-Learning%20Project-yellow)

## 📸 What it does

- Renders a header bar with a logo, nav buttons (Men/Women/Kids/Beauty/Studio), a search input, and action buttons (Profile/Wishlist/Bag)
- Renders a responsive grid of product cards (image, product name, discount, price) generated dynamically from an array of objects using `.map()`
- A reusable `Card` component that takes `link`, `product`, `discount`, and `price` as props
- A banner image at the bottom of the grid

## 🧠 What I practiced here

- Creating functional components (`Card`, `App`)
- Passing and using **props**
- Rendering **lists** with `.map()` and the importance of the `key` prop
- Basic **inline styling** in JSX (`style={{ ... }}`)
- Using `React.createRoot` / `ReactDOM.render` (React 18 API)
- Setting up a React project with **Parcel** as the bundler (no Create React App / Vite)

## 🛠️ Tech Stack

- React 18
- Parcel (zero-config bundler)
- Plain CSS

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/<your-username>/react-product-grid.git
cd react-product-grid

# Install dependencies
npm install

# Run the dev server
npm start
```

Then open the URL Parcel gives you (usually `http://localhost:1234`).

## 📁 Project Structure

```
react-product-grid/
├── i.html        # Entry HTML file
├── i.css         # Styling for cards and header
├── i.js          # React components (Card, App) + render logic
├── package.json
└── README.md
```

> Note: files are named `i.html` / `i.css` / `i.js` from early practice sessions — functionally these are the standard `index.html`, `style.css`, `app.jsx` equivalents.

## 🐛 Known Issues (being honest, since this is a learning repo!)

- **Price display quirk**: the `Card` component reads a module-level variable (`e = "rs"`) instead of receiving the currency as a prop. It works due to JS closures, but it's not best practice — a future refactor would pass it in as `price={"₹" + value.price}`.
- **CSS border bug**: `.cardx` declares `border` twice in `i.css` (once with just a width, once with just a style) — the second rule overwrites the first, so the intended border width doesn't apply. Fix: merge into one line, e.g. `border: 10px solid goldenrod;`.
- **Unused `.body` class**: `i.css` defines a `.body` class for margin/padding reset, but it's never applied to the `<body>` tag in `i.html`, so it currently has no effect.
- **Hotlinked images**: product images are pulled from Google's cached image URLs (`encrypted-tbn0.gstatic.com`) and other external sites — these can break or expire over time since they aren't permanent asset links.
- Commented-out code at the top of `i.js` is leftover from earlier JSX/props practice (`Greet` component) — kept intentionally to show progression, not a mistake.

## 🌱 Why I'm keeping the rough edges

This is the **start of my React journey**, not a polished product. I'm leaving the known issues above visible (instead of quietly fixing them) so I — and anyone following my progress — can see what I'll improve as I learn more.

## 📌 Next Steps

- [ ] Fix the price/currency prop issue
- [ ] Fix the CSS border conflict
- [ ] Add a working search filter using the input field
- [ ] Make nav buttons (Men/Women/Kids) actually switch views
- [ ] Replace hotlinked images with local/stable assets
- [ ] Add basic responsiveness for mobile screens

## 👤 Author

**Vansh Bhatnagar**
B.Tech IoT & Cybersecurity with Blockchain Technology, CGC Jhanjeri

---

⭐ If you're also learning React, feel free to fork this and build on it!
