const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = require('docx');
const fs = require('fs');

const doc = new Document({
    styles: {
        default: {
            document: {
                run: { font: "Arial", size: 24 }
            }
        },
        paragraphStyles: [
            {
                id: "Heading1",
                name: "Heading 1",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 36, bold: true, font: "Arial" },
                paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 }
            },
            {
                id: "Heading2",
                name: "Heading 2",
                basedOn: "Normal",
                next: "Normal",
                quickFormat: true,
                run: { size: 28, bold: true, font: "Arial" },
                paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 }
            }
        ]
    },
    sections: [{
        properties: {
            page: {
                size: { width: 12240, height: 15840 },
                margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
            }
        },
        children: [
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
                children: [
                    new TextRun({ text: "GenAI Use Declaration", bold: true, size: 40, font: "Arial" })
                ]
            }),
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 },
                children: [
                    new TextRun({ text: "PROG2005 Programming Mobile Systems", size: 28, font: "Arial" })
                ]
            }),
            new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 600 },
                children: [
                    new TextRun({ text: "Assessment 2", size: 28, font: "Arial" })
                ]
            }),
            new Paragraph({
                spacing: { after: 300 },
                children: [
                    new TextRun({ text: "Student Information", bold: true, size: 28, font: "Arial" })
                ]
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({ text: "Name: Hanyu Man", size: 24, font: "Arial" })
                ]
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({ text: "Student ID: whw343", size: 24, font: "Arial" })
                ]
            }),
            new Paragraph({
                spacing: { after: 400 },
                children: [
                    new TextRun({ text: "Course: Southern Cross University", size: 24, font: "Arial" })
                ]
            }),
            new Paragraph({
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 300, after: 200 },
                children: [
                    new TextRun({ text: "GenAI Use Statement", bold: true })
                ]
            }),
            new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 },
                indent: { left: 720 },
                children: [
                    new TextRun({
                        text: "I acknowledge that I have used GenAI tools to complete this assessment. I used GenAI tools to research technical details and understand operation procedures within the parameters outlined in the Assessment Brief and by the Unit Assessor.",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [
                    new TextRun({ text: "Specific Uses of GenAI", bold: true })
                ]
            }),
            new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 },
                indent: { left: 720 },
                children: [
                    new TextRun({
                        text: "I used GenAI tools specifically for the following purposes in this assignment:",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                spacing: { after: 150 },
                indent: { left: 720 },
                children: [
                    new TextRun({ text: "1. Technical Details Research: ", bold: true, size: 24, font: "Arial" }),
                    new TextRun({
                        text: "I asked the AI to explain TypeScript and Angular technical concepts, including interface definitions, component structures, service architecture, and reactive programming patterns.",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                spacing: { after: 150 },
                indent: { left: 720 },
                children: [
                    new TextRun({ text: "2. Operation Procedures: ", bold: true, size: 24, font: "Arial" }),
                    new TextRun({
                        text: "I requested the AI to describe step-by-step procedures for implementing CRUD operations, data validation, session storage management, and Angular routing configuration.",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                spacing: { after: 150 },
                indent: { left: 720 },
                children: [
                    new TextRun({ text: "3. Code Review and Debugging: ", bold: true, size: 24, font: "Arial" }),
                    new TextRun({
                        text: "I asked the AI to review my code for potential errors and suggest improvements for type safety and code structure.",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [
                    new TextRun({ text: "What I Did Not Use GenAI For", bold: true })
                ]
            }),
            new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 },
                indent: { left: 720 },
                children: [
                    new TextRun({
                        text: "I did not use GenAI to directly generate the assignment code. All code was written by me based on my understanding of the technical concepts and procedures learned from the AI's explanations. I reviewed, modified, and integrated all AI-provided information to ensure it met my specific requirements and coding standards.",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 300, after: 200 },
                children: [
                    new TextRun({ text: "Compliance Statement", bold: true })
                ]
            }),
            new Paragraph({
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 },
                indent: { left: 720 },
                children: [
                    new TextRun({
                        text: "I confirm that my use of GenAI tools complies with the Level 2 Purpose-Specific GenAI Use guidelines as specified in the Assessment Brief. All uses were within the permitted scope of researching problem formulation, brainstorming ideas, and troubleshooting coding issues.",
                        size: 24,
                        font: "Arial"
                    })
                ]
            }),
            new Paragraph({
                spacing: { before: 400 },
                children: [
                    new TextRun({ text: "Date: April 2, 2026", size: 24, font: "Arial" })
                ]
            }),
            new Paragraph({
                spacing: { after: 200 },
                children: [
                    new TextRun({ text: "Signature: Hanyu Man", size: 24, font: "Arial" })
                ]
            })
        ]
    }]
});

Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync("C:/Users/Administrator/.qclaw/workspace-agent-6e1b9aaf/PROG2005-A2-Inventory/GenAI_Declaration.docx", buffer);
    console.log("GenAI Declaration document created successfully!");
});
