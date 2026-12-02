const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});


exports.GenerateHouseImage = async (prompt) => {

    try {

        console.log("=================================");
        console.log("GENERATING HOUSE IMAGE");
        console.log("=================================");

        const result = await client.images.generate({

            model: "gpt-image-1",

            prompt: prompt,

            size: "1536x1024"
        });


        if (
            !result ||
            !result.data ||
            !result.data.length
        ) {

            throw new Error(
                "No image was returned by OpenAI."
            );

        }


        const image = result.data[0];


        /*
        Depending on the API response,
        the generated image can be returned
        as image data that we then need to
        persist in our own storage.
        */

        return image;

    }
    catch (error) {

        console.error(
            "AI IMAGE GENERATION ERROR:",
            error
        );

        throw error;
    }
};