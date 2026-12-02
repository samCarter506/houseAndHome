const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);
const express = require("express");
const session = require("client-sessions");
const mongoose = require("mongoose");
const cors = require("cors");
const env = require('./config/envFile')

const {connectRedis} = require("./middleware/RedisServer");
const PaymentController = require("./Controllers/PaymentController");

// =====================================================
// EXPRESS
// =====================================================

const app = express();
const PORT = env.PORT || 9000;
const DB_URL = env.MONGODB_URI;



// =====================================================
// ENVIRONMENT VALIDATION
// =====================================================


if(env.NODE_ENV ==="production")
{
   app.use(express.static(path.join(__dirname,"../Portal/dist")))

   app.get("/{*any}",(req,res)=>{
    res.sendFile(path.join(__dirname,"../Portal","dist","index.html"))
   })
}

if (!env.SESSION_KEY) {
    throw new Error(
        "SESSION_KEY is missing from .env"
    );
}

if (!env.JWT_SECRET) {
    throw new Error(
        "JWT_SECRET is missing from .env"
    );
}

if (!DB_URL) {
    throw new Error(
        "MONGODB_URI is missing from .env"
    );
}

// =====================================================
// CORS
// =====================================================

const allowedOrigins = [env.FrontendURL];

app.use(
    cors({
        origin: function (
            origin,
            callback
        ) {

            if (!origin) {
                return callback(
                    null,
                    true
                );
            }

            if (allowedOrigins.includes(origin )) {
                return callback(
                    null,
                    true
                );
            }

            return callback(
                new Error(
                    "Not allowed by CORS"
                )
            );

        },

        credentials: true

    })
);

// =====================================================
// STRIPE WEBHOOK
// MUST COME BEFORE express.json()
// =====================================================

app.post(
    "/api/payment/webhook",
    express.raw({ type: "application/json" }),
    (req, res, next) => {
        console.log("STRIPE WEBHOOK ROUTE REACHED");
        next();
    },
    PaymentController.StripeWebhook
);

// =====================================================
// BODY PARSING
// =====================================================
app.use(express.json({
    limit: "10mb" 
}));  
app.use(express.urlencoded({
    extended: true,
    limit: "10mb"
}));


// =====================================================
// SESSION
// =====================================================

app.use(
    session({

        cookieName: "session",

        secret: env.SESSION_KEY,

        duration:Number(env.SESSION_TIMEOUT_MIN ||20) * 60 * 1000,

        activeDuration: 5 * 60 * 1000,

        httpOnly: true,

        secure: false,

        ephemeral: true

    })
);


// =====================================================
// ROUTES
// =====================================================

const users = require("./Routes/UsersRouter");
const roles = require("./Routes/UserGroupsRouter");
const account = require("./Routes/AccountRouter");
const application = require("./Routes/ApplicationRouter");
const housePlan = require("./Routes/HousePlanRouter");
const template = require("./Routes/QuestionnaireTemplateRoutes");
const sections = require("./Routes/QuestionnaireSectionRoutes");
const questions = require("./Routes/QuestionRoutes");
const responses = require("./Routes/QuestionnaireResponseRoutes");
const paymentFeeAdmin =require("./Routes/PaymentFeeAdminRoutes");
const clientPaymentFeeRoutes = require("./Routes/ClientPaymentFeeRoutes");
const Payment = require("./Routes/PaymentRouter");
const stats = require("./Routes/StatsRouter");
const reports = require("./Routes/ReportRouter");
const path = require("path");

// =====================================================
// QUESTIONNAIRE ROUTES
// =====================================================

app.use("/api/questionnaire/templates",template);
app.use("/api/questionnaire/sections",sections);
app.use("/api/questionnaire/questions",questions);
app.use("/api/questionnaire/responses",responses);
app.use("/api/questionnaire",application);
app.use("/api/stats", stats);
app.use("/api/reports", reports);
// =====================================================
// PAYMENT FEE ROUTES
// =====================================================

app.use("/api/payment-fees",paymentFeeAdmin);
app.use("/api/client/payment-fees",clientPaymentFeeRoutes);

// =====================================================
// PAYMENT ROUTES
// =====================================================

app.use("/api/payment",Payment);

// =====================================================
// USER ROUTES
// =====================================================

app.use("/api/users",users);
app.use("/api/roles",roles);
app.use("/api/account",account);

// =====================================================
// HOUSE PLAN ROUTES
// =====================================================

app.use("/api/houseplan",housePlan);

// =====================================================
// MONGODB EVENTS
// =====================================================

mongoose.connection.on("connected",() => {
    console.log("MongoDB Connected");
});

mongoose.connection.on("disconnected",() => {
    console.log("MongoDB Disconnected");
});

mongoose.connection.on("error",(err) => {
    console.error("MongoDB Error:",err);
});

// =====================================================
// START SERVER
// =====================================================

async function startServer() {

    try {

        await connectRedis();
        await mongoose.connect(DB_URL);

        app.listen(PORT,"0.0.0.0",() => {
            console.log( `[House & Home] Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error( "Server startup error:",error);
        process.exit(1);
    }

}

startServer();
