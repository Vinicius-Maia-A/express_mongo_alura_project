import NotFound from '../errors/NotFound.js';
import { author } from '../models/Author.js';

class AuthorController
{
    static async listAuthors (req, res, next)
    {
        try
        {
            const authorList =  await author.find({});
            res.status(200).json(authorList);
        } catch (err)
        {
            next(err);
        }
    };

    static async listAuthorById (req, res, next)
    {
        try
        {
            const id = req.params.id;
            const authorFound =  await author.findById(id);
            if(authorFound) 
                res.status(200).json(authorFound);
            else
                next(new NotFound(`Author's ID not found!`));

        } catch (err)
        {
            next(err);
        }
    };

    static async registerAuthor (req, res, next)
    {
        try
        {
            const newAuthor =  await author.create(req.body);
            res.status(201).json({ message: "Registered Successfully!", author: newAuthor });
        } catch (err)
        {
            next(err);
        }
    };

    static async updateAuthor (req, res, next)
    {
        try
        {
            const id = req.params.id;
            const authorFound = await author.findByIdAndUpdate(id, req.body);

            if(authorFound)
                res.status(200).json( { message: "Author updated successfully!" } );
            else
                next(new NotFound(`Author's ID not found!`));

        } catch (err)
        {
            next(err);
        }
    };

    static async deleteAuthor (req, res, next)
    {
        try
        {
            const id = req.params.id;
            const deletedAuthor = await author.findByIdAndDelete(id);

            if(deletedAuthor)
                res.status(200).json( { message: `Author deleted: ${deletedAuthor.title}` } );
            else
                next(new NotFound(`Author's ID not found!`));
     
        } catch (err)
        {
            next(err);
        }
    };
}

export default AuthorController;