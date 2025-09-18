import { author } from '../models/Author.js';

class AuthorController
{
    static async listAuthors (req, res)
    {
        try
        {
            const authorList =  await author.find({});
            res.status(200).json(authorList);
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Fail in request :(`})
        }
    };

    static async listAuthorById (req, res)
    {
        try
        {
            const id = req.params.id;
            const authorFound =  await author.findById(id);
            res.status(200).json(authorFound);
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Fail in author request :(`})
        }
    };

    static async registerAuthor (req, res)
    {
        try
        {
            const newAuthor =  await author.create(req.body);
            res.status(201).json({ message: "Registered Successfully!", author: newAuthor });
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Server failed to register the author :(`})
        }
    };

    static async updateAuthor (req, res)
    {
        try
        {
            const id = req.params.id;
            await author.findByIdAndUpdate(id, req.body);
            res.status(200).json( { message: "Author updated successfully!" } );
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Failed to update the author :(`})
        }
    };

    static async deleteAuthor (req, res)
    {
        try
        {
            const id = req.params.id;
            const deletedAuthor = await author.findByIdAndDelete(id);
            res.status(200).json( { message: `Author deleted: ${deletedAuthor.title}` } );
        } catch (err)
        {
            res.status(500).json({message: `${err.message} - Failed to delete the author :(`})
        }
    };
}

export default AuthorController;