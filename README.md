# RASCA REST Movie API

## Table of Contents

- [Project Overview](#project-overview)
- [Technologies Used](#technologies-used)
- [Project Features](#project-features)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Installation and Setup](#installation-and-setup)
- [Authentication and Security](#authentication-and-security)

## Project Overview

The RASCA REST Movie API is a backend application developed for SIA101 that provides a RESTful interface for managing a movie library. It connects to Firebase Cloud Firestore to store and retrieve movies, genres, directors, actors, movie cast relationships, and reviews. The API can be used by a frontend movie library application or tested independently through Postman.

The project supports CRUD operations, bulk record insertion, custom sequential document IDs, duplicate validation, and Firebase Authentication. Public users can retrieve collection data, while write operations require an authenticated user.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime for the backend server |
| Express.js 5 | REST API routing and HTTP request handling |
| Firebase Cloud Firestore | NoSQL database for movie library records |
| Firebase Admin SDK | Server-side Firestore access and ID token verification |
| Firebase Authentication | User sign-in and authentication |
| CORS | Cross-origin request support for frontend integration |
| Postman | API testing and request management |
| npm | Dependency and script management |

## Project Features

- Create, read, update, and delete movie library records.
- Manage six related Firestore collections.
- Insert multiple records using bulk endpoints.
- Generate custom document IDs such as `movie1`, `actor1`, and `director1`.
- Validate duplicate records and reuse available ID numbers.
- Authenticate protected requests using Firebase ID tokens.
- Associate authenticated users with records for ownership checks.

## Project Structure

```text
RASCA_REST_API/
├── configuration/
│   └── firebaseConfig.js
├── controllers/
│   ├── actorController.js
│   ├── directorController.js
│   ├── genreController.js
│   ├── movieActorController.js
│   ├── movieController.js
│   └── reviewController.js
├── credentials/                 # Local only; not committed
│   └── serviceAccountKey.json
├── middleware/
│   └── requireFirebaseAuth.js
├── routes/
│   ├── actorRoutes.js
│   ├── authRoutes.js
│   ├── directorRoutes.js
│   ├── genreRoutes.js
│   ├── movieActorRoutes.js
│   ├── movieRoutes.js
│   └── reviewRoutes.js
├── services/
│   ├── duplicateValidation.js
│   ├── movieIdGenerator.js
│   └── sharedIdGenerator.js
├── .env                         # Local only; not committed
├── .gitignore
├── AUTHENTICATION_SETUP.md
├── ID_REUSE_GUIDE.md
├── package.json
├── package-lock.json
├── README.md
├── server.js
└── testFirestore.js
```

| Component | Responsibility |
| --- | --- |
| `configuration/` | Initializes Firebase Admin and Firestore. |
| `controllers/` | Handles collection operations and request validation. |
| `credentials/` | Stores the private Firebase service account locally. |
| `middleware/` | Verifies Firebase authentication tokens. |
| `routes/` | Defines API endpoints and connects them to controllers. |
| `services/` | Handles ID generation, ID reuse, and duplicate validation. |
| `server.js` | Configures and starts the Express server. |
| `testFirestore.js` | Firestore connection testing script. |

## API Endpoints

Base URL: `http://localhost:3000`

| Resource | Endpoint |
| --- | --- |
| Movies | `/api/movies` |
| Genres | `/api/genres` |
| Directors | `/api/directors` |
| Actors | `/api/actors` |
| Movie actors | `/api/movieActors` |
| Reviews | `/api/reviews` |

Collection routes support GET, POST, PUT, PATCH, DELETE, and bulk POST operations. Append `/:id` for individual records or `/bulk` for bulk creation.

Authentication endpoints:

- `POST /api/auth/login` — sign in using Firebase email and password.
- `GET /api/auth/me` — retrieve the authenticated user's identity.

## Installation and Setup

1. Install a recent Node.js LTS release and npm.
2. Open the project folder in VS Code and run `npm install`.
3. Configure your Firebase project with Firestore and email/password authentication enabled.
4. Place your private Firebase service account JSON at `credentials/serviceAccountKey.json`.
5. Create a local `.env` file containing `FIREBASE_WEB_API_KEY=YOUR_FIREBASE_WEB_API_KEY`.
6. Start the server:

   ```bash
   npm start
   ```

7. Open `http://localhost:3000` or test the endpoints in Postman.

## Authentication and Security

Collection GET requests are public. POST, PUT, PATCH, DELETE, and bulk writes require a valid Firebase ID token. In Postman, select Bearer Token under Authorization and provide the token returned as `accessToken` by the login endpoint. Record ownership checks may further restrict write operations.

Never commit `.env`, `credentials/`, service account keys, or `node_modules/` to GitHub. Keep private credentials outside version control.
