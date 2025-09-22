import mongoose from "mongoose";
import BaseError from "../errors/baseError.js";
import IncorrectRequest from "../errors/IncorrectRequest.js";
import ValidationError from "../errors/ValidationError.js";
import NotFound from "../errors/NotFound.js";

export default function errorsManipulator(err, req, res, next)
{
    // console.log(err);

    if (err instanceof mongoose.Error.CastError) {
        new IncorrectRequest().sendRes(res);
    } else if (err instanceof mongoose.Error.ValidationError) {
        new ValidationError(err).sendRes(res);
    } else if(err instanceof NotFound) {
        err.sendRes(res);
    } else {
        console.log(`type of error: ${typeof err}`);
        new BaseError().sendRes(res);
    }
}