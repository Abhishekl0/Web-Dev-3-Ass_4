const { ObjectId } = require("mongodb");

const getNotesCollection = () => {
    const db = require("../config/db").getDB();
    return db.collection("notes");
};

const createNote = async (noteData) => {

    const note = {
        title: noteData.title,
        content: noteData.content,
        owner: new ObjectId(noteData.owner),
        createdAt: new Date(),
        updatedAt: new Date()
    };

    const result = await getNotesCollection().insertOne(note);

    return {
        ...note,
        _id: result.insertedId
    };
};

const getAllNotes = async (userId) => {

    return await getNotesCollection()
        .find({
            owner: new ObjectId(userId)
        })
        .sort({ createdAt: -1 })
        .toArray();
};

const getNoteById = async (id, userId) => {

    if (!ObjectId.isValid(id)) {
        return null;
    }

    return await getNotesCollection().findOne({
        _id: new ObjectId(id),
        owner: new ObjectId(userId)
    });
};

const updateNote = async (id, userId, data) => {

    if (!ObjectId.isValid(id)) {
        return null;
    }

    const result = await getNotesCollection().findOneAndUpdate(
        {
            _id: new ObjectId(id),
            owner: new ObjectId(userId)
        },
        {
            $set: {
                ...data,
                updatedAt: new Date()
            }
        },
        {
            returnDocument: "after"
        }
    );

    return result;
};

const deleteNote = async (id, userId) => {

    if (!ObjectId.isValid(id)) {
        return null;
    }

    return await getNotesCollection().findOneAndDelete({
        _id: new ObjectId(id),
        owner: new ObjectId(userId)
    });
};

module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};