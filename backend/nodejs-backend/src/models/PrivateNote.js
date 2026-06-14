const mongoose = require('mongoose');

const privateNoteSchema = new mongoose.Schema({
    issueId: {
        type: String,
        required: true,
        index: true
    },
    authorId: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

privateNoteSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('PrivateNote', privateNoteSchema);
