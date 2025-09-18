import book from '../models/Book.js';
import { author } from '../models/Author.js'

class BookController
{
    static async listBooks (req, res)
    {
        try
        {
            const booksList =  await book.find({});
            res.status(200).json(booksList);
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Fail in request :(`})
        }
    };

    static async listBookById (req, res)
    {
        try
        {
            const id = req.params.id;
            const bookFound =  await book.findById(id);
            res.status(200).json(bookFound);
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Fail in book request :(`})
        }
    };

    static async registerBook (req, res)
    {
        const newBook =  req.body;
        try
        {
            const foundAuthor = await author.findById(newBook.author);
            const completeBook = { ...newBook, author : { ...foundAuthor._doc } };
            const createdBook = await book.create(completeBook);

            res.status(201).json({ message: "Registered Successfully!", book: createdBook });
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Server failed to register the book :(`})
        }
    };

    static async updateBook (req, res)
    {
        try
        {
            const id = req.params.id;
            await book.findByIdAndUpdate(id, req.body);
            res.status(200).json( { message: "Book updated!" } );
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Failed to update the book :(`})
        }
    };

    static async deleteBook (req, res)
    {
        try
        {
            const id = req.params.id;
            const deletedBook = await book.findByIdAndDelete(id);
            res.status(200).json( { message: `Book deleted: ${deletedBook.title}` } );
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Failed to delete the book :(`})
        }
    };

    static async listBooksByEditor (req, res)
    {
        const editor = req.query.editor;
        try
        {
            const booksByEditor = await book.find( {editor : editor}); // or  const booksByEditor = await book.find({editor});
            res.status(200).json(booksByEditor);
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Failed to search :(`})
        }
    };
}

export default BookController;