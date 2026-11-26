const cookieParser = require('cookie-parser');
const express = require('express');
const errorHandler = require('./shared/middleware/errorHandler.middleware');
const apiRouter = require('./shared/routes');


const app = express();


app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.text());


//cors

//cookie 
app.use(cookieParser());


//routes
app.use('/api', apiRouter);

// error handler
app.use(errorHandler);

module.exports = app;

