const jwt = require("jsonwebtoken");
const RevokedToken = require("../db_schema/revokentoken");
const env = require('../config/envFile')

module.exports = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.substring(7).trim()
            : authHeader.trim();

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });
        }

        // Verify JWT
        const decoded = jwt.verify(
            token,
            env.JWT_SECRET
        );

        // Check whether token has been revoked
        const revokedToken = await RevokedToken.findOne({
            token: token
        });

        if (revokedToken) {
            return res.status(401).json({
                success: false,
                message: "Token has been revoked. Please login again."
            });
        }

        req.user = decoded;

        next();

    } catch (err) {
        console.log("JWT Error:", err.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};
