import Note from "../models/Note.js";

export async function createNote(req, res) {
    try {
        const { title, content, tags } = req.body;

        const note = await Note.create({
            title,
            content,
            tags
        });

        return res.status(201).json(note);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ error: error.message });
        }

        console.error("createNote failed:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

export async function getNotes(req, res) {
    try {
        const notes = await Note.find()
        .sort({ createdAt: -1 });

        return res.status(200).json(notes);
    } catch (error) {
        console.error("getNotes failed:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}


export async function getNotesById(req, res) {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);

        if(!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        return res.status(200).json(note);
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ error: "Invalid note id" });
        }
        
        console.error("getNotesById failed:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}


export async function updateNote(req, res) {
    try {
        const { id } = req.params;
        const { title, content, tags } = req.body ?? {};

        const updates = {};
        if (title !== undefined) updates.title = title;
        if (content !== undefined) updates.content = content;
        if (tags !== undefined) updates.tags = tags;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: "No valid fields to update" });
        }

        const note = await Note.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true
        });

        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        return res.status(200).json(note);
    } catch (error) {
        if (error.name === "CastError" || error.name === "ValidationError") {
            return res.status(400).json({ error: error.message });
        }

        console.error("updateNote failed:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

export async function deleteNote(req, res) {
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);

        if (!note) {
            return res.status(404).json({ error: "Note not found" });
        }

        return res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ error: "Invalid note id" });
        }

        console.error("deleteNote failed:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}