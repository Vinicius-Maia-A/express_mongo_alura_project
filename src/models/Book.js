import mongoose from 'mongoose';
import { authorScheme } from './Author.js';

const bookSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    title: {
        type: String,
        required: [true, `The Book title is required.`]
    },
    editor:
    {
        type: String,
        requires: [true, "The editor is required."],
        enum: {
            values: ["classics", "classics 2"],
            message: "The editor {VALUE} is not an allowed value."
        }
    },
    price: { type: Number },
    pages:
    {
        type: Number,
        validate: {
            validator: (value) => value >= 10 && value <= 5000,
            message: "The amount of pages should be between 10 and 5000. Provided value: {VALUE}"
        }
    },
    author: authorScheme    
}, {versionKey: false});

const book = mongoose.model("livros", bookSchema);

export default book;