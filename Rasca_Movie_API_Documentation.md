# Rasca Movie REST API

This API manages movies, actors, directors, genres, cast relationships and reviews stored in Firebase Firestore.

Base URL: `http://localhost:3000`

## Endpoints

### Status

GET `/`

Returns the server status. No authentication required.

```json
{"message":"SIA101 REST API Server is running!","status":"Up Test test test"}
```

Collection GET requests are public. All collection writes require authentication. Updates and deletions require ownership except for shared genres. No list filters or pagination are implemented in these controllers.

## Movies

### List movies

GET `/api/movies`

Returns an array of records.

### Get a single movie

GET `/api/movies/:id`

Example: `GET /api/movies/movie1`. Returns the record or 404.

### Create a movie

POST `/api/movies`

Requires authentication. Returns 201 with a success message and the created record, including its generated ID.

Request fields (JSON):

- `title` — String — Required
- `description` — String — Required
- `releaseYear` — Number — Required
- `genreId` — String — Required
- `genreIds` — Array of strings — Optional
- `directorId` — String — Required
- `duration` — Number — Required
- `rating` — Number — Required
- `receivedOscar` — Boolean — Required
- `posterURL` — String — Required
- `backdropURL` — String — Optional

The movie controller also accepts `movieId`, `id` and `userId` for compatibility, but generated IDs and authenticated ownership take precedence. Omit them in new requests.

Example:

```http
POST /api/movies
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "title": "Interstellar",
  "description": "Explorers search for a new home for humanity.",
  "releaseYear": 2014,
  "genreId": "genre1",
  "genreIds": [
    "genre1",
    "genre2"
  ],
  "directorId": "director1",
  "duration": 169,
  "rating": 8.7,
  "receivedOscar": true,
  "posterURL": "https://example.com/interstellar.jpg"
}
```

### Replace a movie

PUT `/api/movies/:id`

Requires authentication and the full required field set listed above. Returns 200.

```http
PUT /api/movies/movie1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "title": "Interstellar",
  "description": "Explorers search for a new home for humanity.",
  "releaseYear": 2014,
  "genreId": "genre1",
  "genreIds": [
    "genre1",
    "genre2"
  ],
  "directorId": "director1",
  "duration": 169,
  "rating": 8.7,
  "receivedOscar": true,
  "posterURL": "https://example.com/interstellar.jpg"
}
```

### Update a movie

PATCH `/api/movies/:id`

Requires authentication. Supply only fields to change; returns 200.

```http
PATCH /api/movies/movie1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "rating": 9
}
```

### Delete a movie

DELETE `/api/movies/:id`

Requires authentication. Leave the body empty. Returns 200 on success.

```http
DELETE /api/movies/movie1
Authorization: Bearer <YOUR TOKEN>
```

### Bulk create movies

POST `/api/movies/bulk`

Requires authentication. Send 1–450 records in a `records` array (movies also accepts a `movies` array). Each item follows the creation schema. Returns 201 with `message`, `count` and the created records.

```http
POST /api/movies/bulk
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "records": [
    {
      "title": "Interstellar",
      "description": "Explorers search for a new home for humanity.",
      "releaseYear": 2014,
      "genreId": "genre1",
      "genreIds": [
        "genre1",
        "genre2"
      ],
      "directorId": "director1",
      "duration": 169,
      "rating": 8.7,
      "receivedOscar": true,
      "posterURL": "https://example.com/interstellar.jpg"
    }
  ]
}
```

Duplicate key: title and releaseYear. Duplicate requests return 409.

## Actors

### List actors

GET `/api/actors`

Returns an array of records.

### Get a single actor

GET `/api/actors/:id`

Example: `GET /api/actors/actor1`. Returns the record or 404.

### Create a actor

POST `/api/actors`

Requires authentication. Returns 201 with a success message and the created record, including its generated ID.

Request fields (JSON):

- `firstName` — String — Required
- `lastName` — String — Required
- `nationality` — String — Required
- `birthyear` — Number — Required
- `actorName` — String — Optional

The full name is generated if omitted on creation.

Example:

```http
POST /api/actors
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "firstName": "Matthew",
  "lastName": "McConaughey",
  "nationality": "American",
  "birthyear": 1969,
  "actorName": "Matthew McConaughey"
}
```

### Replace a actor

PUT `/api/actors/:id`

Requires authentication and the full required field set listed above. Returns 200.

```http
PUT /api/actors/actor1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "firstName": "Matthew",
  "lastName": "McConaughey",
  "nationality": "American",
  "birthyear": 1969,
  "actorName": "Matthew McConaughey"
}
```

### Update a actor

PATCH `/api/actors/:id`

Requires authentication. Supply only fields to change; returns 200.

```http
PATCH /api/actors/actor1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "nationality": "American"
}
```

### Delete a actor

DELETE `/api/actors/:id`

Requires authentication. Leave the body empty. Returns 200 on success.

```http
DELETE /api/actors/actor1
Authorization: Bearer <YOUR TOKEN>
```

### Bulk create actors

POST `/api/actors/bulk`

Requires authentication. Send 1–450 records in a `records` array. Each item follows the creation schema. Returns 201 with `message`, `count` and the created records.

```http
POST /api/actors/bulk
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "records": [
    {
      "firstName": "Matthew",
      "lastName": "McConaughey",
      "nationality": "American",
      "birthyear": 1969,
      "actorName": "Matthew McConaughey"
    }
  ]
}
```

Duplicate key: firstName, lastName and birthyear. Duplicate requests return 409.

## Directors

### List directors

GET `/api/directors`

Returns an array of records.

### Get a single director

GET `/api/directors/:id`

Example: `GET /api/directors/director1`. Returns the record or 404.

### Create a director

POST `/api/directors`

Requires authentication. Returns 201 with a success message and the created record, including its generated ID.

Request fields (JSON):

- `firstName` — String — Required
- `lastName` — String — Required
- `nationality` — String — Required
- `birthyear` — Number — Required
- `directorName` — String — Optional

The full name is generated if omitted on creation.

Example:

```http
POST /api/directors
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "firstName": "Christopher",
  "lastName": "Nolan",
  "nationality": "British-American",
  "birthyear": 1970,
  "directorName": "Christopher Nolan"
}
```

### Replace a director

PUT `/api/directors/:id`

Requires authentication and the full required field set listed above. Returns 200.

```http
PUT /api/directors/director1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "firstName": "Christopher",
  "lastName": "Nolan",
  "nationality": "British-American",
  "birthyear": 1970,
  "directorName": "Christopher Nolan"
}
```

### Update a director

PATCH `/api/directors/:id`

Requires authentication. Supply only fields to change; returns 200.

```http
PATCH /api/directors/director1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "nationality": "British-American"
}
```

### Delete a director

DELETE `/api/directors/:id`

Requires authentication. Leave the body empty. Returns 200 on success.

```http
DELETE /api/directors/director1
Authorization: Bearer <YOUR TOKEN>
```

### Bulk create directors

POST `/api/directors/bulk`

Requires authentication. Send 1–450 records in a `records` array. Each item follows the creation schema. Returns 201 with `message`, `count` and the created records.

```http
POST /api/directors/bulk
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "records": [
    {
      "firstName": "Christopher",
      "lastName": "Nolan",
      "nationality": "British-American",
      "birthyear": 1970,
      "directorName": "Christopher Nolan"
    }
  ]
}
```

Duplicate key: firstName and lastName. Duplicate requests return 409.

## Genres

### List genres

GET `/api/genres`

Returns an array of records.

### Get a single genre

GET `/api/genres/:id`

Example: `GET /api/genres/genre1`. Returns the record or 404.

### Create a genre

POST `/api/genres`

Requires authentication. Returns 201 with a success message and the created record, including its generated ID.

Request fields (JSON):

- `genreName` — String — Required
- `description` — String — Required

Example:

```http
POST /api/genres
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "genreName": "Science Fiction",
  "description": "Stories exploring science and imagined technology."
}
```

### Replace a genre

PUT `/api/genres/:id`

Requires authentication and the full required field set listed above. Returns 200.

```http
PUT /api/genres/genre1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "genreName": "Science Fiction",
  "description": "Stories exploring science and imagined technology."
}
```

### Update a genre

PATCH `/api/genres/:id`

Requires authentication. Supply only fields to change; returns 200.

```http
PATCH /api/genres/genre1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "description": "Stories about science and future technology."
}
```

### Delete a genre

DELETE `/api/genres/:id`

Requires authentication. Leave the body empty. Returns 200 on success.

```http
DELETE /api/genres/genre1
Authorization: Bearer <YOUR TOKEN>
```

### Bulk create genres

POST `/api/genres/bulk`

Requires authentication. Send 1–450 records in a `records` array. Each item follows the creation schema. Returns 201 with `message`, `count` and the created records.

```http
POST /api/genres/bulk
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "records": [
    {
      "genreName": "Science Fiction",
      "description": "Stories exploring science and imagined technology."
    }
  ]
}
```

Duplicate key: genreName. Duplicate requests return 409.

## MovieActors

### List movieActors

GET `/api/movieActors`

Returns an array of records.

### Get a single movie actor

GET `/api/movieActors/:id`

Example: `GET /api/movieActors/movieActor1`. Returns the record or 404.

### Create a movie actor

POST `/api/movieActors`

Requires authentication. Returns 201 with a success message and the created record, including its generated ID.

Request fields (JSON):

- `movieId` — String — Required
- `actorId` — String — Required
- `characterName` — String — Required

Example:

```http
POST /api/movieActors
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "movieId": "movie1",
  "actorId": "actor1",
  "characterName": "Joseph Cooper"
}
```

### Replace a movie actor

PUT `/api/movieActors/:id`

Requires authentication and the full required field set listed above. Returns 200.

```http
PUT /api/movieActors/movieActor1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "movieId": "movie1",
  "actorId": "actor1",
  "characterName": "Joseph Cooper"
}
```

### Update a movie actor

PATCH `/api/movieActors/:id`

Requires authentication. Supply only fields to change; returns 200.

```http
PATCH /api/movieActors/movieActor1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "characterName": "Cooper"
}
```

### Delete a movie actor

DELETE `/api/movieActors/:id`

Requires authentication. Leave the body empty. Returns 200 on success.

```http
DELETE /api/movieActors/movieActor1
Authorization: Bearer <YOUR TOKEN>
```

### Bulk create movieActors

POST `/api/movieActors/bulk`

Requires authentication. Send 1–450 records in a `records` array. Each item follows the creation schema. Returns 201 with `message`, `count` and the created records.

```http
POST /api/movieActors/bulk
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "records": [
    {
      "movieId": "movie1",
      "actorId": "actor1",
      "characterName": "Joseph Cooper"
    }
  ]
}
```

Duplicate key: movieId and actorId. Duplicate requests return 409.

## Reviews

### List reviews

GET `/api/reviews`

Returns an array of records.

### Get a single review

GET `/api/reviews/:id`

Example: `GET /api/reviews/review1`. Returns the record or 404.

### Create a review

POST `/api/reviews`

Requires authentication. Returns 201 with a success message and the created record, including its generated ID.

Request fields (JSON):

- `movieId` — String — Required
- `reviewerName` — String — Required
- `rating` — Number — Required
- `comment` — String — Required
- `reviewDate` — String — Required

Example:

```http
POST /api/reviews
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "movieId": "movie1",
  "reviewerName": "Movie Fan",
  "rating": 9,
  "comment": "A thoughtful science fiction story.",
  "reviewDate": "2026-12-10"
}
```

### Replace a review

PUT `/api/reviews/:id`

Requires authentication and the full required field set listed above. Returns 200.

```http
PUT /api/reviews/review1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "movieId": "movie1",
  "reviewerName": "Movie Fan",
  "rating": 9,
  "comment": "A thoughtful science fiction story.",
  "reviewDate": "2026-12-10"
}
```

### Update a review

PATCH `/api/reviews/:id`

Requires authentication. Supply only fields to change; returns 200.

```http
PATCH /api/reviews/review1
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "rating": 9.5
}
```

### Delete a review

DELETE `/api/reviews/:id`

Requires authentication. Leave the body empty. Returns 200 on success.

```http
DELETE /api/reviews/review1
Authorization: Bearer <YOUR TOKEN>
```

### Bulk create reviews

POST `/api/reviews/bulk`

Requires authentication. Send 1–450 records in a `records` array. Each item follows the creation schema. Returns 201 with `message`, `count` and the created records.

```http
POST /api/reviews/bulk
Authorization: Bearer <YOUR TOKEN>
Content-Type: application/json

{
  "records": [
    {
      "movieId": "movie1",
      "reviewerName": "Movie Fan",
      "rating": 9,
      "comment": "A thoughtful science fiction story.",
      "reviewDate": "2026-12-10"
    }
  ]
}
```

Duplicate key: movieId and authenticated userId. Duplicate requests return 409.

## API Authentication

### Login

POST `/api/auth/login`

Sign in with an existing Firebase email/password account. No Bearer token is needed for login. The server requires `FIREBASE_WEB_API_KEY` in its environment.

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "YOUR_PASSWORD"
}
```

Successful response (200):

```json
{
  "message": "Login successful",
  "accessToken": "YOUR_FIREBASE_ID_TOKEN",
  "refreshToken": "YOUR_REFRESH_TOKEN",
  "expiresIn": "3600"
}
```

Use the returned access token as a Bearer token. Its lifetime is given by `expiresIn` (typically 3600 seconds). Log in again when it expires. In Postman, select an environment and add this post-response script to the login request:

```javascript
if (pm.response.code === 200) {
    pm.environment.set("accessToken", pm.response.json().accessToken);
}
```

Set Authorization to Bearer Token and enter `{{accessToken}}` for protected requests.

### Current user

GET `/api/auth/me`

Requires authentication. Returns the authenticated user's UID, email, name and email verification status inside `user`.

## Document IDs and relationships

| Collection | Example ID |
|---|---|
| movies | `movie1` |
| actors | `actor1` |
| directors | `director1` |
| genres | `genre1` |
| movieActors | `movieActor1` |
| reviews | `review1` |

IDs are generated by the API. The examples are illustrative, not verified live database records. Create or retrieve genres and directors first, then create the movie and actors. Use their returned IDs when creating movie actor links and reviews. Replace the illustrative poster URL with a valid image URL. Creating an actor alone does not link that actor to a movie.

The API stores relationship fields but does not establish that referenced documents exist in the inspected controllers. Verify references before sending requests. Existing legacy IDs or duplicates are not automatically migrated. Duplicate checks normalize case and whitespace. Field types above describe intended payloads; the controllers primarily check field presence and allowed names rather than enforcing every type or range.

## Possible errors

| Status | Meaning |
|---|---|
| 200 | Successful read, update, delete or login |
| 201 | Created |
| 400 | Missing fields, unknown fields or invalid request body |
| 401 | Missing/invalid token or invalid login credentials |
| 403 | Ownership restriction or disabled account |
| 404 | Record not found |
| 409 | Duplicate record |
| 429 | Too many login attempts |
| 500 | Server or configuration error |
| 502 | Firebase authentication service error |

Example duplicate response:

```json
{"message":"Movie already exists."}
```

## Verification note

Based on the routes, controllers and duplicate validation service in `RASCA_REST_API_DUPLICATES_FIXED(1).zip`. Examples are not live-tested. The API source and database were not modified. Documentation layout inspired by [Simple Books API](https://github.com/vdespa/introduction-to-postman-course/blob/main/simple-books-api.md).
