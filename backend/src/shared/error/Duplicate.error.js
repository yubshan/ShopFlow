const BaseError = require("./base.error")

class DuplicateError extends BaseError{
    constructor(message, details){
        super(
            409, 
            "Duplicate-entry Error",
            message, 
            details
        )
    }
}

module.exports = DuplicateError;