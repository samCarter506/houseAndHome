const jwt = require("jsonwebtoken");
const RevokedToken = require("../db_schema/revokentoken");
const env = require('../config/envFile')

const authenticateJWT = async (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization;

        // ----------------------------------------------
        // Check Authorization header
        // ----------------------------------------------

        if (!authHeader) {

            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });

        }


        // ----------------------------------------------
        // Extract Bearer token
        // ----------------------------------------------

        const token =
            authHeader.startsWith("Bearer ")
                ? authHeader.substring(7).trim()
                : authHeader.trim();


        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });

        }


        // ----------------------------------------------
        // Verify JWT
        // ----------------------------------------------

        let decoded;

        try {

            decoded = jwt.verify(
                token,
                env.JWT_SECRET
            );

        } catch (jwtError) {

            console.error(
                "JWT verification failed:",
                jwtError.message
            );

            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });

        }


        // ----------------------------------------------
        // Check revoked token
        // ----------------------------------------------

        const revokedToken =
            await RevokedToken.findOne({
                token: token
            });


        if (revokedToken) {

            return res.status(401).json({
                success: false,
                message:
                    "Token has been revoked. Please login again."
            });

        }


        // ----------------------------------------------
        // Attach authenticated user
        // ----------------------------------------------

        req.user = decoded;


        console.log(
            "Authenticated user:",
            {
                id: decoded.id,
                UserId: decoded.UserId,
                UserRole: decoded.UserRole
            }
        );


        next();

    } catch (error) {

        console.error(
            "Authentication middleware error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });

    }

};


module.exports = authenticateJWT;
