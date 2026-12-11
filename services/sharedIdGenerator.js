const { assertUnique } = require('./duplicateValidation');
const db = require('../configuration/firebaseConfig');
const COUNTER_COLLECTION = '_idCounters';

const normalizeAvailable = (values) => [...new Set(
    (Array.isArray(values) ? values : [])
        .map(Number)
        .filter((number) => Number.isInteger(number) && number > 0)
)].sort((a, b) => a - b);

const idPattern = (prefix) => new RegExp(`^${prefix}(\\d+)$`);

const findUsedNumbers = (snapshot, prefix, excludedId = null) => {
    const used = new Set();
    const pattern = idPattern(prefix);
    for (const document of snapshot.docs) {
        if (document.id === excludedId) continue;
        const match = document.id.match(pattern);
        if (match) used.add(Number(match[1]));
    }
    return used;
};

// Rebuild the reusable pool from the counter's high-water mark and the actual
// collection contents. Both the website and API use the same _idCounters docs.
const getAllocationState = (counterData, existingSnapshot, prefix) => {
    const used = findUsedNumbers(existingSnapshot, prefix);
    const storedNext = Number(counterData.nextNumber || counterData.value || 1);
    const maxUsed = used.size ? Math.max(...used) : 0;
    const nextNumber = Math.max(Number.isInteger(storedNext) && storedNext > 0 ? storedNext : 1, maxUsed + 1);
    const available = normalizeAvailable(counterData.available);
    for (let number = 1; number < nextNumber; number += 1) {
        if (!used.has(number)) available.push(number);
    }
    return { used, nextNumber, available: normalizeAvailable(available) };
};

const formatGeneratedId = (prefix, number, padLength = 3) => `${prefix}${padLength > 0 ? String(number).padStart(padLength, '0') : number}`;

const createRecordWithGeneratedId = async ({ collection, prefix, idField, record, padLength = 3 }) => {
    return db.runTransaction(async (transaction) => {
        const collectionRef = db.collection(collection);
        const counterRef = db.collection(COUNTER_COLLECTION).doc(prefix);
        const counterSnapshot = await transaction.get(counterRef);
        const counterData = counterSnapshot.exists ? counterSnapshot.data() : {};
        const existingSnapshot = await transaction.get(collectionRef);
        assertUnique(collection, existingSnapshot, [record]);
        const state = getAllocationState(counterData, existingSnapshot, prefix);
        let nextNumber = state.nextNumber;
        const available = [...state.available];
        let candidate;
        do {
            candidate = available.length ? available.shift() : nextNumber++;
        } while (state.used.has(candidate));

        const generatedId = formatGeneratedId(prefix, candidate, padLength);
        const recordRef = collectionRef.doc(generatedId);
        const createdRecord = { ...record, [idField]: generatedId };
        transaction.set(counterRef, {
            initialized: true,
            nextNumber,
            available,
            revision: Number(counterData.revision || 0) + 1,
        });
        transaction.set(recordRef, createdRecord);
        return { id: generatedId, record: createdRecord };
    });
};

const deleteRecordAndReleaseId = async ({ collection, prefix, idField, id, padLength = 3, ownerUid }) => {
    const collectionRef = db.collection(collection);
    const recordRef = collectionRef.doc(id);
    const counterRef = db.collection(COUNTER_COLLECTION).doc(prefix);

    return db.runTransaction(async (transaction) => {
        const [counterSnapshot, recordSnapshot, existingSnapshot] = await Promise.all([
            transaction.get(counterRef),
            transaction.get(recordRef),
            transaction.get(collectionRef),
        ]);
        if (!recordSnapshot.exists) return null;
        if (ownerUid !== undefined && recordSnapshot.data().userId !== ownerUid) return false;

        const counterData = counterSnapshot.exists ? counterSnapshot.data() : {};
        const used = findUsedNumbers(existingSnapshot, prefix, id);
        const storedNext = Number(counterData.nextNumber || counterData.value || 1);
        const match = String(id).match(idPattern(prefix));
        const deletedNumber = match ? Number(match[1]) : 0;
        const maxUsed = used.size ? Math.max(...used) : 0;
        const nextNumber = Math.max(Number.isInteger(storedNext) && storedNext > 0 ? storedNext : 1, maxUsed + 1, deletedNumber);
        const available = normalizeAvailable(counterData.available);
        for (let number = 1; number < nextNumber; number += 1) {
            if (!used.has(number)) available.push(number);
        }

        transaction.set(counterRef, {
            initialized: true,
            nextNumber,
            available: normalizeAvailable(available),
            revision: Number(counterData.revision || 0) + 1,
        });
        transaction.delete(recordRef);
        return { ...recordSnapshot.data(), id: recordSnapshot.id, [idField]: recordSnapshot.id };
    });
};

// Bulk creates use this same allocator, so Postman batch requests also consume
// the lowest available IDs and cannot bypass IDs released by website deletes.
const createManyRecordsWithGeneratedIds = async ({ collection, prefix, idField, records, padLength = 3 }) => {
    if (!Array.isArray(records) || records.length === 0) {
        throw new Error('records must be a non-empty array');
    }
    if (records.length > 450) {
        throw new Error('A maximum of 450 records can be uploaded per request');
    }

    return db.runTransaction(async (transaction) => {
        const collectionRef = db.collection(collection);
        const counterRef = db.collection(COUNTER_COLLECTION).doc(prefix);
        const counterSnapshot = await transaction.get(counterRef);
        const counterData = counterSnapshot.exists ? counterSnapshot.data() : {};
        const existingSnapshot = await transaction.get(collectionRef);
        assertUnique(collection, existingSnapshot, records);
        const state = getAllocationState(counterData, existingSnapshot, prefix);
        const used = new Set(state.used);
        let nextNumber = state.nextNumber;
        const available = [...state.available];
        const allocations = [];

        for (const record of records) {
            let candidate;
            do {
                candidate = available.length ? available.shift() : nextNumber++;
            } while (used.has(candidate));
            used.add(candidate);
            const generatedId = formatGeneratedId(prefix, candidate, padLength);
            allocations.push({
                ref: collectionRef.doc(generatedId),
                id: generatedId,
                data: { ...record, [idField]: generatedId },
            });
        }

        for (const allocation of allocations) {
            transaction.set(allocation.ref, allocation.data);
        }
        transaction.set(counterRef, {
            initialized: true,
            nextNumber,
            available: normalizeAvailable(available),
            revision: Number(counterData.revision || 0) + 1,
        });
        return allocations.map(({ id, data }) => ({ id, record: data }));
    });
};

module.exports = { createRecordWithGeneratedId, createManyRecordsWithGeneratedIds, deleteRecordAndReleaseId };
