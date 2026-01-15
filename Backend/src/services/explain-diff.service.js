import { SYSTEM_PROMPT } from "./explain-diff.prompt.js";
import { getOpenAIClient } from "./openai.client.js";

export async function explainDiff(before, after, context) {
  const client = getOpenAIClient();

  const userPrompt = `
    Before:
    ${before}
    
    After:
    ${after}
    
    Context:
    ${context || "Not specified"}`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
  });

  const content = response.choices[0].message.content;

  try {
    const parsed = JSON.parse(content);

    // Normalize schema defensively
    return {
      summary: String(parsed.summary || ""),
      key_changes:
        typeof parsed.key_changes === "string"
          ? parsed.key_changes
          : JSON.stringify(parsed.key_changes),
      risk_areas: String(parsed.risk_areas || ""),
      what_to_check: String(parsed.what_to_check || ""),
    };
  } catch {
    throw new Error("Invalid AI response");
  }
}
