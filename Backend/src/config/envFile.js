
const path = require("path");
const dotenv = require("dotenv");

const envPath = path.resolve(__dirname, "../.env");

const result = dotenv.config({
    path: envPath,
    override: false
});

const envObj = {
    FrontendURL: process.env.FRONTEND_URL,

    PORT: process.env.PORT || 9000,

    // Support both names to avoid MongoDB variable mismatches.
    MONGODB_URI:
        process.env.MONGODB_URI || process.env.MONGODB_URL,

    JWT_SECRET: process.env.JWT_SECRET,
    SESSION_KEY: process.env.SESSION_KEY,

    SESSION_TIMEOUT_MIN:
        process.env.SESSION_TIMEOUT_MIN || 20,

    REDIS_URL: process.env.REDIS_URL,

    CLOUDINARY_CLOUD_NAME:
        process.env.CLOUDINARY_CLOUD_NAME,

    CLOUDINARY_API_KEY:
        process.env.CLOUDINARY_API_KEY,

    CLOUDINARY_API_SECRET:
        process.env.CLOUDINARY_API_SECRET,

    STRIPE_SECRET_KEY:
        process.env.STRIPE_SECRET_KEY,

    STRIPE_WEBHOOK_SECRET:
        process.env.STRIPE_WEBHOOK_SECRET,

    NODE_ENV: process.env.NODE_ENV || "development"
};


const requiredVariables = [
    "MONGODB_URI",
    "JWT_SECRET",
    "SESSION_KEY"
];

const missingVariables = requiredVariables.filter(
    (key) => !envObj[key]
);

if (missingVariables.length > 0) {
    throw new Error(
        `Missing required environment variables: ${missingVariables.join(", ")}`
    );
}

module.exports = envObj;
