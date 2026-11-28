
const BadRequestError = require("../error/BadRequest.error");
const logger = require("../utils/logger.utils");

function validate(schema, source = "body") {

    return function middleware(req, res, next) {

        const result = schema.safeParse(req[source]);

        if (!result.success) {

            const errorDetails = result.error.issues.map((error) => ({
                code: error.code.toUpperCase(),
                description: error.message,
                path: error.path
            }));

            logger.warn({
                summary: "Failed, validation",
                message: `Validation Failed for ${req.method} ${req.originalUrl} -> Errors: ${JSON.stringify(errorDetails)}`
            });

            return next(
                new BadRequestError(
                    400,
                    "Validation Failed",
                    errorDetails
                )
            );
        }
        req[source] = result.data;

        return next();
    };
}

module.exports = validate;
