const User = require('../db_schema/user');
const UserRole = require('../db_schema/userRoles')
const Draft = require('../db_schema/Draft')
const jwt = require("jsonwebtoken");
const RevokedToken = require('../db_schema/revokentoken')

exports.Register = async (req, res) => {
    try {
        
        const {
            firstName,
            lastName,
            email,
            phoneNumber,
            password,
            confirmPassword
        } = req.body;

        // Validate required fields
        if (
            !firstName ||
            !lastName ||
            !email ||
            !password ||
            !confirmPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Check passwords
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            UserID: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "A user with this email already exists"
            });
        }

        // Find the default User role
        const userRole = await UserRole.findOne({
            Role: "User"        });
        if (!userRole) {
            return res.status(500).json({
                success: false,
                message: "Default User role was not found"
            });
        }

        // Create user
        const user = new User({
            UserID: email.toLowerCase(),
            FirstName: firstName,
            LastName: lastName,
            Password: password,
            Email: email.toLowerCase(),
            PhoneNumber: phoneNumber || null,
            UserGroup: [userRole._id]
        });

        await user.save();

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: user._id,
                UserID: user.UserID,
                FirstName: user.FirstName,
                LastName: user.LastName,
                UserGroup: user.UserGroup
            }
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

exports.Login = async (req, res) => {
    try {
        
        const userExist = await User.findOne({
            UserID: req.body.userId
        }).populate("UserGroup");

        if (!userExist) {
            return res.status(401).json({
                message: "Invalid username or password",
                success: false
            });
        }

        const validPassword = await userExist.verifyPassword(req.body.password);


        if (!validPassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        const roles = userExist.UserGroup.map(role => role.Role);

        const token = jwt.sign({
            "UserId": userExist.UserID,
            "id": userExist._id,
            "FirstName": userExist.FirstName,
            "LastName": userExist.LastName,
            "UserRole": roles,
            "Cellphone": userExist.PhoneNumber
        },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );


        const draft = await Draft.findOne({
            UserId: userExist._id,
            Status: "Draft"
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: userExist._id,
                UserID: userExist.UserID,
                FirstName: userExist.FirstName,
                LastName: userExist.LastName,
                Email: userExist.Email,
                PhoneNumber: userExist.PhoneNumber,
                UserGroup: userExist.UserGroup
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
            success: false
        })
    }
}

exports.Me = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .populate("UserGroup");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                UserID: user.UserID,
                FirstName: user.FirstName,
                LastName: user.LastName,
                Email: user.Email,
                PhoneNumber: user.PhoneNumber,
                UserGroup: user.UserGroup
            }
        });

    } catch (err) {

        console.error("Get current user error:", err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

exports.GetCurrentDraft = async (req, res) => {
    try {

        const draft = await Draft.findOne({
            UserId: req.user.id,
            Status: "Draft"
        });

        if (!draft) {
            return res.status(200).json({
                success: true,
                hasDraft: false,
                draft: null
            });
        }

        return res.status(200).json({
            success: true,
            hasDraft: true,
            draft: {
                id: draft._id,
                currentStep: draft.CurrentStep,
                answers: draft.Answers,
                updatedAt: draft.updatedAt
            }
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

exports.Logout = async (req, res) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });
        }

        const token = authHeader.startsWith("Bearer ")
            ? authHeader.substring(7)
            : authHeader;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is required"
            });
        }

        // Store token in blacklist
        await RevokedToken.create({
            token: token,
            expiresAt: new Date(req.user.exp * 1000)
        });

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        });

    } catch (err) {
        console.error("Logout Error:", err);

        return res.status(500).json({
            message: err.message,
            success: false
        });
    }
};


/**
 * Change the authenticated user's password.
 * POST /api/account/change-password
 */
exports.ChangePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body || {};

        if (!currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Current password, new password and confirmation are required."
            });
        }

        if (String(newPassword).length < 8) {
            return res.status(400).json({
                success: false,
                message: "Your new password must contain at least 8 characters."
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "New password and confirmation do not match."
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "Your new password must be different from your current password."
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User account was not found."
            });
        }

        const validCurrentPassword = await user.verifyPassword(currentPassword);

        if (!validCurrentPassword) {
            return res.status(401).json({
                success: false,
                message: "Your current password is incorrect."
            });
        }

        // The user schema hashes Password in its pre-save hook.
        user.Password = newPassword;
        user.LastUpdate = new Date().toISOString();
        user.LastUpdateUser = user.UserID;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Your password has been updated successfully."
        });
    } catch (error) {
        console.error("ChangePassword error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to update your password."
        });
    }
};
