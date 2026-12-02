
const SysUsers = require("../db_schema/user");
const UserRoles = require("../db_schema/userRoles");
const moment = require("moment");

const DEFAULT_PASSWORD = "Test@12345";

const dummyUsers = [

    {
        UserID: "liam.mokoena@example.com",
        FirstName: "Liam",
        LastName: "Mokoena",
        Email: "liam.mokoena@example.com",
        PhoneNumber: "0821000001",
        Role: "User"
    },

    {
        UserID: "thandi.nkosi@example.com",
        FirstName: "Thandi",
        LastName: "Nkosi",
        Email: "thandi.nkosi@example.com",
        PhoneNumber: "0821000002",
        Role: "User"
    },

    {
        UserID: "daniel.vanwyk@example.com",
        FirstName: "Daniel",
        LastName: "Van Wyk",
        Email: "daniel.vanwyk@example.com",
        PhoneNumber: "0821000003",
        Role: "User"
    },

    {
        UserID: "nomsa.dlamini@example.com",
        FirstName: "Nomsa",
        LastName: "Dlamini",
        Email: "nomsa.dlamini@example.com",
        PhoneNumber: "0821000004",
        Role: "User"
    },

    {
        UserID: "jason.naidoo@example.com",
        FirstName: "Jason",
        LastName: "Naidoo",
        Email: "jason.naidoo@example.com",
        PhoneNumber: "0821000005",
        Role: "User"
    },

    {
        UserID: "ayesha.patel@example.com",
        FirstName: "Ayesha",
        LastName: "Patel",
        Email: "ayesha.patel@example.com",
        PhoneNumber: "0821000006",
        Role: "User"
    },

    {
        UserID: "sipho.mthembu@example.com",
        FirstName: "Sipho",
        LastName: "Mthembu",
        Email: "sipho.mthembu@example.com",
        PhoneNumber: "0821000007",
        Role: "User"
    },

    {
        UserID: "emily.jacobs@example.com",
        FirstName: "Emily",
        LastName: "Jacobs",
        Email: "emily.jacobs@example.com",
        PhoneNumber: "0821000008",
        Role: "User"
    },

    {
        UserID: "michael.botha@example.com",
        FirstName: "Michael",
        LastName: "Botha",
        Email: "michael.botha@example.com",
        PhoneNumber: "0821000009",
        Role: "User"
    },

    {
        UserID: "zanele.khumalo@example.com",
        FirstName: "Zanele",
        LastName: "Khumalo",
        Email: "zanele.khumalo@example.com",
        PhoneNumber: "0821000010",
        Role: "User"
    }

];

async function seedUsers() {

    console.log("=================================");
    console.log("SEEDING DUMMY USERS");
    console.log("=================================");

    const users = [];

    // Load roles once instead of querying for every user.
    const roles = await UserRoles.find({
        Role: { $in: ["Admin", "User"] }
    });

    const roleMap = new Map(
        roles.map(role => [role.Role, role])
    );

    for (const userData of dummyUsers) {

        try {

            // ---------------------------------------------
            // FIND ROLE
            // ---------------------------------------------

            const role = roleMap.get(userData.Role);

            if (!role) {
                throw new Error(
                    `Role "${userData.Role}" does not exist for ${userData.Email}`
                );
            }

            // ---------------------------------------------
            // FIND EXISTING USER
            // ---------------------------------------------

            let user = await SysUsers.findOne({
                $or: [
                    { UserID: userData.UserID },
                    { Email: userData.Email }
                ]
            });

            // ---------------------------------------------
            // UPDATE EXISTING USER ROLE
            // ---------------------------------------------

            if (user) {

                const roleChanged =
                    !user.UserGroup ||
                    !user.UserGroup.equals(role._id);

                if (roleChanged) {

                    user.UserGroup = role._id;

                    user.LastUpdate =
                        moment().format("YYYY-MM-DD HH:mm:ss");

                    user.LastUpdateUser = "SYSTEM_SEED";

                    await user.save();

                    console.log(
                        `Updated role for ${user.Email}: ${userData.Role}`
                    );

                } else {

                    console.log(
                        `User already exists with correct role: ${user.Email}`
                    );

                }

                users.push(user);

                continue;
            }

            // ---------------------------------------------
            // CREATE NEW USER
            // ---------------------------------------------

            user = new SysUsers({

                UserID: userData.UserID,

                FirstName: userData.FirstName,

                LastName: userData.LastName,

                Email: userData.Email,

                PhoneNumber: userData.PhoneNumber,

                Password: DEFAULT_PASSWORD,

                ConfirmedPassword: true,

                UserGroup: role._id,

                CreateDate:
                    moment().format("YYYY-MM-DD HH:mm:ss"),

                LastUpdate:
                    moment().format("YYYY-MM-DD HH:mm:ss"),

                LastUpdateUser: "SYSTEM_SEED"

            });

            const savedUser = await user.save();

            console.log(
                `Created ${savedUser.Email} | Role: ${userData.Role}`
            );

            users.push(savedUser);

        } catch (error) {

            console.error(
                `Failed to seed ${userData.Email}:`,
                error.message
            );

            throw error;
        }
    }

    console.log("");
    console.log(`Finished users: ${users.length}`);

    return users;
}

module.exports = seedUsers;
