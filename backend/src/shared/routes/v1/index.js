const express = require('express');
const healthCheck = require('../../../modules/Health/controller.health');
const productRouter = require('../../../modules/product/routes.product');

const v1Router = express.Router();


//routes 

//health
v1Router.get('/health',healthCheck );

//product
v1Router.get('/products', productRouter);

//order 


//customer

module.exports = v1Router;