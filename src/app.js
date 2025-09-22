import express from 'express';
import conectDatabase from './config/dbConnect.js';
import routes from './routes/index.js'
import manipulator404 from './middlewares/manipulator404.js';

const connection = await conectDatabase();

connection.on("error", (err) => {
    console.error("Conection error: ", err);
})

connection.once("open", () => {
    console.log("Successfully connected to the database.");
})

const app = express(); //create server
routes(app);


export default app;