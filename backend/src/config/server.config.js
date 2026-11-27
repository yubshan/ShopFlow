require('dotenv').config();

module.exports = {
    PORT : process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    FILEBASE_BUCKET: process.env.FILEBASE_BUCKET,
    FILEBASE_KEY: process.env.FILEBASE_KEY,
    FILEBASE_SECRET: process.env.FILEBASE_SECRET
    
}