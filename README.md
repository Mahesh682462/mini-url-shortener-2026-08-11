# Mini URL Shortener

A concise full-stack URL shortener using React (frontend), Node.js/Express (backend), and MySQL (database).

## Features

-   Shorten long URLs into compact, shareable links.
-   Redirect users from short links to their original destinations.

## Tech Stack

-   **Frontend:** React.js
-   **Backend:** Node.js, Express.js
-   **Database:** MySQL
-   **Tools:** `cors`, `mysql2`

## Project Structure

```
.
├── client/
│   ├── public/         # Public assets (index.html)
│   └── src/            # React source code (App.js)
├── server/
│   ├── database.sql    # MySQL schema
│   └── index.js        # Node.js/Express backend
└── README.md
```

## Setup & Run

### 1. Database Setup (MySQL)

Ensure MySQL is running.
Execute the `server/database.sql` script to create the database and table:

```bash
mysql -u root -p < server/database.sql
# Enter your MySQL root password when prompted.
```
**Important:** Update the `dbConfig` in `server/index.js` with your MySQL credentials (`user`, `password`).

### 2. Backend Setup

```bash
cd server
npm install
npm start
```
The backend will run on `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd client
npm install
npm start
```
The React app will run on `http://localhost:3000`.

## How to Use

1.  Open your browser to `http://localhost:3000`.
2.  Enter any long URL into the input field.
3.  Click "Shorten".
4.  A shortened URL (e.g., `http://localhost:5000/XXXXXX`) will appear.
5.  You can copy this URL or click it to verify the redirection.
