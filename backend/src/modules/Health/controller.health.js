
const { db } = require('../../prisma/db.ts');

const healthyQuery = db.raw.sql`
    SELECT 1 AS "ok"
`.returnsRow({ ok: 'pg/int4@1' }).build();


async function checkDatabaseHealth() {
    await db.query(healthyQuery);
    return true;
}


function checkMemoryHealth() {
    const memory = process.memoryUsage();

    const memoryPercentage = (memory.heapUsed / memory.heapTotal) * 100;

    if (memoryPercentage > 90) {
        throw new Error('Memory usage is too high');
    }

    return true;
}


// TODO: add check for filebase and rabbit mq latter 


async function checkWithTimeout(name, checkFunction) {
    const startTime = Date.now();

    try {
        const check = checkFunction();

        const timeout = new Promise((resolve, reject) => {
            setTimeout(() => {
                reject(new Error('Health check timed out'));
            }, 3000);
        });

        await Promise.race([check, timeout]);

        return {
            name: name,
            status: 'Healthy',
            latency: Date.now() - startTime
        };

    } catch (error) {
        console.error(name + ' check failed:', error.message);

        return {
            name: name,
            status: 'Unhealthy',
            latency: Date.now() - startTime
        };
    }
}


async function healthCheck(req, res) {
    const startTime = Date.now();

    const databaseResult = await checkWithTimeout(
        'database',
        checkDatabaseHealth
    );

    const memoryResult = await checkWithTimeout(
        'memory',
        checkMemoryHealth
    );

    let isHealthy = true;

    if ( databaseResult.status === 'Unhealthy' || memoryResult.status === 'Unhealthy' ) {
        isHealthy = false;
    }

    return res.status(isHealthy ? 200 : 503).set('Cache-Control', 'no-store')
        .json({
            success: isHealthy,
            message: isHealthy ? 'Service is healthy.' : 'Database or service unavailable.',
            error: isHealthy ? []
                 : [{
                    code: 'SERVICE_UNAVAILABLE',
                    description: 'One or more health checks failed.'
                }],
            data: {
                status: isHealthy ? 'UP' : 'DOWN',
                database: databaseResult.status === 'Healthy' ? 'CONNECTED' : 'DISCONNECTED',
                memory: memoryResult.status === 'Healthy'
                    ? 'HEALTHY'
                    : 'UNHEALTHY',
                timestamp: new Date().toISOString(),
                totalLatency: Date.now() - startTime,
                checks: [
                    databaseResult,
                    memoryResult
                ]
            }
        });
}

module.exports = healthCheck;
