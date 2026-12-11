const express = require('express');
const router = express.Router();
const requireFirebaseAuth = require('../middleware/requireFirebaseAuth');
const directorController = require('../controllers/directorController');

// POST - Create multiple directors in one atomic request
// GET requests remain public; all write operations require Firebase authentication.
router.use((req, res, next) => req.method === 'GET' ? next() : requireFirebaseAuth(req, res, next));
router.post('/bulk', directorController.createBulkDirectors);

// GET - Retrieve all directors
router.get('/', directorController.getAllDirectors);

// GET - Retrieve a director by ID
router.get('/:id', directorController.getDirectorById);

// POST - Create a new director
router.post('/', directorController.createDirector);

// PUT - Update a director
router.put('/:id', directorController.updateDirector);

// PATCH - Update selected fields
router.patch('/:id', directorController.patchDirector);

// DELETE - Delete a director
router.delete('/:id', directorController.deleteDirector);

module.exports = router;
