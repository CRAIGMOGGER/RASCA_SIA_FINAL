const fields = {
    movies: ['title', 'releaseYear'],
    actors: ['firstName', 'lastName', 'birthyear'],
    directors: ['firstName', 'lastName'],
    genres: ['genreName'],
    movieActors: ['movieId', 'actorId'],
    reviews: ['movieId', 'userId'],
};
const normalize = (value) => String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
const key = (collection, record) => {
    const values = fields[collection].map(field => normalize(record[field] ?? (field === 'genreName' ? record.name : undefined)));
    return values.every(Boolean) ? JSON.stringify(values) : null;
};
const assertUnique = (collection, snapshot, records, excludedId) => {
    const seen = new Set(snapshot.docs.filter(doc => doc.id !== excludedId).map(doc => key(collection, doc.data())).filter(Boolean));
    for (const record of records) {
        const value = key(collection, record);
        if (value && seen.has(value)) {
            const error = new Error(`${({movies:'Movie',actors:'Actor',directors:'Director',genres:'Genre',movieActors:'Movie actor',reviews:'Review'})[collection]} already exists.`);
            error.code = 'DUPLICATE_RECORD';
            throw error;
        }
        if (value) seen.add(value);
    }
};
module.exports = { assertUnique };
