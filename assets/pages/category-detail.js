import "../global-CKYDHAvZ.js";
import { r as loadProjects } from "../project-loader-DBKXY-nc.js";
import { c as categoryMap } from "../project-data-Bsm4Qxju.js";

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const catId = params.get("id");
    
    if (!catId) {
        console.error("No category ID specified");
        window.location.href = "../index.html";
        return;
    }
    
    const catName = categoryMap[catId];
    if (!catName) {
        console.error("Invalid category ID");
        window.location.href = "../index.html";
        return;
    }
    
    // Update category title
    const titleElement = document.querySelector(".projects-page-title");
    if (titleElement) {
        titleElement.textContent = catName;
    }
    document.title = `${catName} | Design Studio 16`;
    
    // Customize subtitles based on category
    const subtitles = {
        "01": "Designing spaces for community and connection",
        "02": "Elegant spaces for celebrations and gatherings",
        "03": "State-of-the-art cinematic and entertainment complexes",
        "04": "Sleek hospitality design blending elegance and luxury",
        "05": "Eco-sensitive retreats harmonizing with nature",
        "06": "Dynamic educational and institutional spaces",
        "07": "Efficient and patient-centric medical facilities",
        "08": "Tranquil escapes merging rustic charm with modern luxury",
        "09": "Vibrant mixed-use complexes and vertical living spaces",
        "10": "Meticulous and sustainable land development layout designs",
        "11": "Timeless contemporary residence design and custom bungalows",
        "12": "Sophisticated interior design curating bespoke living spaces"
    };
    
    const subtitleElement = document.querySelector(".projects-page-subtitle");
    if (subtitleElement) {
        subtitleElement.textContent = subtitles[catId] || "Architecture & interior excellence";
    }
    
    // Load projects into grid
    loadProjects("categoryGrid", {
        categoryId: catId,
        detailPageUrl: "./project-detail.html"
    });
    
    // Customize back button
    const backButton = document.getElementById("backButton");
    const referrer = document.referrer;
    if (backButton) {
        if (referrer && referrer.includes("past-works.html")) {
            backButton.href = "./past-works.html#project-index";
        } else {
            backButton.href = "../index.html#project-index";
        }
    }
});
