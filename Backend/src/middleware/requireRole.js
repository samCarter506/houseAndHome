module.exports = (requiredRole) => {

    return (req, res, next) => {

        try {

            // ==============================================
            // AUTHENTICATION CHECK
            // ==============================================

            if (!req.user) {

                return res.status(401).json({
                    success: false,
                    message: "Authentication required."
                });

            }


            // ==============================================
            // GET ROLES FROM JWT
            // ==============================================

            const userRoles =
                Array.isArray(req.user.UserRole)
                    ? req.user.UserRole
                    : [];


            // ==============================================
            // NORMALIZE ROLES
            // ==============================================

            const normalizedUserRoles =
                userRoles.map(
                    role =>
                        String(role)
                            .trim()
                            .toUpperCase()
                );


            const normalizedRequiredRole =
                String(requiredRole)
                    .trim()
                    .toUpperCase();


            // ==============================================
            // CHECK ROLE
            // ==============================================

            if (
                !normalizedUserRoles.includes(
                    normalizedRequiredRole
                )
            ) {

                return res.status(403).json({
                    success: false,
                    message: "You do not have permission to perform this action."
                });

            }


            // ==============================================
            // AUTHORIZED
            // ==============================================

            next();


        } catch (err) {

            console.error(
                "Role middleware error:",
                err
            );

            return res.status(500).json({
                success: false,
                message: "Permission validation failed."
            });

        }

    };

};
