# BookEasy (Server)

The REST API for BookEasy, an online appointment booking app for a salon and spa. It handles users, services, opening hours, available time slots and bookings.

**Frontend repo:** [bookeasy-client](https://github.com/majidawan01/bookeasy-client)
**Live demo (frontend):** https://bookeasy-client.vercel.app

## Key Features

- User registration and login with hashed passwords (bcrypt) and JWT
- Two roles: `customer` and `admin`
- Services with name, description, price, duration and image
- Weekly opening hours per day
- Free time slots generated from opening hours and service duration, excluding already booked times
- Bookings with status: pending, confirmed, completed or cancelled
- Customers can view and cancel their own bookings; admins can view and update all bookings
- Seed script that loads a starter list of salon services

## Tech Stack

- Node.js
- Express 5
- MongoDB with Mongoose
- JSON Web Tokens (jsonwebtoken)
- bcryptjs

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/services` | Public |
| POST | `/api/admin/services` | Admin |
| PUT | `/api/admin/services/:id` | Admin |
| DELETE | `/api/admin/services/:id` | Admin |
| GET | `/api/availability` | Public |
| POST | `/api/admin/availability` | Admin |
| GET | `/api/slots?serviceId=&date=YYYY-MM-DD` | Public |
| POST | `/api/bookings` | Logged in |
| GET | `/api/bookings/me` | Logged in |
| PATCH | `/api/bookings/:id/cancel` | Logged in |
| GET | `/api/admin/bookings` | Admin |
| PATCH | `/api/admin/bookings/:id` | Admin |

## Screenshots

This repo is an API only. See [bookeasy-client](https://github.com/majidawan01/bookeasy-client) for app screenshots.

## Getting Started

### Prerequisites

- Node.js 18 or later
- A MongoDB database (local or MongoDB Atlas)

### Run

```bash
git clone https://github.com/majidawan01/bookeasy-server.git
cd bookeasy-server
npm install
# create a .env file with the variables listed below
node seedServices.js   # optional: load starter services
npm run dev            # http://localhost:5000
```

For production use `npm start`.

### Admin account

New users are registered as `customer`. To make an admin, register a user and then change that user's `role` field to `admin` in the database.

## Environment Variables

| Name | Purpose |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `PORT` | API port (optional, defaults to 5000) |

## Author

**Majid Awan** · [Portfolio](https://majid-awan-updated-portfolio-stzz.vercel.app) · [LinkedIn](https://www.linkedin.com/in/majid-awan-8210943a3) · [GitHub](https://github.com/majidawan01)
