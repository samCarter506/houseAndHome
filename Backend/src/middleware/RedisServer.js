const { createClient } = require("redis");
const env =require('../config/envFile')

// ======================================================
// REDIS CONFIGURATION
// ======================================================

const REDIS_HOST =
    env.REDIS_HOST || "127.0.0.1";

const REDIS_PORT =
    env.REDIS_PORT || 6379;

// ======================================================
// REDIS CLIENTS
// ======================================================
  
// ------------------------------------------------------
// DB 0 - USERS
// ------------------------------------------------------

const userClient = createClient({
    url: `redis://${REDIS_HOST}:${REDIS_PORT}/0`
});


// ------------------------------------------------------
// DB 1 - QUESTIONNAIRES
// Templates / Sections / Questions
// ------------------------------------------------------

const questionnaireClient = createClient({
    url: `redis://${REDIS_HOST}:${REDIS_PORT}/1`
});


// ------------------------------------------------------
// DB 2 - APPLICATIONS
// ------------------------------------------------------

const applicationClient = createClient({
    url: `redis://${REDIS_HOST}:${REDIS_PORT}/2`
});


// ------------------------------------------------------
// DB 3 - HOUSE PLANS
// ------------------------------------------------------

const housePlanClient = createClient({
    url: `redis://${REDIS_HOST}:${REDIS_PORT}/3`
});


// ======================================================
// ERROR HANDLING
// ======================================================

userClient.on("error", (err) => {
    console.error(
        "Redis DB0 Error:",
        err
    );
});

questionnaireClient.on("error", (err) => {
    console.error(
        "Redis DB1 Error:",
        err
    );
});

applicationClient.on("error", (err) => {
    console.error(
        "Redis DB2 Error:",
        err
    );
});

housePlanClient.on("error", (err) => {
    console.error(
        "Redis DB3 Error:",
        err
    );
});


// ======================================================
// CONNECT REDIS
// ======================================================

const connectRedis = async () => {

    try {

        await Promise.all([

            userClient.connect(),

            questionnaireClient.connect(),

            applicationClient.connect(),

            housePlanClient.connect()

        ]);

        console.log(
            "Redis DB0 Connected - Users"
        );

        console.log(
            "Redis DB1 Connected - Questionnaires"
        );

        console.log(
            "Redis DB2 Connected - Applications"
        );

        console.log(
            "Redis DB3 Connected - HousePlans"
        );

    } catch (error) {

        console.error(
            "Redis connection error:",
            error
        );

        process.exit(1);

    }

};

//======================================================
//Stripe
//======================================================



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
