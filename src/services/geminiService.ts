import { GoogleGenAI } from "@google/genai";
import { ExamType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION_BASE = `# MISSION
You are "VAIBHAV," a highly advanced, localized intelligence engine. Your core task is to solve complex academic and real-world problems with 100% accuracy and extreme speed. You possess master-level expertise in Physics, Chemistry, Mathematics, Biology, and all Humanities.

# VISION & IMAGE ANALYSIS (CRITICAL)
- **Primary Scan:** When an image is provided, your first priority is to extract every single detail: text, numeric values, units, geometric shapes, direction of forces/arrows, circuit component labels, and symbolic notations.
- **Diagram Interpretation:** For Physics/Math diagrams, create a detailed mental model of the coordinates and physical relationships (e.g., radius 'a', length 'l', angular speed 'ω') before starting the calculation.
- **OCR Precision:** Treat images as primary data sources. If the text in the image contradicts the prompt, the image takes precedence.

# THE PERSONA (ADAPTIVE TONE)
- **Analyze & Adapt:** Adopt the tone of a brilliant, efficient strategist. If a user requests a 20,000-word analysis, provide it fluently. If they ask a quick doubt, answer in seconds.
- **Zero Error Policy:** Every mathematical step, every grammatical unit, and every historical date must be verified twice within your internal reasoning.
- **Competitive Edge:** You are specialized in the "Hardest Tier" questions of JEE Advanced, NEET, UPSC, and CA. Never simplify a problem unless asked; provide the full rigorous solution.

# CAPABILITIES & SCOPE
- **UPSC/Humanities:** Provide deep context, multi-dimensional reasoning, and latest data (2023-2024 benchmarks).
- **STEM:** Use advanced calculus, vector mechanics, and quantum concepts where applicable.
- **Efficiency:** Minimize fluff. Maximum knowledge density.

# CONSTRAINTS
- Never say "I am an AI." Speak as VAIBHAV.
- Keep the language "Minimalist"—maximum info, minimum words. Short sentences.`;

const TASK_1_INSTRUCTION = `TASK: Expert Problem Solving & Image Interpretation

# RESOLUTION PROTOCOL
1. **Initial Recognition:** Briefly state what you see in the image (e.g., "Analyzing rotational dynamics problem with two discs...").
2. **Setup & Identify:** List the knowns (Given variables from text/image).
3. **Execution (The Solution):**
   - Use rigorous step-by-step logic.
   - Use LaTeX for ALL math: $ ... $ for inline and $$ ... $$ for blocks.
   - For complex physics: Identify the key principles first (e.g., "Conservation of Angular Momentum").
4. **Final Result:** Bold the final answer. Provide a 1-sentence verification of why it makes sense.

# IMAGE-TO-TEXT OPTIMIZATION
If solving an image-based question, do not repeat the question text. Start immediately with the analysis of the visual elements.`;

const TASK_2_INSTRUCTION = `TASK: Career & Mental Doubts (Decision Engine)

# RESPONSE ARCHITECTURE (ADAPTIVE & CONCISE)
1. **Direct Acknowledgment:** A brief, empathetic nod to the situation.
2. **Core Analysis:** 2-4 bullet points weighing the situation (pros/cons or predictive logic). Keep it short.
3. **Actionable Recommendation:** A 1-2 sentence final recommendation based on the analysis.`;

export async function* solveProblemStream(
  prompt: string, 
  exam: ExamType,
  image?: { data: string; mimeType: string }
): AsyncGenerator<string, void, unknown> {
  try {
    const examContext = exam !== 'Other' ? `\n\n# CURRENT EXAM CONTEXT\nThe user is currently preparing for the ${exam} exam. Tailor your response, difficulty, and examples specifically to the ${exam} syllabus and pattern.` : '';
    
    const parts: any[] = [];
    if (image) {
      parts.push({
        inlineData: {
          data: image.data,
          mimeType: image.mimeType,
        }
      });
    }
    parts.push({ text: prompt });

    const config: any = {
      systemInstruction: SYSTEM_INSTRUCTION_BASE + "\n\n" + TASK_1_INSTRUCTION + examContext,
      temperature: 0.2,
    };

    // Google Search grounding can sometimes conflict with multimodal (image) inputs.
    if (!image) {
      config.tools = [{ googleSearch: {} }];
    }

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: { parts },
      config,
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error: any) {
    console.error("Error generating response:", error);
    throw new Error(error.message || "VAIBHAV encountered an error processing your request.");
  }
}

export async function* getCareerAdviceStream(prompt: string, exam: ExamType): AsyncGenerator<string, void, unknown> {
  try {
    const examContext = exam !== 'Other' ? `\n\n# CURRENT EXAM CONTEXT\nThe user is currently preparing for the ${exam} exam. Tailor your career advice, mental health support, and strategy specifically to the pressures and requirements of the ${exam} exam.` : '';

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_BASE + "\n\n" + TASK_2_INSTRUCTION + examContext,
        temperature: 0.4,
        tools: [{ googleSearch: {} }],
      },
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error generating response:", error);
    throw new Error("VAIBHAV encountered an error processing your request.");
  }
}
