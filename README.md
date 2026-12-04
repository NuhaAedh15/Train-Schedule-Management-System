
# 🚆 Railway Management System

A full-stack railway management web application designed to manage train schedules, passenger reservations, station platforms, and railway operations through role-based dashboards.

## Project Overview

This project was originally developed as a Software Engineering university project and later enhanced with improved user interfaces, database integration, booking functionality, and security configurations.

## Features

### Passenger
- View available trains and schedules.
- Book train tickets.
- Automatically calculate ticket prices.
- View personal booking history.
- Cancel existing reservations.

### Administrator
- Add, update, and delete trains.
- Monitor train schedules and statuses.
- View dashboard statistics.
- Access platform reports.

### Station Manager
- Manage railway platforms.
- Assign trains to platforms.
- Monitor occupied and vacant platforms.
- Add and remove platform records.

### Train Operator
- Create train schedules.
- Monitor train statuses.
- Assign On Time, Delayed, or Cancelled statuses when adding trains.
- View dynamic train statistics.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | Web application framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| EJS | Dynamic web pages |
| HTML5 | Page structure |
| CSS3 | User interface styling |
| JavaScript | Application functionality |
| bcrypt | Password hashing |
| express-session | Session management |
| dotenv | Environment configuration |
| Jest | Automated testing framework |
| Supertest | HTTP integration testing |
| MongoDB Memory Server | Isolated testing database |
| GitHub Actions | Continuous integration |

## System Architecture

The application follows a modular architecture separating database models, application routes, views, and static resources.

```text
project-1/
├── models/
├── routes/
├── views/
├── public/
├── database.js
├── server.js
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
└── README.md
```

## Database Collections

- `users` — User accounts and roles.
- `trains` — Train schedules and statuses.
- `platforms` — Platform assignments and availability.
- `bookings` — Passenger reservations and cancellation records.

## Security Features

- Password hashing using bcrypt.
- Session-based authentication.
- Role-based access control.
- Environment variables for sensitive credentials.
- Restricted MongoDB database permissions.
- Sensitive configuration files excluded from Git.

## Installation and Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file using `.env.example` as a template.

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_session_secret
```

Configure MongoDB Atlas database access and IP permissions.

### 3. Start the application

```bash
npm start
```

### 4. Open the application

Visit:

http://localhost:3000

New accounts are registered as passengers. Administrative roles must be assigned by an authorized database administrator.

## Testing

The following functionality was manually tested:

- User authentication and role-based dashboard access.
- MongoDB database connectivity.
- Train creation.
- Passenger ticket booking.
- Reservation cancellation.
- Platform creation.
- Dynamic dashboard statistics.

## My Contribution

- Backend development using Node.js and Express.js.
- MongoDB database integration.
- Input validation and troubleshooting.
- User interface improvements.
- Passenger booking and cancellation enhancements.
- Dashboard statistics and status indicators.
- Environment configuration and security improvements.
- Functional testing and documentation.
## Automated Testing & Quality Assurance

The project includes automated testing developed as part of
Software Engineering II.

### Testing Features

- White-box authentication testing
- Black-box train management testing
- Role-based access control testing
- Input validation testing
- Database error handling
- Isolated MongoDB testing environment
- GitHub Actions continuous integration configuration

### Latest Local Test Results

| Metric | Result |
|---|---|
| Test Suites | 2/2 Passed |
| Automated Tests | 11/11 Passed |
| Failed Tests | 0 |
| Statement Coverage | 64.63% |
| Branch Coverage | 100% |
| Function Coverage | 36.36% |
| Line Coverage | 63.29% |
| Reported Dependency Vulnerabilities | 0 |

Coverage metrics apply to the tested modules.

### Run Tests

```bash
npm test
```

### Generate Coverage Report

```bash
npm run test:coverage
```

### Security Improvements

- Removed hardcoded database credentials from tests
- Implemented isolated testing with MongoDB Memory Server
- Updated vulnerable dependencies
- Reduced npm audit findings from 14 to 0
- Configured automated testing through GitHub Actions

## Future Improvements

- Online payment integration.
- Seat availability and capacity management.
- Real-time train tracking.
- Automated testing.
- Production deployment and additional security hardening.

## Academic Project

Software Engineering Course  
Computer Science Department  
Imam Mohammad Ibn Saud Islamic University

Originally developed as a team project in 2025, with subsequent portfolio enhancements.

## Disclaimer

This application is an academic demonstration and is not affiliated with any official railway operator. It is not intended for production railway operations.
