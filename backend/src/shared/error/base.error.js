class BaseError extends Error{
    constructor(statusCode, name, message, details){
        super(message);
        this.name = name;
        this.statusCode = statusCode;
        this.details = details;
        
        Error.captureStackTrace(this, this.consturctor);
    }
}

module.exports = BaseError;