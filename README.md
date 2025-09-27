# Blog API Backend

This is a **backend application** built using **Node.js** and **Express.js** that provides authentication and post management APIs.  
Users can **register, login, create posts, update posts, delete posts, and like/unlike posts**.

---

## Features

- User Authentication (Register & Login with JWT)
- CRUD operations for Posts
- Public and Protected Routes
- Like/Unlike functionality
- Middleware-based authentication

---

## API Routes

### 🔑 Auth Routes (`/api/auth`)

| Method | Endpoint             | Description        | Access   |
|--------|----------------------|--------------------|----------|
| POST   | `/api/auth/register` | Register a new user | Public   |
| POST   | `/api/auth/login`    | Login and get token | Public   |

---

### 📝 Post Routes (`/api/posts`)

| Method | Endpoint             | Description          | Access    |
|--------|----------------------|----------------------|-----------|
| GET    | `/api/posts`         | Get all posts        | Public    |
| GET    | `/api/posts/:id`     | Get a single post    | Public    |
| POST   | `/api/posts`         | Create a new post    | Protected |
| PUT    | `/api/posts/:id`     | Update a post        | Protected |
| DELETE | `/api/posts/:id`     | Delete a post        | Protected |
| POST   | `/api/posts/:id/like`| Like/Unlike a post   | Protected |

---

## Example Requests

### Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"name": "John Doe", "email": "john@example.com", "password": "123456"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email": "john@example.com", "password": "123456"}'
```

### Create a Post (Requires Token)
```bash
curl -X POST http://localhost:5000/api/posts -H "Content-Type: application/json" -H "Authorization: Bearer <your_token>" -d '{"title": "My First Post", "content": "This is my first blog post."}'
```

### Like/Unlike a Post
```bash
curl -X POST http://localhost:5000/api/posts/<post_id>/like -H "Authorization: Bearer <your_token>"
```

---

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/pooja-jat/blog-api.git
cd blog-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Create a `.env` file** in the root
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

4. **Run the server**
- For production:
```bash
npm start
```
- For development (with nodemon):
```bash
npm run dev
```

Server runs on:  
👉 `http://localhost:5000`

---

## Dependencies

- [Express](https://www.npmjs.com/package/express) – Web framework
- [Mongoose](https://www.npmjs.com/package/mongoose) – MongoDB ODM
- [dotenv](https://www.npmjs.com/package/dotenv) – Environment variables
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) – JWT Authentication
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) – Password hashing
- [nodemon](https://www.npmjs.com/package/nodemon) – Development auto-reload

---

## Project Structure

```
blog-api/
│
├── controllers/
│   ├── authController.js
│   └── postController.js
├── middlewares/
│   └── authMiddleware.js
├── routes/
│   ├── authRoutes.js
│   └── postRoutes.js
├── server.js
├── package.json
└── .env
```

---

## License

This project is licensed under the ISC License.
