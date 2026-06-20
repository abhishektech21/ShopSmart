# ShopSmart 🛒 - Best Price Comparison & Shopping Assistant

ShopSmart is a modern, responsive web application that helps users find the best deals online by comparing product prices across 5+ top e-commerce stores (Amazon, Flipkart, eBay, Meesho, Myntra). It features rich data analytics, price drop alerts, an offline wishlist system, multi-language translation, and a conversational AI shopping assistant powered by the Google Gemini API.

---

## 🚀 Key Features

*   **Real-time Price Comparison**: Instantly search and compare pricing across Amazon, Flipkart, eBay, Meesho, and Myntra.
*   **🌿 Sustainable Choice Suggestions**: Suggests eco-friendly and organic alternatives matching your search query.
*   **📊 Rich Data Analytics (Chart.js)**:
    *   **Price Comparison**: Vertical bar chart highlighting prices.
    *   **Store Pricing Breakdown**: Doughnut chart showing pricing shares.
    *   **Discount Analysis**: Radar chart outlining discounts.
    *   **Best Deals Ranking**: Horizontal bar chart sorting stores from cheapest to most expensive.
*   **💬 Gemini AI Assistant**: Interactive conversational chatbot to answer product questions, suggest items, and give shopping advice.
*   **🔔 Price Drop Alerts**: Set target prices on products. The backend scheduler checks and sends notifications when prices drop.
*   **⭐ Personalized Wishlist**: Save favorite deals to your account, stored securely in MongoDB.
*   **🌐 Multi-Language Interface**: Instant language switching between English, Hindi (हिंदी), Kannada (ಕನ್ನಡ), Telugu (తెలుగు), and Tamil (தமிழ்).
*   **🌙 Theme Selector**: Choose between Light, Dark, and deep AMOLED Black modes.

---

## 📁 Project Structure

```text
ShopSmart/
│
├── frontend/                 # Web Frontend Assets
│   ├── index.html            # Main dashboard & results interface
│   ├── login.html            # Login & signup portal
│   └── chart.js              # Local Chart.js library (supports offline rendering)
│
├── backend/                  # Node.js Express Backend
│   ├── src/
│   │   ├── controllers/      # Route controllers (auth, compare, alerts, AI chat)
│   │   ├── models/           # Mongoose schemas (User, Alert, Wishlist)
│   │   ├── routes/           # Express API endpoints
│   │   └── jobs/             # Alert scheduler background job
│   ├── server.js             # Main server entrypoint
│   ├── package.json          # Node backend dependencies
│   └── .env                  # Environment configurations (local database, JWT, API keys)
│
├── .gitignore                # Files excluded from GitHub
└── README.md                 # Project documentation
```

---

## 🛠️ Installation & Setup

### Prerequisites
*   **Node.js** (v16+ recommended)
*   **MongoDB** (Local Community Server OR MongoDB Atlas Cloud database)

### 1. Setup the Backend
1.  Open your terminal and navigate to the backend directory:
    ```bash
    cd D:\Mini\backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure your environment variables. Create/edit `backend/.env`:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/shopsmart      # Or your MongoDB Atlas connection string
    JWT_SECRET=your_jwt_secret_key
    GEMINI_API_KEY=your_google_gemini_api_key
    ```

### 2. Start the Database
*   **Local MongoDB**: Ensure the MongoDB service is running on your computer.
*   **MongoDB Atlas Cloud**: Ensure your connection IP address is whitelisted in your Atlas Dashboard (use `0.0.0.0/0` to allow access from anywhere).

### 3. Run the Server
In the backend directory, run:
```bash
npm run dev
```
You should see:
*   `MongoDB Connected`
*   `Server running on port 5000`

### 4. Open the Frontend
1.  Navigate to the frontend folder:
    ```text
    D:\Mini\frontend
    ```
2.  Double-click `index.html` to launch it in your web browser.

---

## 🔒 Security Notes
*   The `.gitignore` is pre-configured to block pushing your `node_modules` and your backend `.env` file (which contains your database passwords and Gemini API keys) to GitHub. Keep your `.env` private!
