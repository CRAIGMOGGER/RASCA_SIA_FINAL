const { createRecordWithGeneratedId, deleteRecordAndReleaseId } = require('./sharedIdGenerator');

// Match the existing Firestore document IDs: movie1, movie2, movie3, ...
const createMovieWithGeneratedId = (movieData) => createRecordWithGeneratedId({
    collection: 'movies', prefix: 'movie', idField: 'movieId', record: movieData, padLength: 0,
});

const deleteMovieAndReleaseId = (movieId, ownerUid) => deleteRecordAndReleaseId({
    collection: 'movies', prefix: 'movie', idField: 'movieId', id: movieId, padLength: 0, ownerUid,
});

module.exports = { createMovieWithGeneratedId, deleteMovieAndReleaseId };
