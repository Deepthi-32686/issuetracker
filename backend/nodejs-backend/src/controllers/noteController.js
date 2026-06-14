const PrivateNote = require('../models/PrivateNote');

// Get notes for a specific issue
exports.getNotesByIssue = async (req, res) => {
    try {
        const { issueId } = req.params;
        const notes = await PrivateNote.find({ issueId }).sort({ createdAt: -1 });
        res.json(notes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Add a new private note to an issue
exports.addNote = async (req, res) => {
    try {
        const { issueId } = req.params;
        const { authorId, content } = req.body;

        const newNote = new PrivateNote({
            issueId,
            authorId,
            content
        });

        const note = await newNote.save();
        res.json(note);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete a note
exports.deleteNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        const note = await PrivateNote.findById(noteId);

        if (!note) {
            return res.status(404).json({ msg: 'Note not found' });
        }

        await note.deleteOne();
        res.json({ msg: 'Note removed' });
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Note not found' });
        }
        res.status(500).send('Server Error');
    }
};

// Update a note
exports.updateNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        const { content } = req.body;
        
        const note = await PrivateNote.findById(noteId);
        if (!note) {
            return res.status(404).json({ msg: 'Note not found' });
        }
        
        note.content = content;
        note.updatedAt = Date.now();
        await note.save();
        res.json(note);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Note not found' });
        }
        res.status(500).send('Server Error');
    }
};
