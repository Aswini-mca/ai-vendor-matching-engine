const MATCHING_WEIGHTS = {
    location: 25,
    budget: 25,
    theme: 20,
    rating: 15,
    responseRate: 10,
    experience: 5
};

function calculateScore(requirement, vendor) {

    let total = 0;

    const breakdown = {};

    const reasons = [];

    // Location
    let location = 0;

    if (
        vendor.city.toLowerCase() ===
        requirement.city.toLowerCase()
    ) {

        location = MATCHING_WEIGHTS.location;

        reasons.push("Vendor serves your city");

    }

    breakdown.location = location;

    total += location;

    // Budget
    let budget = 0;

    if (
        requirement.budget >= vendor.budgetMin &&
        requirement.budget <= vendor.budgetMax
    ) {

        budget = MATCHING_WEIGHTS.budget;

        reasons.push("Budget is within vendor range");

    }

    breakdown.budget = budget;

    total += budget;

    // Theme
    let theme = 0;

    if (
        vendor.specializations.includes(requirement.theme)
    ) {

        theme = MATCHING_WEIGHTS.theme;

        reasons.push("Specialized in selected theme");

    }

    breakdown.theme = theme;

    total += theme;

    // Rating (0–15)
    const rating =
        Number(
            (
                (vendor.rating / 5) *
                MATCHING_WEIGHTS.rating
            ).toFixed(1)
        );

    breakdown.rating = rating;

    total += rating;

    // Response Rate (0–10)
    const response =
        Number(
            (
                (vendor.responseRate / 100) *
                MATCHING_WEIGHTS.responseRate
            ).toFixed(1)
        );

    breakdown.responseRate = response;

    total += response;

    // Experience (max 5)
    const experience =
        Math.min(
            vendor.experience,
            MATCHING_WEIGHTS.experience
        );

    breakdown.experience = experience;

    total += experience;

    // Confidence
    let confidence = "Low";

    if (total >= 85)
        confidence = "High";
    else if (total >= 65)
        confidence = "Medium";

    // Booking Probability (heuristic)
    const bookingProbability = Math.min(
        98,
        Math.round(total + vendor.responseRate * 0.1)
    );

    return {

        score: Math.round(total),

        confidence,

        bookingProbability,

        scoreBreakdown: breakdown,

        reasons

    };

}

module.exports = calculateScore;