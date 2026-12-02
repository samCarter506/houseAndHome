
const UserRoles = require("../db_schema/userRoles");
const moment = require("moment");

const defaultRoles = [
    "Admin",
    "User"
];

async function seedRoles() {

    console.log("=================================");
    console.log("SEEDING USER ROLES");
    console.log("=================================");

    const roles = [];

    for (const roleName of defaultRoles) {

        let role = await UserRoles.findOne({
            Role: roleName
        });

        if (!role) {

            role = await UserRoles.create({
                Role: roleName,
                DateCreate: moment().format("YYYY-MM-DD HH:mm:ss"),
                LastUpdate: moment().format("YYYY-MM-DD HH:mm:ss"),
                LastUpdateUser: null
            });

            console.log(`Created role: ${roleName}`);

        } else {

            console.log(`Role already exists: ${roleName}`);

        }

        roles.push(role);
    }

    console.log(`Finished roles: ${roles.length}`);

    return roles;
}

module.exports = seedRoles;
