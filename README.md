# 🚗 Vehicle Service Booking System (MERN Stack)

A streamlined full-stack application that allows customers to book vehicle services online while providing an administrative dashboard for efficient booking management.

---

## ✨ Key Features

### 👤 Customer
- **Authentication:** Secure Register/Login with JWT.
- **Service Booking:** Easy appointment scheduling for various vehicle services.
- **Personal Dashboard:** View and track status of personal bookings (Personalized data).

### 🛠 Admin
- **Manage Bookings:** View, Approve, or Reject all customer appointments.
- **Service Management:** Overview and management of available service types.
- **Access Control:** Role-based protected routes (RBAC).

---

## 🚀 Tech Stack

| Frontend | Backend | Database & Auth |
| :--- | :--- | :--- |
| React.js (Vite) | Node.js | MongoDB (Mongoose) |
| Tailwind CSS | Express.js | JWT (Authentication) |
| Axios | REST API | Bcrypt (Hashing) |

---

## 📂 Project Structure

```text
vehicle-service-booking/
├── backend/           # Express API, Auth Middleware, Models, Controllers
└── frontend/          # React App, Tailwind UI, Context API, Axios API


🛠 Installation & Setup

Clone the Repository

git clone [https://github.com/your-username/vehicle-service-booking-system.git](https://github.com/your-username/vehicle-service-booking-system.git)
cd vehicle-service-booking-system

Backend Setup
Navigate to backend folder:
cd backend
Install dependencies:
npm install
Configure Environment Variables:
Create a .env file in the backend/ directory:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

Run the server:
npm run dev

Frontend Setup
Navigate to frontend folder:
cd ../frontend
npm install
npm run dev