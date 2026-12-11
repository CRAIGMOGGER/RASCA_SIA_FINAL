const express = require('express');
const router = express.Router();
const requireFirebaseAuth = require('../middleware/requireFirebaseAuth');
const actorController = require('../controllers/actorController');

// POST - Create multiple actors in one atomic request
// GET requests remain public; all write operations require Firebase authentication.
router.use((req, res, next) => req.method === 'GET' ? next() : requireFirebaseAuth(req, res, next));
router.post('/bulk', actorController.createBulkActors);

// GET - Retrieve all actors
router.get('/', actorController.getAllActors);

// GET - Retrieve a actor by ID
router.get('/:id', actorController.getActorById);

// POST - Create a new actor
router.post('/', actorController.createActor);

// PUT - Update a actor
router.put('/:id', actorController.updateActor);

// PATCH - Update selected fields
router.patch('/:id', actorController.patchActor);

// DELETE - Delete a actor
router.delete('/:id', actorController.deleteActor);

module.exports = router;
