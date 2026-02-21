"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import OpenAI from "openai";
import { revalidatePath } from "next/cache";

export async function generateLetter(resume: string, jobDesc: string) {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const token = process.env.GITHUB_TOKEN;
    const endpoint = "https://models.inference.ai.azure.com";

    if (!token) {
        console.error("Missing GITHUB_TOKEN");
        // Return a mock for testing if no token is present, or throw
        return "Error: GITHUB_TOKEN is not set in .env.local. Please configure it to use GitHub Models.";
    }

    const client = new OpenAI({ baseURL: endpoint, apiKey: token });

    const systemPrompt = `You are an expert career coach and professional resume writer. 
  Your task is to write a compelling, unique, and viral-worthy cover letter based on the user's resume and the job description provided.
  
  Guidelines:
  - Tone: Professional yet confident and engaging.
  - Structure: Hook (attention grabber), "The Meat" (relevant experience matching job), "The Close" (call to action).
  - Formatting: specific Markdown (use bolding for key achievements).
  - Length: Concise, around 300-400 words.
  `;

    const userPrompt = `
  RESUME:
  ${resume}

  JOB DESCRIPTION:
  ${jobDesc}
  `;

    try {
        const response = await client.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            model: "gpt-4o", // Using gpt-4o as a high-quality default.
            temperature: 0.7,
        });

        const content = response.choices[0].message.content || "Failed to generate content.";

        // Save to Database
        await db.insert(coverLetters).values({
            userId,
            jobDescription: jobDesc,
            resumeContent: resume,
            generatedText: content,
        });

        revalidatePath("/dashboard");
        return content;

    } catch (error) {
        console.error("AI Generation Error:", error);
        return `An error occurred: ${error instanceof Error ? error.message : "Unknown error"}`;
    }
}
