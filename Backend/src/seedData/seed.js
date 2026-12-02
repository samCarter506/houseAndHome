const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);
require("dotenv").config();

const mongoose = require("mongoose");

const seedRoles = require("./roleSeed");
const seedUsers = require("./seedUsers");


async function seed() {

    try {

        console.log("");
        console.log("=================================");
        console.log("STARTING DATABASE SEED");
        console.log("=================================");

        const mongoUri = process.env.MONGODB_URI;

        if (!mongoUri) {
            throw new Error(
                "MONGODB_URI is not defined in your .env file."
            );
        }

        console.log("Connecting to MongoDB...");

        await mongoose.connect(mongoUri);

        console.log("Connected to MongoDB.");

        // ---------------------------------------------
        // STEP 1: ROLES
        // ---------------------------------------------

        const roles = await seedRoles();

        // ---------------------------------------------
        // STEP 2: USERS
        // ---------------------------------------------

        const users = await seedUsers();

        // ---------------------------------------------
        // STEP 3: QUESTIONNAIRES
        // ---------------------------------------------

      //  const questionnaires =
        //    await seedQuestionnaires(users);

        // ---------------------------------------------
        // SUMMARY
        // ---------------------------------------------

        console.log("");
        console.log("=================================");
        console.log("SEED COMPLETE");
        console.log("=================================");

        console.log(`Roles: ${roles.length}`);
        console.log(`Users: ${users.length}`);
        console.log("Questionnaires: not seeded by this script.");

        console.log("");
        console.log("");

    } catch (error) {

        console.error("");
        console.error("=================================");
        console.error("SEED FAILED");
        console.error("=================================");

        console.error(error);

        process.exitCode = 1;

    } finally {

        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log("Disconnected from MongoDB.");
        }

    }
}

seed();
