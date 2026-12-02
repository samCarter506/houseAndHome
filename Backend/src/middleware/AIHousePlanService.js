exports.GenerateRecommendation = (questionnaire) => {

    let recommendation = {};

    recommendation.Bedrooms =
        questionnaire.Rooms?.Bedrooms || 3;

    recommendation.Bathrooms =
        questionnaire.Rooms?.Bathrooms || 2;

    recommendation.Garage =
        questionnaire.Rooms?.Garage || 2;

    recommendation.Floors =
        questionnaire.HouseInformation?.Floors || 1;

    recommendation.HouseStyle =
        questionnaire.HouseInformation?.ArchitecturalStyle ||
        "Modern";

    recommendation.EstimatedSize =
        recommendation.Bedrooms * 45 +
        recommendation.Bathrooms * 10 +
        recommendation.Garage * 25;

    recommendation.EstimatedCost =
        recommendation.EstimatedSize * 12000;

    recommendation.Features = [];

    if(questionnaire.FamilyInformation.Children > 0)
        recommendation.Features.push("Kids Play Room");

    if(questionnaire.FamilyInformation.Pets)
        recommendation.Features.push("Pet Area");

    if(questionnaire.HouseInformation.FutureExpansion)
        recommendation.Features.push("Future Expansion");

    recommendation.Features.push("Open Plan Kitchen");
    recommendation.Features.push("Dining Area");
    recommendation.Features.push("Walk-in Closet");

    recommendation.Recommendation =
        `A ${recommendation.HouseStyle} ${recommendation.Floors}-storey house with ${recommendation.Bedrooms} bedrooms and ${recommendation.Bathrooms} bathrooms.`;

    recommendation.AIConceptPrompt =
`Create a photorealistic ${recommendation.HouseStyle} luxury house.

${recommendation.Bedrooms} bedrooms.

${recommendation.Bathrooms} bathrooms.

${recommendation.Garage} car garage.

Open plan kitchen.

Beautiful landscaping.

Luxury finishes.

Daylight.

Ultra realistic.

8K architectural render.`;

    return recommendation;
};