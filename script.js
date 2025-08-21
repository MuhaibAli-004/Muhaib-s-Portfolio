// // Simple script placeholder
// console.log("Welcome to Muhaib Ali's Portfolio Website!");
// document.addEventListener("DOMContentLoaded", () => {
//     const { jsPDF } = window.jspdf;

//     document.getElementById("generate-cv").addEventListener("click", async () => {
//         const doc = new jsPDF("p", "mm", "a4");

//         // --- Portfolio data ---
//         const name = document.querySelector("header h1")?.innerText || "Your Name";
//         const email = document.getElementById("email")?.innerText || "";
//         const contact = document.getElementById("contact")?.innerText || "";
//         const age = document.getElementById("age")?.innerText || "";

//         const qualification = document.querySelector("#qualification p")?.innerText || "";
//         const diploma = document.querySelector("#Diploma p")?.innerText || "";
//         const expertise = [...document.querySelectorAll("#expertise li")].map(li => "• " + li.innerText).join("\n");

//         const summary = `I'm aspiring IT professional skilled in ${expertise.replace(/•/g,"")}.
// Currently pursuing higher studies in Computer Science with a strong foundation in Information Technology and hands-on experience in Web Development and JavaScript.`.trim();

//         // Layout
//         const leftX = 15, leftW = 70;
//         const rightX = 95, rightW = 100;

//         // Left column background
//         doc.setFillColor(245, 245, 245);
//         doc.rect(leftX - 5, 10, leftW, 270, "F");

//         // Try to load profile image
//         let image = null;
//         try {
//             image = await loadImage("Muhaib.JPG");
//         } catch (e) {
//             console.warn("Image not found, continuing without it.");
//         }

//         // Profile image
//         if (image) {
//             doc.setDrawColor(0, 102, 204);
//             doc.setLineWidth(2);
//             doc.rect(leftX + 5, 15, 60, 60, "S");
//             doc.addImage(image, "JPEG", leftX + 5, 15, 60, 60);
//         }

//         // -------------------------
//         // LEFT COLUMN
//         // -------------------------
//         let yPos = image ? 85 : 25;

//         // Personal Info Box (fixed)
//         drawBox(doc, leftX, yPos, leftW - 10, "Personal Info", [
//             name,
//             ` ${email}`,
//             ` ${contact}`,
//             ` Age: ${age}`
//         ]);
//         yPos += 50; // space after box

//         // Summary Box (auto height)
//         yPos = drawBox(doc, leftX, yPos, leftW - 10, "Summary", doc.splitTextToSize(summary, leftW - 15)) + 10;

//         // -------------------------
//         // RIGHT COLUMN
//         // -------------------------
//         let rightY = 20;
//         rightY = sectionBox(doc, rightX, rightW, rightY, " Qualification", qualification) + 10;
//         rightY = sectionBox(doc, rightX, rightW, rightY, " Diploma", diploma) + 10;
//         rightY = sectionBox(doc, rightX, rightW, rightY, " Expertise", expertise) + 10;

//         // -------------------------
//         // FOOTER
//         // -------------------------
//         doc.setDrawColor(180);
//         doc.line(15, 285, 195, 285);
//         doc.setFontSize(9);
//         doc.setTextColor(100, 100, 100);
//         doc.text("Generated from Portfolio Website - 2025", 105, 292, { align: "center" });

//         // Save
//         doc.save(`${name.replace(/[^a-z0-9_\- ]/gi, "")}_CV.pdf`);
//     });
// });

// // Utility: load image
// function loadImage(src) {
//     return new Promise((resolve, reject) => {
//         const img = new Image();
//         img.crossOrigin = "anonymous";
//         img.onload = () => resolve(img);
//         img.onerror = reject;
//         img.src = src;
//     });
// }

// // Utility: left column box
// function drawBox(doc, x, y, w, title, lines) {
//     // Calculate height based on text
//     const lineHeight = 6;
//     const contentHeight = Array.isArray(lines) ? lines.length * lineHeight : lineHeight;
//     const h = 12 + contentHeight;

//     // Box
//     doc.setFillColor(255, 255, 255);
//     doc.setDrawColor(180, 180, 180);
//     doc.roundedRect(x, y, w, h, 3, 3, "FD");

//     // Title
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(12);
//     doc.setTextColor(0, 102, 204);
//     doc.text(title, x + 5, y + 8);

//     // Content
//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(10);
//     doc.setTextColor(60, 60, 60);

//     if (Array.isArray(lines)) {
//         lines.forEach((line, i) => doc.text(line, x + 5, y + 16 + i * lineHeight));
//     } else {
//         doc.text(lines, x + 5, y + 16);
//     }

//     return y + h; // return bottom Y position
// }

// // Utility: right column section
// function sectionBox(doc, x, w, y, title, content) {
//     const lineHeight = 6;
//     const lines = doc.splitTextToSize(content || "-", w - 10);
//     const h = 18 + lines.length * lineHeight;

//     // Outer box
//     doc.setFillColor(240, 240, 240);
//     doc.setDrawColor(180, 180, 180);
//     doc.roundedRect(x, y, w, h, 3, 3, "FD");

//     // Header bar
//     doc.setFillColor(0, 102, 204);
//     doc.roundedRect(x, y, w, 10, 3, 3, "F");

//     // Header text
//     doc.setTextColor(255, 255, 255);
//     doc.setFontSize(12);
//     doc.setFont("helvetica", "bold");
//     doc.text(title, x + 5, y + 7);

//     // Content
//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(10);
//     doc.setTextColor(60, 60, 60);
//     doc.text(lines, x + 5, y + 18);

//     return y + h; // return bottom Y position
// }
document.addEventListener("DOMContentLoaded", () => {
    const { jsPDF } = window.jspdf;

    document.getElementById("generate-cv").addEventListener("click", async () => {
        const doc = new jsPDF("p", "mm", "a4");

        // --- Portfolio data ---
        const name = document.querySelector("header h1")?.innerText || "Your Name";
        const email = document.getElementById("email")?.innerText || "-";
        const contact = document.getElementById("contact")?.innerText || "-";
        const age = document.getElementById("age")?.innerText || "-";

        const qualification = [...document.querySelectorAll("#qualification p")].map(p => p.innerText).join("\n") || "-";
        const diploma = [...document.querySelectorAll("#Diploma p")].map(p => p.innerText).join("\n") || "-";
        const expertise = [...document.querySelectorAll("#expertise li")].map(li => li.innerText).join("\n") || "-";

        const summary = `I'm an aspiring IT professional skilled in ${expertise.replace(/\n/g, ", ")}.
Currently pursuing higher studies in Computer Science with a strong foundation in Information Technology and hands-on experience in Web Development and JavaScript.`;

        // Layout setup
        const leftX = 15, leftW = 70;
        const rightX = 95, rightW = 100;
        const padding = 5;
        const lineHeight = 6;

        // Left column background
        doc.setFillColor(245, 245, 245);
        doc.rect(leftX - 5, 10, leftW, 270, "F");

        // Profile image (optional)
        try {
            const image = await loadImage("Muhaib.JPG");
            doc.setDrawColor(0, 102, 204);
            doc.setLineWidth(2);
            doc.rect(leftX + 5, 15, 60, 60, "S");
            doc.addImage(image, "JPEG", leftX + 5, 15, 60, 60);
        } catch (e) {
            console.warn("⚠️ Image not found, skipping profile picture.");
        }

        // -------------------------
        // LEFT COLUMN
        // -------------------------
        let yPos = 85;
        let leftBoxIndex = 0;

        yPos = drawBox(doc, leftX, yPos, leftW - 10, "Personal Info", [
           " "+ name,
            " " + email,
            " " + contact,
            ` Age: ${age}`
        ], padding, lineHeight, false, leftBoxIndex++) + 10;

        yPos = drawBox(doc, leftX, yPos, leftW - 10, "Summary", summary, padding, lineHeight, true, leftBoxIndex++) + 10;

        // -------------------------
        // RIGHT COLUMN
        // -------------------------
        let rightY = 20;
        let rightBoxIndex = 0;

        rightY = sectionBox(doc, rightX, rightW, rightY, " Qualification", qualification, padding, lineHeight, rightBoxIndex++) + 10;
        rightY = sectionBox(doc, rightX, rightW, rightY, " Diploma", diploma, padding, lineHeight, rightBoxIndex++) + 10;
        rightY = sectionBox(doc, rightX, rightW, rightY, " Expertise", expertise, padding, lineHeight, rightBoxIndex++) + 10;

        // -------------------------
        // FOOTER
        // -------------------------
        doc.setDrawColor(180);
        doc.line(15, 285, 195, 285);
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text("Generated from Portfolio Website - 2025", 105, 292, { align: "center" });

        // Save
        doc.save(`${name.replace(/[^a-z0-9_\- ]/gi, "")}_CV.pdf`);
    });
});

// ===============================
// Utilities
// ===============================

// Load image safely
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

// Draw generic box (left column) with alternating background
function drawBox(doc, x, y, w, title, content, padding, lineHeight, justify = false, index = 0) {
    const bgColor = index % 2 === 0 ? [255, 255, 255] : [249, 249, 249];
    let lines = Array.isArray(content) ? content : doc.splitTextToSize(content, w - 2 * padding);
    const h = 12 + lines.length * lineHeight;

    doc.setFillColor(...bgColor);
    doc.setDrawColor(180, 180, 180);
    doc.roundedRect(x, y, w, h, 3, 3, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(0, 102, 204);
    doc.text(title, x + padding, y + 8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);

    if (justify && !Array.isArray(content)) {
        drawJustifiedText(doc, content, x + padding, y + 16, w - 2 * padding, lineHeight);
    } else {
        lines.forEach((line, i) => doc.text(line, x + padding, y + 16 + i * lineHeight));
    }

    return y + h;
}

// Draw right column section with alternating background
function sectionBox(doc, x, w, y, title, content, padding, lineHeight, index = 0) {
    const bgColor = index % 2 === 0 ? [240, 240, 240] : [255, 255, 255];
    const lines = content.split("\n"); // Each p/line separately
    const h = 18 + lines.length * lineHeight;

    doc.setFillColor(...bgColor);
    doc.setDrawColor(180, 180, 180);
    doc.roundedRect(x, y, w, h, 3, 3, "FD");

    doc.setFillColor(0, 102, 204);
    doc.roundedRect(x, y, w, 10, 3, 3, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(title, x + padding, y + 7);

    // Content with bold titles
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    drawContentWithBold(doc, content, x + padding, y + 18, w - 2 * padding, lineHeight);

    return y + h;
}

// Draw justified text (for summary)
function drawJustifiedText(doc, text, x, y, maxWidth, lineHeight) {
    const words = text.split(/\s+/);
    let line = [];
    let lines = [];

    for (let word of words) {
        const testLine = [...line, word].join(" ");
        if (doc.getTextWidth(testLine) > maxWidth && line.length > 0) {
            lines.push(line.join(" "));
            line = [word];
        } else {
            line.push(word);
        }
    }
    if (line.length > 0) lines.push(line.join(" "));

    lines.forEach((lineText, i) => {
        if (i === lines.length - 1) {
            doc.text(lineText, x, y + i * lineHeight);
        } else {
            const wordsInLine = lineText.split(/\s+/);
            const totalWordWidth = wordsInLine.reduce((w, word) => w + doc.getTextWidth(word), 0);
            const spaceCount = wordsInLine.length - 1;
            const spaceWidth = spaceCount > 0 ? (maxWidth - totalWordWidth) / spaceCount : 0;

            let cursorX = x;
            wordsInLine.forEach((word) => {
                doc.text(word, cursorX, y + i * lineHeight);
                cursorX += doc.getTextWidth(word) + spaceWidth;
            });
        }
    });
}

// Draw bolded content (e.g. Matric: 2018-2020)
function drawContentWithBold(doc, content, x, startY, maxWidth, lineHeight) {
    const lines = content.split("\n");
    let y = startY;

    lines.forEach(line => {
        const parts = line.split(":");
        if (parts.length > 1) {
            doc.setFont("helvetica", "bold");
            doc.text(parts[0] + ":", x, y);

            doc.setFont("helvetica", "normal");
            doc.text(parts.slice(1).join(":"), x + doc.getTextWidth(parts[0] + ": ") + 2, y);
        } else {
            doc.setFont("helvetica", "normal");
            doc.text(line, x, y);
        }
        y += lineHeight;
    });

    return y;
}


