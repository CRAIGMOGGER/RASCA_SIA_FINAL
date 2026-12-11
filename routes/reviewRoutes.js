const express = require('express');
const router = express.Router();
const requireFirebaseAuth = require('../middleware/requireFirebaseAuth');
const reviewController = require('../controllers/reviewController');

// POST - Create multiple reviews in one atomic request
// GET requests remain public; all write operations require Firebase authentication.
router.use((req, res, next) => req.method === 'GET' ? next() : requireFirebaseAuth(req, res, next));
router.post('/bulk', reviewController.createBulkReviews);

// GET - Retrieve all reviews
router.get('/', reviewController.getAllReviews);

// GET - Retrieve a review by ID
router.get('/:id', reviewController.getReviewById);

// POST - Create a new review
router.post('/', reviewController.createReview);

// PUT - Update a review
router.put('/:id', reviewController.updateReview);

// PATCH - Update selected fields
router.patch('/:id', reviewController.patchReview);

// DELETE - Delete a review
router.delete('/:id', reviewController.deleteReview);

module.exports = router;
