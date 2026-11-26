const winston = require('winston');
const { NODE_ENV } = require('../../config/server.config');
const {combine, colorize, timestamp, printf, errors} = winston.format;

const levels = {
    error: 0, 
    warn: 1, 
    success: 2, 
    info: 3, 
    debug: 4
};

const colors = {
    error: 'red', 
    warn: 'yellow', 
    success: 'green', 
    info: 'blue', 
    debug: 'magenta'
};

winston.addColors(colors);

const upperCase = winston.format((info) =>{
    info.level = info.level.toUpperCase();
    return info;
})

const logFormat = combine(
    upperCase(),
    colorize({level: true}),
    timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
    errors({stack: true}),
    printf(({timestamp, level, message, stack}) =>{
        return stack ? `[${timestamp}] ${level}: ${stack}` : `[${timestamp}] ${level}: ${message}`
    })
);



const logger = winston.createLogger({
    levels, 
    level : NODE_ENV == 'production' ? 'info' : 'debug',
    format: logFormat, 
    transports: [new winston.transports.Console()]
});

module.exports = logger;