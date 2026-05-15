<h1 align="center">Trello Clone API (MERN Stack)</h1>

<p align="center">
  A robust and scalable backend for a Trello-like application. Built with Node.js, Express, and MongoDB, this API powers real-time task management and collaborative workspaces.
</p>

## 🚀 Features

- **Authentication & Authorization:** Secure JWT-based authentication system with password hashing (`bcryptjs`).
- **Board, List, & Card Management:** Full CRUD operations following RESTful principles.
- **RESTful Architecture:** 3-tier architecture with clean separation of Controllers, Services, and Models.
- **Real-time Synchronization:** Integrated `socket.io` to broadcast changes (moving cards, editing details) instantly to connected clients.
- **Data Validation:** Strict payload validation using `Joi` to ensure data integrity.
- **Cloud Storage:** Image/File uploads handled seamlessly via `multer` and `cloudinary` integrations.
- **Email Invitations:** Board collaborate invitations powered by Brevo (Sendinblue).
- **Error Handling:** Centralized custom error middleware mapping to standard HTTP status codes (`http-status-codes`).

## 🛠️ Technology Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (using native `mongodb` driver for fine-grained control and performance)
* **Real-time Engine:** Socket.io
* **Validation:** Joi
* **Media Management:** Cloudinary API
* **Email Service:** Brevo API

## 📂 Project Structure

```text
src/
├── config/         # Environment variables, DB connection, CORS options
├── controllers/    # Route controllers (Board, Card, Column, User)
├── middlewares/    # Custom middlewares (Auth, Error Handling, File Uploads)
├── models/         # Database models and schema validations
├── providers/      # 3rd Party service integrations (Brevo, Cloudinary)
├── routes/         # Express API routes routing
├── services/       # Core business logic isolating from controllers
├── sockets/        # Socket.io event listeners and emitters
├── utils/          # Helpers (constants, algorithm, formatters)
└── validations/    # Joi schema validations
```

## ⚙️ Local Development

### Prerequisites
- Node.js (v18+)
- MongoDB connection string (Local or MongoDB Atlas)
- Accounts/API Keys for Cloudinary and Brevo (if testing uploads and emails)

### Installation

1. Navigate to the project directory:
   ```bash
   cd trello-api
   ```
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Create a `.env` file in the root based on `.env.example` (or configure your keys):
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_cluster_uri
   DATABASE_NAME=trello-clone
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   BREVO_API_KEY=your_brevo_api_key
   ```
4. Start the development server (uses Babel-node & Nodemon):
   ```bash
   yarn dev
   ```

### Production Build
```bash
# Clean build and compile code via Babel
yarn build

# Start production server
yarn production
```

## 📝 Design Patterns & Best Practices
- **Service Layer Pattern:** Business logic is abstracted into `services/`, keeping controllers thin and strictly managing requests/responses.
- **Environment Driven:** Uses cross-env for robust Node environments (`dev` vs `production`).
- **Graceful Shutdown:** Handled to safely close the DB connections before exiting processes.

---
*Created strictly to demonstrate backend architecture, real-time communication, and scalable patterns inside the MERN ecosystem.*