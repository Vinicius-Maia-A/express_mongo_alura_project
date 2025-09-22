import { book, author } from '../models/index.js';
import NotFound from '../errors/NotFound.js';

class BookController
{
    static async listBooks (req, res, next)
    {
        try
        {
            const booksList =  await book.find({});
            res.status(200).json(booksList);
        } catch (err)
        {
            next(err);
        }
    };

    static async listBookById (req, res, next)
    {
        try
        {
            const id = req.params.id;
            const bookFound =  await book.findById(id);

            if(bookFound)
                res.status(200).json(bookFound);
            else
                next(new NotFound(`Book's ID not found!`));
        } catch (err)
        {
            next(err);
        }
    };

    static async registerBook (req, res, next)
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
            next(err);
        }
    };

    static async updateBook (req, res, next)
    {
        try
        {
            const id = req.params.id;
            const bookFound = await book.findByIdAndUpdate(id, req.body);

            if(bookFound)
                res.status(200).json( { message: "Book updated!" } );
            else
                next(new NotFound(`Book's ID not found!`));

        } catch (err)
        {
            next(err);
        }
    };

    static async deleteBook (req, res, next)
    {
        try
        {
            const id = req.params.id;
            const deletedBook = await book.findByIdAndDelete(id);

            if(deletedBook)
                res.status(200).json( { message: `Book deleted: ${deletedBook.title}` });
            else
                next(new NotFound(`Book's ID not found!`));

        } catch (err)
        {
            next(err);
        }
    };

    static async listBooksByFilter (req, res, next)
    {
        const { editor, title } = req.query;

        const search = {};

        if (editor) search.editor = editor;
        if (title) search.title = title;

        try
        {
            
            const booksByEditor = await book.find(search); // or  const booksByEditor = await book.find({editor});

            if(booksByEditor.length > 0 && editor)
                res.status(200).json(booksByEditor);
            else
                next(new NotFound(`Editor either does not exist in database or has no books registered!`));
                
        } catch (err)
        {
            next(err);
        }
    };
}

export default BookController;