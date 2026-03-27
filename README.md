# 🎰 React Lottery Game (Vite)

A simple and interactive **Lottery Game** built using **React + Vite**.
It demonstrates core React concepts like **state management, event handling, and reusable components**.

---

## 🚀 Features

* 🎲 Random ticket generation
* 🔢 Sum-based winning logic
* 🔄 Regenerate ticket functionality
* 🎉 Dynamic winning message
* ⚛️ Built with React functional components & hooks

---

## 🛠️ Tech Stack

* **React**
* **Vite**
* **JavaScript (ES6+)**
* **CSS**

---

## 📸 Screenshots

### 🎟️ Lottery Interface

![Lottery UI](./assets/lottery-ui.png)

### 🎉 Winning State

![Winning UI](./assets/lottery-win.png)

---

## 📂 Project Structure

```bash
📦 lottery-game
│
├── public
├── src
│   ├── assets
│   ├── App.jsx
│   ├── Lottery.jsx
│   ├── Ticket.jsx
│   ├── ticketNum.jsx
│   ├── helper.js
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ How It Works

* A ticket (array of random numbers) is generated
* The sum of the numbers is calculated
* If the sum matches the winning value → 🎉 You win
* Otherwise → Try again

---

## 🧠 Core Logic

```js
const isWinning = sum(ticket) === winningSum;
```

---

## ⚡ Getting Started

```bash
npm install
npm run dev
```

---

## 💡 Future Improvements

* 🎨 UI enhancements
* 🔊 Sound effects
* 📊 Score tracking
* 🌙 Dark mode

---

## 👨‍💻 Author

Made with ❤️ by **Rinku**
