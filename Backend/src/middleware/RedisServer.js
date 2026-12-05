
const { createClient } = require("redis");
const env = require("../config/envFile");

// ======================================================
// REDIS CONFIGURATION
// ======================================================

// In production, REDIS_URL must come from Render.
// Locally, localhost is allowed as a development fallback.
const REDIS_URL =
    env.REDIS_URL ||
    (env.NODE_ENV !== "production"
        ? "redis://127.0.0.1:6379"
        : null);

if (!REDIS_URL) {
    throw new Error(
        "REDIS_URL is missing. Configure it in Render Environment Variables."
    );
}

// Generate a connection URL for a specific logical database.
const getDatabaseUrl = (databaseNumber) => {
    const url = new URL(REDIS_URL);

    url.pathname = `/${databaseNumber}`;

    return url.toString();
};

// ======================================================
// REDIS CLIENTS
// ======================================================

// DB 0 - USERS
const userClient = createClient({
    url: getDatabaseUrl(0)
});

// DB 1 - QUESTIONNAIRES
const questionnaireClient = createClient({
    url: getDatabaseUrl(1)
});

// DB 2 - APPLICATIONS
const applicationClient = createClient({
    url: getDatabaseUrl(2)
});

// DB 3 - HOUSE PLANS
const housePlanClient = createClient({
    url: getDatabaseUrl(3)
});

// ======================================================
// ERROR HANDLING
// ======================================================

userClient.on("error", (err) => {
    console.error("Redis DB0 Error - Users:", err.message);
});

questionnaireClient.on("error", (err) => {
    console.error("Redis DB1 Error - Questionnaires:", err.message);
});

applicationClient.on("error", (err) => {
    console.error("Redis DB2 Error - Applications:", err.message);
});

housePlanClient.on("error", (err) => {
    console.error("Redis DB3 Error - HousePlans:", err.message);
});

// ======================================================
// CONNECT REDIS
// ======================================================

const connectRedis = async () => {
    const clients = [
        {
            client: userClient,
            name: "DB0 - Users"
        },
        {
            client: questionnaireClient,
            name: "DB1 - Questionnaires"
        },
        {
            client: applicationClient,
            name: "DB2 - Applications"
        },
        {
            client: housePlanClient,
            name: "DB3 - HousePlans"
        }
    ];

    try {
        await Promise.all(
            clients.map(async ({ client, name }) => {
                if (!client.isOpen) {
                    await client.connect();
                }

                console.log(`Redis ${name} Connected`);
            })
        );

        console.log("All Redis databases connected successfully.");

    } catch (error) {
        console.error("Redis connection failed:", error.message);

        // Let index.js handle the startup failure.
        throw error;
    }
};

// ======================================================
// EXPORT
// ======================================================

module.exports = {
    userClient,
    questionnaireClient,
    applicationClient,
    housePlanClient,
    connectRedis
};
