const express = require('express');
const router = express.Router();
const requireFirebaseAuth = require('../middleware/requireFirebaseAuth');
const movieActorController = require('../controllers/movieActorController');

// POST - Create multiple movieActors in one atomic request
// GET requests remain public; all write operations require Firebase authentication.
router.use((req, res, next) => req.method === 'GET' ? next() : requireFirebaseAuth(req, res, next));
router.post('/bulk', movieActorController.createBulkMovieActors);

// GET - Retrieve all movieActors
router.get('/', movieActorController.getAllMovieActors);

// GET - Retrieve a movieActor by ID
router.get('/:id', movieActorController.getMovieActorById);

// POST - Create a new movieActor
router.post('/', movieActorController.createMovieActor);

// PUT - Update a movieActor
router.put('/:id', movieActorController.updateMovieActor);

// PATCH - Update selected fields
router.patch('/:id', movieActorController.patchMovieActor);

// DELETE - Delete a movieActor
router.delete('/:id', movieActorController.deleteMovieActor);

module.exports = router;
