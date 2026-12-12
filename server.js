
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

const { initializeApp, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

dotenv.config({ override: true });

// Firebase Admin Setup
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
    : require("./serviceAccountKey.json.json");
const firebaseApp = initializeApp({
    credential: cert(serviceAccount)
});

const adminAuth = getAuth(firebaseApp);

// Express Setup
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Gemini Setup
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// Firebase Token Verification
async function verifyFirebaseToken(req, res, next) {
    const authHeader = req.headers.authorization || "";

    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Please log in first."
        });
    }

    const idToken = authHeader.split("Bearer ")[1];

    try {
        req.user = await adminAuth.verifyIdToken(idToken);
        next();
    } catch (error) {
        return res.status(401).json({
            error: "Invalid or expired login. Please log in again."
        });
    }
}

// Reusable AI Function
async function generateAIResponse(prompt) {
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt
            });

            return response.text;

        } catch (error) {
            const isTemporaryError =
                error.status === 503 ||
                error.message.includes("503") ||
                error.message.includes("UNAVAILABLE");

            if (!isTemporaryError || attempt === 3) {
                throw error;
            }

            console.log(`Gemini busy. Retrying... ${attempt}/3`);

            await new Promise(resolve =>
                setTimeout(resolve, 2000 * attempt)
            );
        }
    }
}

// API 1: Career Recommendations
app.post("/api/career", verifyFirebaseToken, async (req, res) => {
    try {
        const { interest, education, skills } = req.body;

        if (!interest || !education || !skills) {
            return res.status(400).json({
                error: "Please provide all your details."
            });
        }

        const prompt = `
You are CareerPilot AI, a friendly professional career counselor.

Suggest three suitable career paths based on:

Interest: ${interest}
Education: ${education}
Skills: ${skills}

For EACH career, include:
1. Why this career matches.
2. Skills to learn.
3. A beginner-friendly 30-day learning roadmap.
4. Possible job roles.

Use simple English and clear headings.
Do not guarantee jobs or salaries.
`;

        const result = await generateAIResponse(prompt);
        res.json({ recommendation: result });

    } catch (error) {
        console.error("Career AI Error:", error.message);
        res.status(500).json({
            error: "Career recommendation failed. Please try again."
        });
    }
});

// API 2: Explore a Career
app.post("/api/explore-career", verifyFirebaseToken, async (req, res) => {
    try {
        const { career } = req.body;

        if (!career) {
            return res.status(400).json({
                error: "Please select a career."
            });
        }

        const prompt = `
You are CareerPilot AI, a professional career counselor.

Create a detailed beginner-friendly guide for:

Career: ${career}

Include:
1. What this career means.
2. Daily responsibilities.
3. Skills required.
4. Tools and technologies to learn.
5. Three practical beginner projects.
6. Free learning resources with website links.
7. A 60-day learning roadmap.
8. Possible job roles.

Use simple English and clear headings.
Do not guarantee jobs or salaries.
`;

        const result = await generateAIResponse(prompt);
        res.json({ details: result });

    } catch (error) {
        console.error("Explore Career Error:", error.message);
        res.status(500).json({
            error: "Unable to explore this career. Please try again."
        });
    }
});

// API 3: AI Skill Gap Analyzer
app.post("/api/skill-gap", verifyFirebaseToken, async (req, res) => {
    try {
        const { career, currentSkills } = req.body;

        if (!career || !currentSkills) {
            return res.status(400).json({
                error: "Please provide career and current skills."
            });
        }

        const prompt = `
You are CareerPilot AI, a professional skill gap analyzer.

Target Career: ${career}
User's Current Skills: ${currentSkills}

Analyze and provide:

1. Skills the user already has.
2. Important missing skills.
3. Current skill levels.
4. Skills to learn first, in priority order.
5. A simple 30-day learning plan.
6. Free learning resources with links.

Use simple English and clear headings.
Be encouraging and realistic.
Do not guarantee jobs or salaries.
`;

        const result = await generateAIResponse(prompt);
        res.json({ analysis: result });

    } catch (error) {
        console.error("Skill Gap Error:", error.message);
        res.status(500).json({
            error: "Skill gap analysis failed. Please try again."
        });
    }
});

// API 4: AI Interview Preparation
app.post("/api/interview-prep", verifyFirebaseToken, async (req, res) => {
    try {
        const { career, level } = req.body;

        if (!career || !level) {
            return res.status(400).json({
                error: "Please provide career and experience level."
            });
        }

        const prompt = `
You are CareerPilot AI, an expert interview preparation coach.

Target Career: ${career}
Experience Level: ${level}

Create an interview preparation guide.

Include:

1. Five important HR interview questions with sample answers.
2. Five technical interview questions with simple answers.
3. Three scenario-based interview questions with answers.
4. Five important interview tips.
5. Common mistakes candidates should avoid.
6. A short self-introduction example for this career.

Keep answers suitable for the selected experience level.
Use simple English and clear headings.
Do not invent personal experience for the user.
`;

        const result = await generateAIResponse(prompt);

        res.json({ preparation: result });

    } catch (error) {
        console.error("Interview Prep Error:", error.message);
        res.status(500).json({
            error: "Interview preparation failed. Please try again."
        });
    }
});

// Start Server
const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerPilot AI running at http://localhost:${PORT}`);
    console.log("Mobile access: http://192.193.7.47:3000");
});

server.on("error", (err) => {
    console.log("SERVER ERROR:", err.message);
});

server.on("error", (err) => {
    console.log("SERVER ERROR:", err.message);
});
