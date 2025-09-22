import IncorrectRequest from "./IncorrectRequest.js";

class ValidationError extends IncorrectRequest
{
    constructor(err)
    {
        const errorMessage = Object.values(err.errors)
        .map((error) => error.message)
        .join('; ');
        
        super(`the follow errors were found: ${errorMessage}`);
    }
}

export default ValidationError;