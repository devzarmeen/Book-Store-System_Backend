# 📚 Book Store System Backend

A complete RESTful CRUD API developed using Node.js, Express.js, MongoDB, and Mongoose.  
This backend application manages book records with full Create, Read, Update, and Delete operations.  
The project was built for Assignment 2 — CRUD Operations with Express in Advance Web Technologies.

---

# 🚀 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS
- Nodemon
- Postman

---

# 📌 Project Features

✅ Create new books  
✅ Fetch all books  
✅ Fetch single book by ID  
✅ Update existing books  
✅ Delete books  
✅ REST API architecture  
✅ MongoDB database connection  
✅ Proper HTTP status codes  
✅ API testing using Postman  

---

# 📂 Project Folder Structure

```plaintext
Assignment_2/
│
├── models/
│   └── Book.js
│
├── routes/
│   └── bookRoutes.js
│
├── node_modules/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/devzarmeen/Book-Store-System_Backend.git
```

---

## 2️⃣ Open Project Folder

```bash
cd Assignment_2
```

---

## 3️⃣ Install Dependencies

```bash
npm install
```

OR manually install packages:

```bash
npm install express mongoose dotenv cors nodemon
```

---

# 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb://127.0.0.1:27017/BookDB
PORT=5000
```

---

# ▶️ Run the Server

## Using Nodemon

```bash
nodemon server.js
```

## OR Using Node

```bash
node server.js
```

---

# ✅ Server Output

```plaintext
MongoDB Connected
Server running on port 5000
```

---

# 🌐 API Base URL

```plaintext
http://localhost:5000/api
```

---

# 📖 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /items | Fetch all books |
| GET | /items/:id | Fetch single book |
| POST | /items | Create new book |
| PUT | /items/:id | Update book |
| DELETE | /items/:id | Delete book |

---

# 🧪 API Testing

All APIs were tested using Postman.

---

# 1️⃣ Create Book

## Request

```http
POST /api/items
```

## Body

```json
{
  "title": "Node.js Guide",
  "author": "Ali",
  "price": 500,
  "category": "Programming"
}
```

## Response

```json
{
  "_id": "664f123456789",
  "title": "Node.js Guide",
  "author": "Ali",
  "price": 500,
  "category": "Programming"
}
```

---

# 2️⃣ Get All Books

## Request

```http
GET /api/items
```

## Response

```json
[
  {
    "_id": "664f123456789",
    "title": "Node.js Guide",
    "author": "Ali",
    "price": 500,
    "category": "Programming"
  }
]
```

---

# 3️⃣ Get Single Book

## Request

```http
GET /api/items/:id
```

---

# 4️⃣ Update Book

## Request

```http
PUT /api/items/:id
```

## Body

```json
{
  "title": "Advanced Node.js",
  "author": "Ali",
  "price": 700,
  "category": "Backend"
}
```

---

# 5️⃣ Delete Book

## Request

```http
DELETE /api/items/:id
```

## Response

```json
{
  "message": "Book deleted successfully"
}
```

---

# 📡 HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Created |
| 404 | Not Found |
| 500 | Internal Server Error |

---

# 🗄️ Database Information

| Database | Collection |
|---|---|
| BookDB | books |

---

# 📸 Screenshots Included

✅ POST API Response  
✅ GET All Books  
✅ GET Single Book  
✅ PUT Update Request  
✅ DELETE Request  
✅ MongoDB Compass  
✅ VS Code Project Structure  

---

# 🔗 GitHub Commands

```bash
git init
git add .
git commit -m "Complete CRUD Backend Project"
git branch -M main
git remote add origin https://github.com/devzarmeen/Book-Store-System_Backend.git
git push -u origin main
```

---

# 🎯 Learning Outcomes

- Express.js Routing
- REST APIs
- MongoDB Integration
- Mongoose Models
- CRUD Operations
- Backend Folder Structure
- API Testing using Postman
- HTTP Methods & Status Codes

---

# 🏁 Conclusion

This project successfully demonstrates full CRUD functionality using Express.js and MongoDB.  
The backend follows proper REST API principles, organized folder structure, and modern backend development practices.

---


```plaintext
Book-Store-System_Backend
```
