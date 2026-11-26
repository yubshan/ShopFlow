const http = require('http');
const app = require('./index.js');
const logger = require('./shared/utils/logger.utils.js');
const { NODE_ENV, PORT } = require('./config/server.config');

const server = http.createServer(app);

async function start(){
    logger.info("Starting server....");
    logger.info(`Environment: ${NODE_ENV}`);
    logger.info(`PORT: ${PORT}`);

    // database connection if needed.

    //server listining
    server.listen(PORT, ()=>{
        logger.info(`Server running on http://localhost:${PORT}`)
    });
};

// gracefully shutdown
let shuttingDown = false;

async function shutdown(signal) {
    if(shuttingDown) return;

    shuttingDown = true;

    logger.info(`${signal} recieved, shutting down...`);

    const forceExit = setTimeout(() => {
        logger.warn('Forced exit after 10s timeout.');
        process.exit(1);
    }, 10000);
    forceExit.unref();
   
    server.close(async() =>{
        logger.info('HTTP server closed.');
        // disconnect database if required.
        logger.info('Shutdown complete.');
        process.exit(0);
    })
}

process.on("SIGTERM", ()=> shutdown('SIGTERM'));
process.on("SIGINT", ()=>shutdown('SIGINT'));

//server level error 
server.on('error', (err)=>{
    logger.error("Server error: ", err);
    process.exit(1);
});

//unhandled promise rejection 
process.on("unhandledRejection", (reason)=>{
    logger.error("Unhandled promise rejection:", reason);
    shutdown("unhandledRejection");
})


start().catch((err) => {
  logger.error("Failed to start server:", err);
  process.exit(1);
});