import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },

    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    content: {
        type: String,
        required: true
    },

    excerpt: {
        type: String,
        maxlength: 300
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    coverImage: {
        type: String,
        default: null
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft'
    },

    publishedAt: {
        type: Date,
        default: null
    },

    likeCount: {
        type: Number,
        default: 0,
        min: 0
    },

    commentCount: {
        type: Number,
        default: 0,
        min: 0
    }
}, {
    timestamps: true
});

postSchema.index({ status: 1, publishedAt: -1 });

const Post = mongoose.model('Post', postSchema);

export default Post;