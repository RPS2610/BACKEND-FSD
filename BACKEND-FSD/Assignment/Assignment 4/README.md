# Assignment 4 – FSD Notes Portal

## 1. Project Overview

The FSD Notes Portal is a web-based application developed to help students search and download Full Stack Development study materials easily.

Users can view available PDF notes, search for notes by filename, and download their required study materials.

## 2. Objectives

- Create a user-friendly Notes Portal.
- Display available PDF study materials.
- Implement search functionality using React.
- Develop a backend using Node.js and Express.js.
- Allow users to download PDF files.

## 3. Technologies Used

**Frontend:**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend:**
- Node.js
- Express.js
- CORS

## 4. Project Features

1. Displays available study notes.
2. Searches notes by filename.
3. Filters notes dynamically.
4. Downloads PDF files.
5. Provides a simple and responsive interface.

## 5. Available Study Materials

- FSD-Node.pdf
- React-Notes.pdf
- JavaScript-Notes.pdf

## 6. Project Folder Structure

```text
Assignment 4/
│
├── server/
│   ├── client/
│   │   ├── src/
│   │   │   ├── App.jsx
│   │   │   ├── App.css
│   │   │   └── main.jsx
│   │   ├── public/
│   │   └── package.json
│   │
│   ├── files/
│   │   ├── FSD-Node.pdf
│   │   ├── React-Notes.pdf
│   │   └── JavaScript-Notes.pdf
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 7. How to Run the Project

**Step 1:** Start the backend.

Open the terminal inside the server folder and execute:

```bash
node server.js
```

Backend URL:

http://localhost:5000/

**Step 2:** Start the frontend.

Open another terminal inside the client folder and execute:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173/

## 8. API Endpoint

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | / | Checks backend status |
| GET | /files/:filename | Downloads the requested PDF |

## 9. Conclusion

The FSD Notes Portal successfully demonstrates the integration of React.js with a Node.js and Express.js backend. It provides dynamic searching and PDF downloading functionality through a simple and user-friendly interface.