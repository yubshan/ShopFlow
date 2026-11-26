const express = require('express');
const healthCheck = require('../../../modules/Health/controller');

const v1Router = express.Router();


//routes 

//health
v1Router.get('/health',healthCheck );

//product


//order 


//customer

module.exports = v1Router;