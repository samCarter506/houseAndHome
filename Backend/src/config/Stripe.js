const Stripe = require("stripe");

const stripe = new Stripe(
    process.env.STRIPE_SECRET_KEY
);

stripe.accounts.retrieve()
    .then(account => {
    })
    .catch(error => {
        console.error("STRIPE ACCOUNT ERROR:", error.message);
    });
module.exports = stripe;