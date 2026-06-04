const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const teamProductAssetFiles = {
  ARG: ["ArgentinaIA1.png", "Argentina IA2.jpg", "Argentina1.jpg", "Argentina2.jpg"],
  ESP: ["EspañaIA1.jpg", "EspañaIA2.jpg", "EspañaReal1.png", "EspañaReal2.jpg"],
  FRA: ["FranciaIA1.png", "Francia2IA.png", "Francia1.png", "Francia2.jpg"],
  GER: ["AlemaniaIA1.png", "AlemaniaIA2.png"],
  MEX: ["MexicoIA1.jpg", "MexicoIA2.jpg", "Mexico1.jpg", "Mexico2.jpg"],
  NED: ["PaisesBajosIA1.jpg", "PaisesBajosReal1.jpg", "PaisesBajosReal2.jfif"],
  POR: ["PortugalIA1.jpg", "PortugalIA2.jpg", "PortugalReal1.jpg"],
  URU: ["UruguayIa1.jpg", "UruguayIA2.jpg", "UruguayReal1.jpg", "UruguayReal2.jpg"],
};

const blankJerseyAssetFiles = {
  ARG: ["argentina1.png", "argentina2.png", "argentina3.png", "argentina4.png"],
  BRA: ["brasil1.png", "brasil2.png", "brasil3.png", "brasil4.png"],
  ESP: ["españa1.png", "españa2.png", "españa3.png", "españa4.png"],
  FRA: ["francia1.png", "francia2.png", "francia3.png", "francia4.png"],
  ENG: ["inglaterra1.png", "inglaterra2.png", "inglaterra3.png", "inglaterra4.png"],
  ITA: ["italia1.png", "italia4.png"],
  JPN: ["japon1.png", "japon2.png"],
};

const countryNames = {
  ARG: "Argentina", BRA: "Brasil", ESP: "España", FRA: "Francia",
  GER: "Alemania", MEX: "México", NED: "Países Bajos", POR: "Portugal",
  URU: "Uruguay", ENG: "Inglaterra", ITA: "Italia", JPN: "Japón",
};

function shirtUrl(fileName) {
  return `/assets/shirts/${encodeURIComponent(fileName)}`;
}

function blankUrl(fileName) {
  return `/assets/camisetas%20sin%20dorsal/${encodeURIComponent(fileName)}`;
}

function isAI(fileName) {
  return fileName.toLowerCase().includes("ia");
}

async function main() {
  const designs = [];

  for (const [code, files] of Object.entries(teamProductAssetFiles)) {
    files.forEach((file, index) => {
      const assetUrl = shirtUrl(file);
      const ai = isAI(file);
      designs.push({
        countryCode: code,
        name: `${countryNames[code]} ${ai ? "IA" : "Real"} ${index + 1}`,
        style: ai ? "ia" : "real",
        isPublic: true,
        aiGenerated: ai,
        previewUrl: assetUrl,
        designData: {
          type: "product_asset",
          category: "shirt",
          assetFile: file,
          assetUrl,
          countryCode: code,
          countryName: countryNames[code],
        },
      });
    });
  }

  for (const [code, files] of Object.entries(blankJerseyAssetFiles)) {
    files.forEach((file, index) => {
      const assetUrl = blankUrl(file);
      designs.push({
        countryCode: code,
        name: `${countryNames[code]} Base ${index + 1}`,
        style: "base",
        isPublic: true,
        aiGenerated: false,
        previewUrl: assetUrl,
        designData: {
          type: "blank_jersey",
          category: "blank",
          assetFile: file,
          assetUrl,
          countryCode: code,
          countryName: countryNames[code],
        },
      });
    });
  }

  let created = 0;
  let skipped = 0;

  for (const design of designs) {
    const existing = await prisma.design.findFirst({
      where: { countryCode: design.countryCode, style: design.style, previewUrl: design.previewUrl, userId: null },
    });
    if (existing) { skipped++; continue; }
    await prisma.design.create({ data: design });
    created++;
  }

  console.log(`Designs seeded: ${created} created, ${skipped} skipped.`);
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
