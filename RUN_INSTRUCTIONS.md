# How to Run ShopSmart (Web Mode)

Follow these steps to get the application up and running on your computer.

## Prerequisites
1. **Node.js**: Ensure Node.js is installed.
2. **MongoDB**: Ensure MongoDB is running.
   * If using a cloud database, make sure your MongoDB Atlas connection string is set in `backend/.env` and your IP address is whitelisted in MongoDB Atlas.
   * If using a local database, make sure MongoDB Community Server is installed and started, and set `MONGO_URI=mongodb://localhost:27017/shopsmart` in `backend/.env`.

---

## 1. Start the Backend Server
The backend handles user authentication, price comparison, and wishlist storage.

1. Open a terminal (Command Prompt or PowerShell).
2. Navigate to the `backend` directory:
   ```powershell
   cd D:\Mini\backend
   ```
3. Start the server:
   ```powershell
   npm run dev
   ```
   * You should see: `Server running on port 5000` and `MongoDB Connected`.

---

## 2. Run the Web Application
1. Open your computer's **File Explorer** and go to the folder:
   ```text
   D:\Mini\frontend
   ```
2. Double-click the `index.html` file to open it in your web browser (Chrome, Edge, Firefox, etc.).
3. Alternatively, you can open it directly from a terminal:
   ```powershell
   Start-Process "D:\Mini\frontend\index.html"
   ```

---

## Troubleshooting
* **"Server error"**: Check if the backend terminal is running and shows no errors.
* **"MongoDB Connection Error"**: Ensure your local MongoDB service is started, or check your Atlas IP whitelist.
* **Charts not rendering**: The application now includes a local `chart.js` file, so charts work offline and load instantly.
