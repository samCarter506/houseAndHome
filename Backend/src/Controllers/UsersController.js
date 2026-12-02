const User = require("../db_schema/user");
const moment = require("moment");
const UserGroup = require("../db_schema/userRoles");

const {
userClient
} = require("../middleware/RedisServer");

// ======================================================
// GET USERS
// REDIS DB 0
// ======================================================

exports.getUsers = async (req, res) => {
    
    try {

        const cacheKey = "users:all";

        // ------------------------------------------------
        // CHECK REDIS
        // ------------------------------------------------

        const cachedUsers =
            await userClient.get(cacheKey);

        if (cachedUsers) {

            console.log("Users: From Redis DB0");

            return res.status(200).json(
                JSON.parse(cachedUsers)
            );

        }

        // ------------------------------------------------
        // GET FROM MONGODB
        // ------------------------------------------------

        const users =
            await User.find(
                {},
                {
                    Password: 0
                }
            );
     
        for(const user of users)
        {
   
            const roleAssigned = await UserGroup.findById(user.UserGroup)
         
            user.Role=roleAssigned.Role
            
        }
        
        const response = {

            success: true,

            count: users.length,

            data: users

        };
        
        // ------------------------------------------------
        // SAVE EACH USER INDIVIDUALLY TO REDIS
        // ------------------------------------------------

        for (const element of users) {

            const userKey =
                `Users:${element.UserID}`;

            await userClient.set(
                userKey,
                JSON.stringify(element),
                {
                    EX: 300
                }
            );

            console.log(
                `User saved to Redis: ${userKey}`
            );
        }

        return res.status(200).json(
            response
        );

    } catch (err) {

        console.error(
            "getUsers ERROR:",
            err
        );

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// ======================================================
// GET USER BY ID
// REDIS DB 0
// ======================================================

exports.getUserById = async (req, res) => {

try {

    const userId =
        req.params.id;

    const cacheKey =
        `Users:${userId}`;


    // ------------------------------------------------
    // CHECK REDIS
    // ------------------------------------------------

    const cachedUser =
        await userClient.get(
            cacheKey
        );


    if (cachedUser) {

        console.log(
            "User: From Redis DB0"
        );

        return res.status(200).json(
            JSON.parse(cachedUser)
        );

    }


    // ------------------------------------------------
    // GET FROM MONGODB
    // ------------------------------------------------

    const user =
        await User.findOne(

            {
                UserID: userId
            },

            {
                Password: 0
            }

        );


    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User not found"

        });

    }


    const response = {

        success: true,

        data: user

    };


    // ------------------------------------------------
    // SAVE TO REDIS DB0
    // ------------------------------------------------

    await userClient.set(

        cacheKey,

        JSON.stringify(response),

        {
            EX: 300
        }

    );


    console.log(
        "User: From MongoDB -> Redis DB0"
    );


    return res.status(200).json(
        response
    );


} catch (err) {

    console.error(
        "getUserById ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};

// ======================================================
// CREATE USER
// REDIS DB 0
// ======================================================

exports.createUser = async (req, res) => {

try {

    const {
        Password,
        UserGroup: roleName,
        userID,
        firstName,
        email,
        lastName
    } = req.body;


    // ------------------------------------------------
    // VALIDATION
    // ------------------------------------------------

    if (!Password) {

        return res.status(400).json({

            success: false,

            message:
                "Password is required"

        });

    }


    if (Password.length < 8) {

        return res.status(400).json({

            success: false,

            message:
                "Password must be at least 8 characters"

        });

    }

   const  roleNme = req.body.roleName

    if (!roleNme) {

        return res.status(400).json({

            success: false,

            message:
                "Role is required"

        });

    }


    if (!userID) {

        return res.status(400).json({

            success: false,

            message:
                "User ID is required"

        });

    }


    // ------------------------------------------------
    // CHECK EXISTING USER
    // ------------------------------------------------

    const existingUser =
        await User.findOne({

            UserID: userID

        });


    if (existingUser) {

        return res.status(400).json({

            success: false,

            message:
                "User already exists"

        });

    }


    // ------------------------------------------------
    // FIND ROLE
    // ------------------------------------------------
   /* const role =
        await UserGroup.findOne({

            Role: req.body.roleName

        });*/
      const role =  UserGroup.findOne({Role:req.body.roleName})

    if (!role) {

        return res.status(400).json({

            success: false,

            message:
                "Invalid role"

        });

    }


    // ------------------------------------------------
    // CREATE USER
    // ------------------------------------------------

    const user =
        new User({

            UserID:
                userID,

            FirstName:
                firstName,

            LastName:
                lastName,

            Password:
                Password,
        
            Email:
                email,

            UserGroup:
                role._id,

            CreateDate:
                moment().format(
                    "YYYY-MM-DD HH:mm:ss"
                ),

            LastUpdate:
                moment().format(
                    "YYYY-MM-DD HH:mm:ss"
                ),

            LastUpdateUser:
                userID

        });


    await user.save();


    // ------------------------------------------------
    // INVALIDATE USERS CACHE
    // ------------------------------------------------

    await userClient.del(
        "users:all"
    );


    return res.status(201).json({

        success: true,

        message:
            "User created successfully"

    });


} catch (err) {

    console.error(
        "createUser ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};

// ======================================================
// UPDATE USER
// REDIS DB 0
// ======================================================

exports.updateUser = async (req, res) => {

try {

    const userId =
        req.params.id;


    const user =
        await User.findOne({

            UserID:
                userId

        });


    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User not found"

        });

    }


    // ------------------------------------------------
    // UPDATE ROLE
    // ------------------------------------------------

    if (req.body.UserGroup) {

        const role =
            await UserGroup.findOne({

                Role:
                    req.body.UserGroup

            });


        if (!role) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid role"

            });

        }


        user.UserGroup =
            role._id;

    }


    // ------------------------------------------------
    // UPDATE NAME
    // ------------------------------------------------

    user.FirstName =
        req.body.FirstName ??
        req.body.firstName ??
        user.FirstName;


    user.LastName =
        req.body.LastName ??
        req.body.lastName ??
        user.LastName;


    user.LastUpdate =
        moment().format(
            "YYYY-MM-DD HH:mm:ss"
        );


    user.LastUpdateUser =
        req.body.LastUpdateUser ??
        user.LastUpdateUser;


    await user.save();


    // ------------------------------------------------
    // INVALIDATE REDIS
    // ------------------------------------------------

    await userClient.del(
        "users:all"
    );

    await userClient.del(
        `user:${userId}`
    );


    return res.status(200).json({

        success: true,

        message:
            "User updated successfully",

        data: {

            UserID:
                user.UserID,

            FirstName:
                user.FirstName,

            LastName:
                user.LastName,

            UserGroup:
                user.UserGroup

        }

    });


} catch (err) {

    console.error(
        "updateUser ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};

// ======================================================
// GET MY PROFILE
// REDIS DB 0
// ======================================================

exports.getMyProfile = async (req, res) => {

try {

    if (!req.user?.UserID) {

        return res.status(401).json({

            success: false,

            message:
                "Authentication required"

        });

    }


    const userId =
        req.user.UserID;


    const cacheKey =
        `profile:${userId}`;


    // ------------------------------------------------
    // CHECK REDIS
    // ------------------------------------------------

    const cachedProfile =
        await userClient.get(
            cacheKey
        );


    if (cachedProfile) {

        console.log(
            "Profile: From Redis DB0"
        );

        return res.status(200).json(
            JSON.parse(cachedProfile)
        );

    }


    // ------------------------------------------------
    // GET USER
    // ------------------------------------------------

    const user =
        await User.findOne(

            {
                UserID:
                    userId
            },

            {
                Password: 0
            }

        ).populate(
            "UserGroup",
            "Role"
        );


    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User profile not found"

        });

    }


    const response = {

        success: true,

        data: user

    };


    // ------------------------------------------------
    // CACHE
    // ------------------------------------------------

    await userClient.set(

        cacheKey,

        JSON.stringify(response),

        {
            EX: 300
        }

    );


    return res.status(200).json(
        response
    );


} catch (err) {

    console.error(
        "getMyProfile ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};

// ======================================================
// UPDATE MY PROFILE
// REDIS DB 0
// ======================================================

exports.updateMyProfile = async (req, res) => {

try {

    if (!req.user?.UserID) {

        return res.status(401).json({

            success: false,

            message:
                "Authentication required"

        });

    }


    const userId =
        req.user.UserID;


    const user =
        await User.findOne({

            UserID:
                userId

        });


    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User profile not found"

        });

    }

    user.FirstName =
        req.body.firstName ??
        req.body.FirstName ??
        user.FirstName;


    user.LastName =
        req.body.lastName ??
        req.body.LastName ??
        user.LastName;


    user.LastUpdate =
        moment().format(
            "YYYY-MM-DD HH:mm:ss"
        );


    user.LastUpdateUser =
        user.UserID;


    await user.save();


    // ------------------------------------------------
    // INVALIDATE PROFILE CACHE
    // ------------------------------------------------

    await userClient.del(
        `profile:${userId}`
    );

    await userClient.del(
        `user:${userId}`
    );

    await userClient.del(
        "users:all"
    );


    return res.status(200).json({

        success: true,

        message:
            "Profile updated successfully",

        data: {

            UserID:
                user.UserID,

            FirstName:
                user.FirstName,

            LastName:
                user.LastName

        }

    });


} catch (err) {

    console.error(
        "updateMyProfile ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};

// ======================================================
// CHANGE MY PASSWORD
// REDIS DB 0
// ======================================================

exports.changeMyPassword = async (req, res) => {

try {

    const {
        currentPassword,
        newPassword,
        confirmPassword
    } = req.body;


    if (
        !currentPassword ||
        !newPassword ||
        !confirmPassword
    ) {

        return res.status(400).json({

            success: false,

            message:
                "All password fields are required"

        });

    }


    if (newPassword.length < 8) {

        return res.status(400).json({

            success: false,

            message:
                "New password must be at least 8 characters"

        });

    }


    if (
        newPassword !==
        confirmPassword
    ) {

        return res.status(400).json({

            success: false,

            message:
                "New password and confirmation password do not match"

        });

    }


    const user =
        await User.findOne({

            UserID:
                req.user.UserID

        });


    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User not found"

        });

    }


    const passwordCorrect =
        await user.verifyPassword(
            currentPassword
        );


    if (!passwordCorrect) {

        return res.status(400).json({

            success: false,

            message:
                "Current password is incorrect"

        });

    }


    user.Password =
        newPassword;


    user.LastUpdate =
        moment().format(
            "YYYY-MM-DD HH:mm:ss"
        );


    user.LastUpdateUser =
        user.UserID;


    await user.save();


    // ------------------------------------------------
    // Remove cached user/profile
    // ------------------------------------------------

    await userClient.del(
        `user:${user.UserID}`
    );

    await userClient.del(
        `profile:${user.UserID}`
    );

    await userClient.del(
        "users:all"
    );


    return res.status(200).json({

        success: true,

        message:
            "Password changed successfully"

    });


} catch (err) {

    console.error(
        "changeMyPassword ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};

// ======================================================
// DELETE USER
// REDIS DB 0
// ======================================================

exports.deleteUser = async (req, res) => {

try {

    const userId =
        req.params.id;


    const user =
        await User.findOneAndDelete({

            UserID:
                userId

        });


    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User not found"

        });

    }


    // ------------------------------------------------
    // INVALIDATE REDIS
    // ------------------------------------------------

    await userClient.del(
        "users:all"
    );

    await userClient.del(
        `user:${userId}`
    );

    await userClient.del(
        `profile:${userId}`
    );


    return res.status(200).json({

        success: true,

        message:
            "User deleted successfully"

    });


} catch (err) {

    console.error(
        "deleteUser ERROR:",
        err
    );

    return res.status(500).json({

        success: false,

        message:
            err.message

    });

}

};