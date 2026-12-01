import express from "express";
import { createNote, deleteNote, getNotes, getNotesById, updateNote } from "../controllers/note.controller.js";

const router = express.Router();

router.post("/", createNote);
router.get("/", getNotes);
router.get("/:id", getNotesById);
router.patch("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;