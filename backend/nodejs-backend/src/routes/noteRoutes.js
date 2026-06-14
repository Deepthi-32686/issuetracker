const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');

// @route   GET /api/notes/issue/:issueId
// @desc    Get all private notes for an issue
// @access  Public (in real app, this would be protected)
router.get('/issue/:issueId', noteController.getNotesByIssue);

// @route   POST /api/notes/issue/:issueId
// @desc    Add a private note to an issue
// @access  Public
router.post('/issue/:issueId', noteController.addNote);

// @route   DELETE /api/notes/:noteId
// @desc    Delete a private note
// @access  Public
router.delete('/:noteId', noteController.deleteNote);

// @route   PUT /api/notes/:noteId
// @desc    Update a private note
// @access  Public
router.put('/:noteId', noteController.updateNote);

module.exports = router;
