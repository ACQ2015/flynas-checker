import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const { imageBase64, context } = req.body;
    if (!imageBase64) return res.status(400).json({ error: "No image provided" });

    const guidelines =
      "FLYNAS BRAND GUIDELINES 2023: " +
      "LOGO: Primary color is Tiffany Blue (#00bbb4). Clear space = 1x letter 'a' height on all sides. Min size: 50px digital, 25mm print. Versions: full color (primary), black/white (only when color impossible). NEVER: change typeface, add drop shadow, stretch/squeeze, outline, multi-color, place over busy imagery or low-contrast backgrounds, change proportions, rearrange elements, add text lockup, capitalize the F. In co-branding: flynas logo always on LEFT. " +
      "TYPOGRAPHY: flynas custom font ONLY (thin/regular/medium/bold/extra bold/black). NEVER: drop shadows on text, use Hindi/Arabic numerals, capitalize 'F' in flynas, underline headlines, over/under track. " +
      "PRIMARY COLORS: Tiffany Blue #00bbb4 (Pantone 3262C), Dark Cyan #008a8a (Pantone 125-8C), Pale Robin #9fd2c8 (Pantone 333C). 70% primary / 30% secondary color balance. " +
      "SECONDARY COLORS: Cerise #dd3068, Violet #93328e, Indigo #223b6e, Orange #f08624, Green Yellow #abcc58, Dandelion #ffe168, Aero #74c3d5, Cameo Pink #eeb2ca, Lilac #c0a7d0. " +
      "PHOTOGRAPHY: Real/natural (reportage style), fresh teal/blue tone, shallow depth of field for people, no staged shots. " +
      "ADS: Headline 1-4 words. Full bleed image or flat flynas color. " +
      "SUB-BRANDS: nasmiles, nasholidays, nasvisit — each has own logo. " +
      "VOICE: Taking you further. Future-focused, inspiring, caring.";

    const prompt =
      "Analyze this flynas visual for brand compliance." +
      (context ? " Context: " + context + "." : "") +
      " Guidelines: " + guidelines +
      " Check: Logo Usage, Typography, Color Palette, Photography Style, Layout, Brand Voice, Sub-brand Usage. " +
      " Return ONLY raw JSON: {verdict: PASS/WARN/FAIL, score: 0-100, summary: string, checks: [{category, status: pass/fail/warn/na, title, detail}], recommendations: [string]}. English only.";

    const response = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 1500,
      system: "You are a brand compliance checker. Respond with ONLY a raw JSON object. No markdown. No backticks. No explanation. All string values in English only.",
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: imageBase64 } },
          { type: "text", text: prompt }
        ]
      }]
    });

    const raw = response.content.filter(b => b.type === "text").map(b => b.text).join("");
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start === -1) throw new Error("No JSON in response");

    const result = JSON.parse(raw.slice(start, end + 1));
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
