# Experiment 6: Express.js Server Using fs Module

## Objective
To create a simple Express.js server that serves separate HTML files using the Node.js fs module.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- HTML
- File System (fs) Module

## Routes
1. `/` – Home Page
2. `/about` – About Page
3. `/contact` – Contact Page

## Implementation
The Express.js server uses the `fs.readFile()` method to read and serve HTML files for different routes.

## How to Run
1. Install dependencies:
   `npm install express`
2. Start the server:
   `node server.js`
3. Open `http://localhost:3000` in the browser.

## Result
Successfully created and tested an Express.js server that serves three separate HTML pages using the fs module.