import mongoose from 'mongoose';
import { authorScheme } from './Author.js';

const bookSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    title: {
        type: String,
        required: [true, `The Book title is required.`]
    },
    editor: { type: String },
    price: { type: Number },
    pages: { type: Number },
    author: authorScheme    
}, {versionKey: false});

const book = mongoose.model("livros", bookSchema);

export default book;