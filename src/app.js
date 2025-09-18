import express from 'express';
import conectDatabase from './config/dbConnect.js';
import routes from './routes/index.js'
 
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