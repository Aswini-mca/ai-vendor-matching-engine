# AI Powered Vendor Matching Engine

## 1. Problem Understanding

### Background

Celebration planning involves multiple decisions including selecting venues, decorators, caterers, photographers, and other service providers.

Users often struggle to identify suitable vendors because:

- There are many available vendors.
- Vendor quality varies significantly.
- Budget and availability constraints are difficult to evaluate.
- Manual comparison requires significant effort.

The objective of this solution is to build an intelligent vendor matching system that helps users discover the most suitable vendors based on their celebration requirements.

The system should automatically analyze user requirements, evaluate available vendors, rank them, and provide explainable recommendations.

---

## Problem Statement

Given a customer requirement:

Example:

Event:
Wedding

Location:
Chennai

Guests:
500

Budget:
₹5 Lakhs

Theme:
Traditional South Indian

The system should:

1. Identify suitable vendors.
2. Rank vendors based on multiple factors.
3. Improve vendor response probability.
4. Increase customer satisfaction.
5. Improve booking conversion.


## Key Challenges

### 1. Vendor Discovery

The platform may contain thousands of vendors. Selecting the most relevant vendors requires intelligent filtering and ranking.

### 2. Requirement Understanding

Customer requirements are often incomplete or expressed in natural language.

Example:

"I need a premium traditional wedding setup in Chennai."

The system needs to understand:

- Event type
- Location
- Budget expectation
- Theme preference

### 3. Vendor Quality Evaluation

A vendor with many reviews may not always be the best choice.

The system needs to consider:

- Rating
- Response rate
- Experience
- Historical performance
- Customer satisfaction

### 4. Explainability

Users should understand:

"Why was this vendor recommended?"

Therefore recommendations should provide transparent reasoning.

## Success Criteria

The system success will be measured using:

### Customer Experience

- Faster vendor discovery.
- Relevant recommendations.
- Increased customer confidence.

### Vendor Experience

- More qualified leads.
- Higher response rate.
- Better conversion opportunities.

### Platform Metrics

- Match accuracy.
- Vendor acceptance rate.
- Booking conversion rate.
- Customer satisfaction score.

## Assumptions

The following assumptions are made:

1. Vendors maintain updated profiles.

2. Vendor information includes:

- Service categories
- Location coverage
- Budget range
- Availability
- Ratings
- Portfolio information

3. Historical booking data is available in the future for machine learning improvements.

4. Users provide basic event requirements.

5. Vendor response status is tracked by the platform.

## User Journey


Customer

↓

Creates Celebration Requirement

↓

System Validates Requirement

↓

AI Matching Engine Processes Requirement

↓

Vendor Filtering

↓

Vendor Scoring and Ranking

↓

Top Vendors Selected

↓

Vendor Invitations Sent

↓

Vendor Responses Received

↓

Customer Reviews Recommendations

↓

Booking Completed