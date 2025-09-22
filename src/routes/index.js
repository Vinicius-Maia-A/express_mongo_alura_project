import express from 'express';
import books from './booksRoutes.js';
import authors from './authorsRoutes.js';
import manipulator404 from '../middlewares/manipulator404.js';
import errorsManipulator from '../middlewares/errorsManipulator.js';

const routes = (app) =>
{
    app.route('/').get((req, res) => res.status(200).send('Node course.js'));
    app.use(express.json(), books, authors);
    app.use(manipulator404);
    app.use(errorsManipulator);

};

export default routes;