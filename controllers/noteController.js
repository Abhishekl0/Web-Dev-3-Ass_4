const {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
} = require("../models/Note");

const appEvents = require("../events/eventEmitter");


// CREATE NOTE
const addNote = async (req, res, next) => {

    try {

        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required"
            });
        }

        const note = await createNote({
            title,
            content,
            owner: req.user.id
        });

        appEvents.emit("noteCreated", note);

        res.status(201).json({
            success: true,
            message: "Note created successfully",
            note
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL NOTES
const getNotes = async (req, res, next) => {

    try {

        const notes = await getAllNotes(req.user.id);

        res.status(200).json({
            success: true,
            count: notes.length,
            notes
        });

    } catch (error) {
        next(error);
    }
};


// GET SINGLE NOTE
const getSingleNote = async (req, res, next) => {

    try {

        const note = await getNoteById(
            req.params.id,
            req.user.id
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.status(200).json({
            success: true,
            note
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE NOTE
const editNote = async (req, res, next) => {

    try {

        const { title, content } = req.body;

        if (
            (title !== undefined && typeof title !== "string") ||
            (content !== undefined && typeof content !== "string") ||
            (!title && !content)
        ) {
            return res.status(400).json({
                success: false,
                message: "Provide a valid title or content"
            });
        }

        const note = await updateNote(
            req.params.id,
            req.user.id,
            {
                ...(title !== undefined && { title }),
                ...(content !== undefined && { content })
            }
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Note updated successfully",
            note
        });

    } catch (error) {
        next(error);
    }
};


// DELETE NOTE
const removeNote = async (req, res, next) => {

    try {

        const note = await deleteNote(
            req.params.id,
            req.user.id
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Note deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    addNote,
    getNotes,
    getSingleNote,
    editNote,
    removeNote
};