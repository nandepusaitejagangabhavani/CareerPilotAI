
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

// Wait until Firebase confirms login status
function getSignedInUser() {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
}

// Get Firebase authentication headers
async function getAuthHeaders() {
    const user = await getSignedInUser();

    if (!user) {
        throw new Error("Please log in first.");
    }

    const token = await user.getIdToken();

    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
}

// Main elements
const form = document.getElementById("careerForm");
const result = document.getElementById("result");

// Explore career result container
const exploreResult = document.createElement("div");
exploreResult.id = "exploreResult";
exploreResult.hidden = true;
result.after(exploreResult);

// Skill Gap Analyzer
const skillGapForm = document.getElementById("skillGapForm");
const skillGapResult = document.getElementById("skillGapResult");

// Interview Preparation
const interviewForm = document.getElementById("interviewForm");
const interviewResult = document.getElementById("interviewResult");

// Roadmap elements
const roadmapSection = document.getElementById("roadmapSection");
const roadmapCareer = document.getElementById("roadmapCareer");
const roadmapTasks = document.getElementById("roadmapTasks");
const completedCount = document.getElementById("completedCount");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

// Clean AI text
function cleanText(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/^\s*[-*]\s+/, "• ")
        .replace(/^#+\s*/, "")
        .trim();
}

// Format AI text
function formatText(text, container) {
    text.split("\n").forEach(line => {
        const trimmed = line.trim();

        if (!trimmed || /^[-]{3,}$/.test(trimmed)) {
            return;
        }

        if (/^#{1,4}\s/.test(trimmed)) {
            const heading = document.createElement("h3");
            heading.textContent = cleanText(trimmed);
            heading.style.color = "#7044d8";
            heading.style.margin = "18px 0 10px";

            container.appendChild(heading);
        } else {
            const p = document.createElement("p");
            p.textContent = cleanText(trimmed);
            p.style.marginBottom = "10px";

            container.appendChild(p);
        }
    });
}

// 30-Day Roadmap Tasks
function getRoadmapTasks(career) {
    const name = career.toLowerCase();

    // Frontend / Web Development roadmap
    if (name.includes("front") || name.includes("web")) {
        return [
            "Understand how websites work and revise HTML.",
            "Learn HTML headings, paragraphs and links.",
            "Practice HTML forms and input elements.",
            "Create a simple personal webpage.",
            "Learn CSS basics and selectors.",
            "Practice colors, fonts and backgrounds.",
            "Learn margins, padding and borders.",
            "Practice CSS Flexbox.",
            "Learn CSS Grid basics.",
            "Make your webpage responsive.",
            "Learn JavaScript variables.",
            "Practice JavaScript data types.",
            "Learn if-else conditions.",
            "Practice loops.",
            "Learn JavaScript functions.",
            "Practice arrays and objects.",
            "Learn DOM manipulation.",
            "Create interactive buttons.",
            "Practice JavaScript events.",
            "Build a simple calculator.",
            "Learn Git basics.",
            "Create a GitHub repository.",
            "Upload your project to GitHub.",
            "Learn basic website accessibility.",
            "Improve your website design.",
            "Build a personal portfolio website.",
            "Add projects to your portfolio.",
            "Test your website on mobile.",
            "Fix errors and improve your code.",
            "Publish your portfolio."
        ];
    }

    // Python roadmap
    if (name.includes("python")) {
        return [
            "Revise Python basics.",
            "Practice variables and data types.",
            "Learn input and output.",
            "Practice if-else conditions.",
            "Learn loops.",
            "Practice functions.",
            "Learn lists and tuples.",
            "Practice dictionaries and sets.",
            "Understand strings.",
            "Solve five beginner Python problems.",
            "Learn file handling.",
            "Understand exception handling.",
            "Learn OOP basics.",
            "Practice classes and objects.",
            "Learn Python modules.",
            "Explore Python libraries.",
            "Learn basic SQL.",
            "Practice SQL queries.",
            "Connect Python with databases.",
            "Create a small database project.",
            "Learn Flask basics.",
            "Create a Flask application.",
            "Learn routes and templates.",
            "Build a small web application.",
            "Learn Git basics.",
            "Upload your project to GitHub.",
            "Practice debugging.",
            "Improve your project.",
            "Write project documentation.",
            "Complete your Python project."
        ];
    }

    // Data Analyst roadmap
    if (name.includes("data") || name.includes("analyst")) {
        return [
            "Understand what a Data Analyst does.",
            "Learn Excel basics.",
            "Practice Excel formulas.",
            "Learn sorting and filtering.",
            "Practice Excel charts.",
            "Understand basic statistics.",
            "Learn SQL basics.",
            "Practice SELECT queries.",
            "Learn WHERE and ORDER BY.",
            "Practice GROUP BY.",
            "Learn SQL JOIN operations.",
            "Solve beginner SQL problems.",
            "Revise Python basics.",
            "Learn NumPy arrays.",
            "Practice NumPy operations.",
            "Learn Pandas Series and DataFrames.",
            "Read CSV files using Pandas.",
            "Practice cleaning missing data.",
            "Filter and sort data using Pandas.",
            "Analyze a small dataset.",
            "Learn Matplotlib basics.",
            "Create bar and line charts.",
            "Learn data visualization.",
            "Explore Power BI basics.",
            "Create a simple dashboard.",
            "Find a public dataset.",
            "Perform a data analysis.",
            "Create charts from your findings.",
            "Write an analysis report.",
            "Complete your data project."
        ];
    }

    // General career roadmap
    return [
        "Understand your selected career.",
        "Research daily responsibilities.",
        "Identify important required skills.",
        "Find beginner-friendly resources.",
        "Create a learning schedule.",
        "Learn basic concepts.",
        "Practice what you learned.",
        "Take notes on important topics.",
        "Explore commonly used tools.",
        "Complete a beginner exercise.",
        "Learn an intermediate concept.",
        "Practice with a small activity.",
        "Explore real-world examples.",
        "Improve problem-solving skills.",
        "Complete a practical exercise.",
        "Review your learning.",
        "Explore an industry-related tool.",
        "Practice using that tool.",
        "Learn another important concept.",
        "Complete a practical task.",
        "Research real-world projects.",
        "Plan your beginner project.",
        "Start building your project.",
        "Continue developing your project.",
        "Test and improve your project.",
        "Learn how to explain your work.",
        "Prepare project documentation.",
        "Organize your project.",
        "Review your progress.",
        "Complete your project."
    ];
}

// Update roadmap progress
function updateProgress() {
    const checkboxes = roadmapTasks.querySelectorAll(
        "input[type='checkbox']"
    );

    const total = checkboxes.length;

    const completed = Array.from(checkboxes)
        .filter(checkbox => checkbox.checked).length;

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    completedCount.textContent =
        `${completed} / ${total} Days Completed`;

    progressPercent.textContent = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;
}

// Display roadmap
function showRoadmap(career) {
    const tasks = getRoadmapTasks(career);
    const storageKey = "careerpilot_progress_" + career;

    let savedProgress = [];

    try {
        savedProgress = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );
    } catch (error) {
        savedProgress = [];
    }

    roadmapCareer.textContent = "Learning plan for: " + career;
    roadmapTasks.replaceChildren();

    tasks.forEach((task, index) => {
        const row = document.createElement("div");

        row.style.padding = "14px";
        row.style.margin = "10px 0";
        row.style.background = "#faf8ff";
        row.style.border = "1px solid #e6ddfa";
        row.style.borderRadius = "10px";

        const label = document.createElement("label");

        label.style.display = "flex";
        label.style.alignItems = "flex-start";
        label.style.gap = "12px";
        label.style.cursor = "pointer";
        label.style.margin = "0";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = savedProgress.includes(index);
        checkbox.style.width = "18px";
        checkbox.style.marginTop = "3px";
        checkbox.style.flexShrink = "0";

        const text = document.createElement("span");
        text.textContent = `Day ${index + 1}: ${task}`;

        if (checkbox.checked) {
            text.style.textDecoration = "line-through";
            text.style.color = "#888";
        }

        checkbox.addEventListener("change", function () {
            text.style.textDecoration = checkbox.checked
                ? "line-through"
                : "none";

            text.style.color = checkbox.checked
                ? "#888"
                : "#25213b";

            const updatedProgress = Array.from(
                roadmapTasks.querySelectorAll(
                    "input[type='checkbox']"
                )
            )
                .map((item, i) => item.checked ? i : null)
                .filter(item => item !== null);

            localStorage.setItem(
                storageKey,
                JSON.stringify(updatedProgress)
            );

            updateProgress();
        });

        label.append(checkbox, text);
        row.appendChild(label);
        roadmapTasks.appendChild(row);
    });

    roadmapSection.hidden = false;

    updateProgress();

    roadmapSection.scrollIntoView({
        behavior: "smooth"
    });
}

// Explore Career and Roadmap buttons
function createExploreButton(career, card) {
    // Explore Career button
    const exploreButton = document.createElement("button");

    exploreButton.type = "button";
    exploreButton.textContent = "🔍 Explore This Career";

    exploreButton.addEventListener("click", async function () {
        exploreButton.disabled = true;
        exploreButton.textContent = "🤖 AI is exploring...";

        exploreResult.hidden = false;
        exploreResult.textContent =
            "Generating detailed career guide...";

        try {
            const response = await fetch("/api/explore-career", {
                method: "POST",
                headers: await getAuthHeaders(),
                body: JSON.stringify({ career })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Something went wrong."
                );
            }

            if (!data.details) {
                throw new Error("No career details received.");
            }

            const heading = document.createElement("h2");
            heading.textContent = "🚀 Explore: " + career;
            heading.style.color = "#7044d8";

            const content = document.createElement("div");
            content.style.lineHeight = "1.9";

            formatText(data.details, content);

            exploreResult.replaceChildren(heading, content);

            exploreResult.scrollIntoView({
                behavior: "smooth"
            });

        } catch (error) {
            exploreResult.textContent = "❌ " + error.message;

        } finally {
            exploreButton.disabled = false;
            exploreButton.textContent = "🔍 Explore This Career";
        }
    });

    card.appendChild(exploreButton);

    // Start Roadmap button
    const roadmapButton = document.createElement("button");

    roadmapButton.type = "button";
    roadmapButton.textContent = "📚 Start 30-Day Roadmap";

    roadmapButton.addEventListener("click", function () {
        showRoadmap(career);
    });

    card.appendChild(roadmapButton);
}

// 1. Career Recommendation Form
form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const interest = document.getElementById("interest").value;
    const education = document.getElementById("education").value;
    const skills = document.getElementById("skills").value.trim();

    if (!interest || !education || !skills) {
        alert("Please fill in all your details.");
        return;
    }

    const button = form.querySelector("button[type='submit']");
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "🤖 AI is thinking...";

    result.hidden = false;
    result.textContent = "Generating your career recommendations...";

    exploreResult.hidden = true;
    roadmapSection.hidden = true;

    try {
        const response = await fetch("/api/career", {
            method: "POST",
            headers: await getAuthHeaders(),
            body: JSON.stringify({
                interest,
                education,
                skills
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Something went wrong."
            );
        }

        if (!data.recommendation) {
            throw new Error("No recommendations received.");
        }

        const heading = document.createElement("h2");
        heading.textContent = "🎯 Your AI Career Recommendations";
        heading.style.color = "#7044d8";

        const answer = document.createElement("div");
        answer.style.lineHeight = "1.8";

        let currentCard = null;
        let currentCareer = "";
        let currentContent = answer;
        let careerFound = false;

        function finishCareerCard() {
            if (currentCard && currentCareer) {
                createExploreButton(currentCareer, currentCard);
            }
        }

        const lines = data.recommendation.split("\n");

        lines.forEach(line => {
            const trimmed = line.trim();

            if (!trimmed || /^[-]{3,}$/.test(trimmed)) {
                return;
            }

            const headingText = trimmed
                .replace(/^#{1,4}\s*/, "")
                .replace(/^\*\*(.*?)\*\*$/, "$1")
                .trim();

            const careerMatch = headingText.match(
                /^(?:(?:Career\s+Path\s*)?\d+\s*[.):\-]\s*|💼\s*)(.+)$/i
            );

            if (careerMatch) {
                finishCareerCard();

                currentCareer = cleanText(careerMatch[1]);
                careerFound = true;

                currentCard = document.createElement("div");

                currentCard.style.background = "#faf8ff";
                currentCard.style.border = "1px solid #e6ddfa";
                currentCard.style.borderRadius = "16px";
                currentCard.style.padding = "22px";
                currentCard.style.margin = "18px 0";

                const title = document.createElement("h3");

                title.textContent = "💼 " + currentCareer;
                title.style.color = "#7044d8";

                currentCard.appendChild(title);
                answer.appendChild(currentCard);

                currentContent = currentCard;

                return;
            }

            if (/Explore This Career/i.test(trimmed)) {
                return;
            }

            if (/^#{1,4}\s/.test(trimmed)) {
                const subheading = document.createElement("h4");

                subheading.textContent = cleanText(trimmed);
                subheading.style.color = "#7044d8";
                subheading.style.margin = "16px 0 8px";

                currentContent.appendChild(subheading);

                return;
            }

            const p = document.createElement("p");

            p.textContent = cleanText(trimmed);
            p.style.marginBottom = "10px";

            currentContent.appendChild(p);
        });

        finishCareerCard();

        if (!careerFound) {
            formatText(data.recommendation, answer);
        }

        result.replaceChildren(heading, answer);

    } catch (error) {
        result.textContent = "❌ " + error.message;

    } finally {
        button.disabled = false;
        button.textContent = originalText;

        result.scrollIntoView({
            behavior: "smooth"
        });
    }
});

// 2. AI Skill Gap Analyzer
skillGapForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const career = document.getElementById("targetCareer")
        .value.trim();

    const currentSkills = document.getElementById("currentSkills")
        .value.trim();

    if (!career || !currentSkills) {
        alert("Please enter your career and current skills.");
        return;
    }

    const button = skillGapForm.querySelector(
        "button[type='submit']"
    );

    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "🤖 Analyzing your skills...";

    skillGapResult.hidden = false;
    skillGapResult.textContent =
        "AI is analyzing your skills. Please wait...";

    try {
        const response = await fetch("/api/skill-gap", {
            method: "POST",
            headers: await getAuthHeaders(),
            body: JSON.stringify({
                career,
                currentSkills
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Skill analysis failed."
            );
        }

        if (!data.analysis) {
            throw new Error("No skill analysis received.");
        }

        const heading = document.createElement("h2");

        heading.textContent = "🧠 Your AI Skill Gap Analysis";
        heading.style.color = "#7044d8";
        heading.style.marginBottom = "20px";

        const content = document.createElement("div");
        content.style.lineHeight = "1.9";

        formatText(data.analysis, content);

        skillGapResult.replaceChildren(heading, content);

        skillGapResult.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        skillGapResult.textContent = "❌ " + error.message;

    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
});

// 3. AI Interview Preparation
interviewForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const career = document.getElementById("interviewCareer")
        .value.trim();

    const level = document.getElementById("interviewLevel")
        .value;

    if (!career || !level) {
        alert("Please enter your career and experience level.");
        return;
    }

    const button = interviewForm.querySelector(
        "button[type='submit']"
    );

    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "🤖 Preparing your interview...";

    interviewResult.hidden = false;
    interviewResult.textContent =
        "AI is preparing your interview questions. Please wait...";

    try {
        const response = await fetch("/api/interview-prep", {
            method: "POST",
            headers: await getAuthHeaders(),
            body: JSON.stringify({
                career,
                level
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Interview preparation failed."
            );
        }

        if (!data.preparation) {
            throw new Error("No interview preparation received.");
        }

        const heading = document.createElement("h2");

        heading.textContent = "🎤 Your AI Interview Preparation";
        heading.style.color = "#7044d8";
        heading.style.marginBottom = "20px";

        const content = document.createElement("div");
        content.style.lineHeight = "1.9";

        formatText(data.preparation, content);

        interviewResult.replaceChildren(heading, content);

        interviewResult.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        interviewResult.textContent = "❌ " + error.message;

    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
});
