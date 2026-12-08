const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

const path = require("path");
const express = require("express");
const session = require("client-sessions");
const mongoose = require("mongoose");
const cors = require("cors");

const env = require("./config/envFile");

const { connectRedis } = require("./middleware/RedisServer");
const PaymentController = require("./Controllers/PaymentController");

// =====================================================
// EXPRESS CONFIGURATION
// =====================================================

const app = express();

const PORT = env.PORT || 9000;
const DB_URL = env.MONGODB_URI;

// =====================================================
// ENVIRONMENT VALIDATION
// =====================================================

if (!env.SESSION_KEY) {
    throw new Error("SESSION_KEY is missing from environment variables");
}

if (!env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from environment variables");
}

if (!DB_URL) {
    throw new Error("MONGODB_URI is missing from environment variables");
}

// =====================================================
// CORS
// =====================================================

const allowedOrigins = [
    "https://dreamhouseplan.onrender.com"
].filter(Boolean);

app.use(
    cors({
        origin: function (origin, callback) {

            // Allow requests without an Origin header
            if (!origin) {
                return callback(null, true);
            }

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(
                new Error(`Not allowed by CORS: ${origin}`)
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

app.use(
    express.json({
        limit: "10mb"
    })
);

app.use(
    express.urlencoded({
        extended: true,
        limit: "10mb"
    })
);

// =====================================================
// SESSION CONFIGURATION
// =====================================================

app.use(
    session({

        cookieName: "session",

        secret: env.SESSION_KEY,

        duration:
            Number(env.SESSION_TIMEOUT_MIN || 20) * 60 * 1000,

        activeDuration: 5 * 60 * 1000,

        httpOnly: true,

        secure: env.NODE_ENV === "production",

        ephemeral: true,

        // Appropriate when frontend and backend share an origin.
        // For cross-site cookies, review SameSite and Secure settings.
        cookie: {
            sameSite: "lax"
        }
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

const paymentFeeAdmin = require("./Routes/PaymentFeeAdminRoutes");
const clientPaymentFeeRoutes = require("./Routes/ClientPaymentFeeRoutes");
const Payment = require("./Routes/PaymentRouter");

const stats = require("./Routes/StatsRouter");
const reports = require("./Routes/ReportRouter");

// =====================================================
// QUESTIONNAIRE ROUTES
// =====================================================

app.use("/api/questionnaire/templates", template);
app.use("/api/questionnaire/sections", sections);
app.use("/api/questionnaire/questions", questions);
app.use("/api/questionnaire/responses", responses);
app.use("/api/questionnaire", application);

app.use("/api/stats", stats);
app.use("/api/reports", reports);

// =====================================================
// PAYMENT FEE ROUTES
// =====================================================

app.use("/api/payment-fees", paymentFeeAdmin);
app.use("/api/client/payment-fees", clientPaymentFeeRoutes);

// =====================================================
// PAYMENT ROUTES
// =====================================================

app.use("/api/payment", Payment);

// =====================================================
// USER ROUTES
// =====================================================

app.use("/api/users", users);
app.use("/api/roles", roles);
app.use("/api/account", account);

// =====================================================
// HOUSE PLAN ROUTES
// =====================================================

app.use("/api/houseplan", housePlan);

// =====================================================
// FRONTEND - PRODUCTION
// =====================================================

if (env.NODE_ENV === "production") {

    const frontendPath = path.join(
        __dirname,
        "../../Portal/dist"
    );

    console.log("Frontend directory:", frontendPath);

    // Serve React, CSS, JavaScript and image files
    app.use(express.static(frontendPath));

    // React Router fallback
    app.get("/{*any}", (req, res) => {

        res.sendFile(
            path.join(frontendPath, "index.html"),
            (error) => {

                if (error) {
                    console.error("Frontend loading error:", error);
                    res.status(500).send("Frontend could not be loaded");
                }

            }
        );

    });
}

// =====================================================
// 404 HANDLER FOR UNKNOWN API ROUTES
// =====================================================

app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// =====================================================
// MONGODB EVENTS
// =====================================================

mongoose.connection.on("connected", () => {
    console.log("MongoDB Connected");
});

mongoose.connection.on("disconnected", () => {
    console.log("MongoDB Disconnected");
});

mongoose.connection.on("error", (error) => {
    console.error("MongoDB Error:", error);
});

// =====================================================
// START SERVER
// =====================================================

async function startServer() {

    try {

        console.log("Connecting to Redis...");

        await connectRedis();

        console.log("Redis Connected");

        console.log("Connecting to MongoDB...");

        await mongoose.connect(DB_URL);

        console.log("MongoDB connection established");

        app.listen(PORT, "0.0.0.0", () => {

            console.log("------------------------------------");
            console.log("[House & Home] Server Started");
            console.log(`Environment: ${env.NODE_ENV}`);
            console.log(`Port: ${PORT}`);
            console.log("------------------------------------");

        });

    } catch (error) {

        console.error("Server startup error:", error);

        process.exit(1);

    }
}

startServer();