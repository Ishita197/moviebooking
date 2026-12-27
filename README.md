# Movie Booking System

A full-stack movie ticket booking application that allows users to explore movies, view available shows and seats, and book movie tickets.

## Features

- Browse available movies.
- View movie shows and show details.
- View seat information.
- Book movie tickets.
- Store booking records in the database.
- React-based frontend connected to a Spring Boot backend.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST APIs

**Database**
- PostgreSQL

## Project Structure

```text
moviebooking/
├── frontend/       # React frontend
├── src/            # Spring Boot backend
├── pom.xml         # Maven dependencies
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ishita197/moviebooking.git
cd moviebooking
```

### 2. Run the Backend

Configure your PostgreSQL database and update the database connection settings in the backend configuration.

Run:

```bash
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

### 3. Run the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Future Improvements

- User authentication and authorization.
- Online payment integration.
- Booking history.
- Improved seat availability management.

## Author

**Ishita**

GitHub: [Ishita197](https://github.com/Ishita197)
