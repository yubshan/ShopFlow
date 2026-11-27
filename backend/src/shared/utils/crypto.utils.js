const { randomUUID } = require("node:crypto");

function genRandomUUID(){
    return randomUUID();
}


module.exports = {
    genRandomUUID
}