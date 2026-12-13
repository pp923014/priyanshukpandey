import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 2000
    },

    status: {
        type: String,
        enum: ['visible', 'hidden'],
        default: 'visible'
    }
}, {
    timestamps: true
});

// Fetch comments of a post efficiently
commentSchema.index({
    post: 1,
    status: 1,
    createdAt: -1
});

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;