#  TradeInsight – AI-Powered Trading Journal Platform

> A modern SaaS web application for traders to track, analyze, and improve their trading performance using data-driven insights and AI.

---

## 📌 Overview

**TradeInsight** is a full-stack trading journal platform inspired by industry tools like TradeFXBook.
It helps traders log trades, analyze performance metrics, and receive AI-powered insights to improve decision-making and discipline.

---

## 🎯 Key Features

### 🔐 Authentication

* Secure user signup & login
* JWT-based authentication
* Password hashing using bcrypt
* Protected routes

### 📊 Trading Journal

* Add, edit, and delete trades
* Track:

  * Entry & exit price
  * PnL
  * Trade type (Buy/Sell)
* Trade history table

### 📈 Analytics Dashboard

* Total Profit/Loss
* Win Rate / Loss Rate
* Performance metrics
* (Upcoming) Equity curve & charts

### 🤖 AI Insights (Powered by Google Gemini)

* Trade behavior analysis
* Mistake detection
* Performance improvement suggestions
* Trading psychology insights

### 🎨 Premium SaaS UI

* Modern glassmorphism design
* Responsive layout
* Clean user experience (UX)

---

## 🏗️ Tech Stack

### Frontend

* React.js
* Tailwind CSS (v3)
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt.js

### AI Integration

* Google Gemini API (via Google AI Studio)

---

## 📁 Project Structure

```
TradeInsight/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.css
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/tradeinsight.git
cd tradeinsight
```

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
```

Create `.env` file:

```env
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

---

### 3️⃣ Setup Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🔌 API Endpoints

### Auth Routes

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| POST   | /api/auth/signup | Register user |
| POST   | /api/auth/login  | Login user    |

---

## 🔐 Authentication Flow

1. User logs in
2. Server returns JWT token
3. Token stored in localStorage
4. Token sent in headers for protected routes

---

## 🤖 AI Integration Flow

```
User Trade Data → Backend → Gemini API → AI Response → Frontend Dashboard
```

---

## 🚧 Upcoming Features

* 📊 Advanced charts (equity curve, drawdown)
* 🔄 MT5 / Broker integration
* 🧠 Advanced AI coaching system
* 🏆 Prop firm challenge tracking
* 🌐 Social trading community

---

## 💡 Learning Outcomes

This project demonstrates:

* Full-stack development (React + Node.js)
* REST API design
* JWT authentication & security
* Database modeling (MongoDB)
* AI integration in real-world apps
* SaaS architecture & UI design

---

## 📸 Screenshots (Add later)

* Login Page
* Dashboard
* Trade History
* AI Insights Panel

---

## 🚀 Deployment (Optional)

* Frontend: Vercel
* Backend: Render / Railway
* Database: MongoDB Atlas

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork this repo and submit a PR.

---

## 📜 License

This project is for educational and portfolio purposes.

---

## 👨‍💻 Author

**Vipul**

* Aspiring Full Stack Developer
* Focused on building real-world SaaS applications

---

## ⭐ Show Your Support

If you like this project:

* ⭐ Star this repo
* 🍴 Fork it
* 📢 Share it

---

> “Trade smarter, not harder.” 📊
