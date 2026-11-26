const BaseError = require("./base.error")

class NotImplementedError extends BaseError{
    constructor( functionName ){
        super(
            501, 
            "Not-Implemented Error",
            `${functionName} is not implemented yet!`, 
            details
        )
    }
}

module.exports = NotImplementedError;