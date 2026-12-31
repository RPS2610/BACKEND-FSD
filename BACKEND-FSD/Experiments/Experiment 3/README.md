# Experiment 3: Basic HTTP Server Using Node.js

## Objective
To create a basic HTTP server using the `http.createServer()` method and respond with Hello World along with HTTP headers and status code.

## Technologies Used
- Node.js
- JavaScript
- HTTP Module

## Implementation
1. Created an HTTP server using `http.createServer()`.
2. Set HTTP status code to 200 (OK).
3. Added response headers using `res.writeHead()`.
4. Sent "Hello World" using `res.end()`.

## How to Run
1. Open the terminal in the Experiment 3 folder.
2. Run the command:
   `node server.js`
3. Open the browser:
   `http://localhost:3000`

## Expected Output
Hello World

## Result
Successfully created and tested a basic HTTP server using Node.js with the required response headers and status code.