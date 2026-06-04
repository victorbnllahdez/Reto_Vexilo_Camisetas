const path = require("node:path");
const express = require("express");
const { authRouter } = require("./routes/auth");
const { usersRouter } = require("./routes/users");
const { designsRouter } = require("./routes/designs");
const { ordersRouter } = require("./routes/orders");
const { checkoutRouter } = require("./routes/checkout");
const { uploadsRouter } = require("./routes/uploads");
const { errorHandler } = require("./middleware/errorHandler");
require("dotenv").config();

const app = express();
const port = Number(process.env.PORT || 3000);
const frontendPath = path.resolve(__dirname, "../../frontend");

app.use(express.json({ limit: "5mb" }));
app.use(express.static(frontendPath));
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/designs", designsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/checkout", checkoutRouter);
app.use("/api/uploads", uploadsRouter);

function fallbackDesigns(country, count = 6) {
  const primary = country.primaryColor || country.colors?.[0] || "#0A0A0A";
  const secondary = country.secondaryColor || country.colors?.[1] || "#D4AF37";
  const accent = country.colors?.[2] || "#C9A84C";
  const templates = [
    ["Aurora", "futuristic", "diagonal", "A luminous diagonal shirt built for stadium nights. The palette feels fast, polished, and unmistakably national."],
    ["Heritage", "retro", "stripes_v", "A classic archive-inspired shirt with refined vertical rhythm. It feels like a collector piece from a golden campaign."],
    ["Strike", "bold", "stripes_h", "Broken horizontal energy gives the shirt a pressing, aggressive silhouette. It is made for fans who want motion in every detail."],
    ["Royal", "minimalist", "solid", "A dark luxury base keeps the silhouette clean and ceremonial. Gold details turn the kit into a limited-edition object."],
    ["Mosaic", "classic", "geometric", "Geometric blocks reference plazas, tiles, and matchday rituals. The shirt balances tradition with a modern tournament edge."],
    ["Pulse", "modern", "abstract", "Abstract lines move like crowd noise across the fabric. The design feels alive before the first whistle."],
    ["Crown", "bold", "tribal", "A statement pattern wraps the shirt with symbolic intensity. It is unapologetic, powerful, and ready for knockout football."],
    ["Final", "futuristic", "gradient", "A cinematic gradient brings studio light into the national palette. It is built for the biggest stage of 2026."],
    ["Clean Cup", "minimalist", "solid", "A pure surface lets the crest and national color breathe. It is simple, confident, and sharply tailored."],
  ];

  return Array.from({ length: count }, (_, index) => {
    const [suffix, style, type, description] = templates[index % templates.length];
    return {
      id: `${country.code}-${suffix.toLowerCase()}-${index}`,
      name: `${country.name} ${suffix}`,
      style,
      description,
      colors: {
        base: index % 2 ? secondary : primary,
        secondary: index % 2 ? primary : secondary,
        accent,
        text: "#F5F0EB",
      },
      pattern: { type, angle: 18 + index * 19, stripe_width: 12 + index * 3, opacity: 0.48 + (index % 4) * 0.1 },
      collar: ["round", "v-neck", "polo", "henley"][index % 4],
      sleeve_style: ["raglan", "set-in", "cut-and-sew"][index % 3],
      shield_position: { x: index % 3 === 1 ? 50 : index % 3 === 2 ? 68 : 30, y: 17 },
      number_font: ["athletic", "block", "italic", "modern", "retro"][index % 5],
      sponsor_text: "WORLD ATELIER",
      badge: "WORLD CUP 2026",
      cultural_elements: ["national flag", "supporters", "stadium heritage"],
      inspiration: `Inspired by ${country.name}'s national colors, football rituals, and tournament pressure.`,
    };
  });
}

function buildPrompt(country, count, styles, occasion) {
  return `
You are an elite sports fashion designer. Generate football shirt designs in JSON format for ${country.name} (${country.code}) based on its culture, flag, history, and national colors: ${(country.colors || [country.primaryColor, country.secondaryColor]).filter(Boolean).join(", ")}.
Preferred styles: ${(styles || []).join(", ") || "classic, modern, bold"}. Occasion: ${occasion || "special edition"}.

Return EXACTLY this structure without additional text:
{
  "designs": [
    {
      "id": "unique_id",
      "name": "creative design name",
      "style": "classic|modern|retro|minimalist|bold|futuristic",
      "description": "poetic two-sentence description",
      "colors": {
        "base": "#hexcode",
        "secondary": "#hexcode",
        "accent": "#hexcode",
        "text": "#hexcode"
      },
      "pattern": {
        "type": "solid|stripes_v|stripes_h|diagonal|gradient|geometric|abstract|tribal",
        "angle": 0,
        "stripe_width": 20,
        "opacity": 0.7
      },
      "collar": "round|v-neck|polo|henley",
      "sleeve_style": "raglan|set-in|cut-and-sew",
      "shield_position": {"x": 30, "y": 17},
      "number_font": "athletic|block|italic|modern|retro",
      "sponsor_text": "WORLD ATELIER",
      "badge": "WORLD CUP 2026",
      "cultural_elements": ["element1", "element2"],
      "inspiration": "one cultural inspiration sentence"
    }
  ]
}

Rules:
- All visible text values must be written in English.
- Return exactly ${count} designs.
- Hex values must be valid #RRGGBB.
`;
}

function extractText(message) {
  return (message.content || [])
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
}

function parseDesignJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Claude did not return valid JSON.");
    return JSON.parse(match[0]);
  }
}

function validateDesigns(payload) {
  const designs = Array.isArray(payload?.designs) ? payload.designs : Array.isArray(payload) ? payload : [];
  if (!designs.length) throw new Error("The response must contain designs.");
  return designs;
}

app.post("/api/ai/designs", async (req, res) => {
  const country = req.body?.country;
  const count = Math.max(3, Math.min(9, Number(req.body?.count || 6)));
  const styles = req.body?.styles || [];
  const occasion = req.body?.occasion || "special edition";

  if (!country?.name || !country?.code) {
    res.status(400).json({ message: "Country is required to generate designs." });
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    res.json({ source: "demo", designs: fallbackDesigns(country, count) });
    return;
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 3200,
        temperature: 0.9,
        messages: [{ role: "user", content: buildPrompt(country, count, styles, occasion) }],
      }),
    });
    const payload = await response.json();
    if (!response.ok) {
      res.status(response.status).json({ message: payload.error?.message || "Anthropic API returned an error." });
      return;
    }
    res.json({ source: "anthropic", designs: validateDesigns(parseDesignJson(extractText(payload))) });
  } catch (error) {
    res.status(500).json({ message: error.message || "Error generating AI designs." });
  }
});

app.post("/api/ai/mockup", async (req, res) => {
  const { colors = {}, pattern = "premium football jersey" } = req.body;
  const prompt = `Professional football jersey mockup, photorealistic, worn by an athlete, ${colors.base || "national colors"}, ${pattern}, studio lighting, white background, high quality product photography, 4k`;
  res.json({ mode: "demo", prompt, imageUrl: null, message: "Image AI provider not configured. Prompt returned for DALL-E or Stability integration." });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`World Atelier ready at http://localhost:${port}`);
});
