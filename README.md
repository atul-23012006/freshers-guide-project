# 🎓 Fresher Guide Web App

A simple web application designed to help first-year university students navigate campus life by providing centralized information and answering common queries through a chatbot.

---

## 🚀 Features

* 💬 Chatbot for answering common student queries
* 📚 FAQ system powered by database
* 🏫 Campus guidance information
* ⚡ Lightweight Node.js + Express application
* 🔐 Secure configuration using environment variables

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** Node.js, Express.js
* **Database:** Oracle Database (XEPDB1)
* **Environment Management:** dotenv

---

## 📁 Project Structure

```
fresher-guide/
│
├── backend/
│   ├── public/
│   │   ├── index.html
│   │   ├── chat.html
│   │   ├── faq.html
│   │   ├── style.css
│   │
│   ├── server.js
│   ├── db.js
│   ├── package.json
│   ├── database.sql
│   └── .env (not included)
│
└── README.md
```

---

## ⚙️ Setup & Run Instructions

### 1️⃣ Install dependencies

```bash
cd backend
npm install
```

---

### 2️⃣ Configure environment variables

Create a `.env` file inside `backend/`:

```env
DB_USER=your_username
DB_PASSWORD=your_password
DB_CONNECT=localhost:1521/XEPDB1
PORT=5000
```

---

### 3️⃣ Setup Oracle Database

* Open SQL*Plus / SQL Developer
* Switch to correct container:

```sql
ALTER SESSION SET CONTAINER = XEPDB1;
```

* Run the provided `database.sql` file to create tables and insert data

---

### 4️⃣ Start the server

```bash
nodemon server.js
```

or

```bash
node server.js
```

---

### 5️⃣ Open the application

```
http://localhost:5000
```

---

## 🧪 API Endpoints

| Endpoint | Method | Description      |
| -------- | ------ | ---------------- |
| `/`      | GET    | Homepage         |
| `/faq`   | GET    | Fetch FAQ data   |
| `/chat`  | POST   | Chatbot response |

---

## 🔐 Security

Sensitive credentials are stored in a `.env` file and are not included in the repository.

---

## 💡 Future Improvements

* User authentication system
* Ask-a-senior feature
* Voice-enabled chatbot
* Interactive campus navigation

---

## 👨‍💻 Author

* Atul Bharadwaj

---

## ⭐ Acknowledgment

This project was developed as part of a Design Thinking course to address challenges faced by first-year university students.
