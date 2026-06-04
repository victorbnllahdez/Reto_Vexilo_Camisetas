const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const countries = [
  ["ARG", "Argentina", "Argentina", "🇦🇷", "#75AADB", "#FFFFFF", "A", 1],
  ["BRA", "Brazil", "Brasil", "🇧🇷", "#009B3A", "#FFDF00", "A", 5],
  ["ESP", "Spain", "España", "🇪🇸", "#AA151B", "#F1BF00", "B", 8],
  ["FRA", "France", "Francia", "🇫🇷", "#0055A4", "#FFFFFF", "B", 2],
  ["ENG", "England", "Inglaterra", "🏴", "#FFFFFF", "#CE1124", "C", 4],
  ["GER", "Germany", "Alemania", "🇩🇪", "#000000", "#DD0000", "C", 16],
  ["ITA", "Italy", "Italia", "🇮🇹", "#009246", "#FFFFFF", "D", 9],
  ["POR", "Portugal", "Portugal", "🇵🇹", "#006600", "#FF0000", "D", 6],
  ["NED", "Netherlands", "Países Bajos", "🇳🇱", "#AE1C28", "#21468B", "E", 7],
  ["BEL", "Belgium", "Bélgica", "🇧🇪", "#000000", "#FAE042", "E", 3],
  ["CRO", "Croatia", "Croacia", "🇭🇷", "#FF0000", "#171796", "F", 10],
  ["USA", "United States", "Estados Unidos", "🇺🇸", "#3C3B6E", "#B22234", "F", 13],
  ["MEX", "Mexico", "México", "🇲🇽", "#006847", "#CE1126", "G", 15],
  ["JPN", "Japan", "Japón", "🇯🇵", "#FFFFFF", "#BC002D", "G", 18],
  ["KOR", "South Korea", "Corea del Sur", "🇰🇷", "#FFFFFF", "#CD2E3A", "H", 23],
  ["MAR", "Morocco", "Marruecos", "🇲🇦", "#C1272D", "#006233", "H", 12],
  ["SEN", "Senegal", "Senegal", "🇸🇳", "#00853F", "#FDEF42", "I", 19],
  ["GHA", "Ghana", "Ghana", "🇬🇭", "#CE1126", "#FCD116", "I", 61],
  ["URU", "Uruguay", "Uruguay", "🇺🇾", "#0038A8", "#FFFFFF", "J", 14],
  ["COL", "Colombia", "Colombia", "🇨🇴", "#FCD116", "#003893", "J", 17],
  ["CAN", "Canada", "Canadá", "🇨🇦", "#FF0000", "#FFFFFF", "K", 48],
  ["ECU", "Ecuador", "Ecuador", "🇪🇨", "#FCD116", "#003893", "K", 31],
  ["SUI", "Switzerland", "Suiza", "🇨🇭", "#D52B1E", "#FFFFFF", "L", 20],
  ["DEN", "Denmark", "Dinamarca", "🇩🇰", "#C8102E", "#FFFFFF", "L", 21],
  ["SWE", "Sweden", "Suecia", "🇸🇪", "#006AA7", "#FECC00", "M", 27],
  ["NOR", "Norway", "Noruega", "🇳🇴", "#BA0C2F", "#00205B", "M", 44],
  ["POL", "Poland", "Polonia", "🇵🇱", "#FFFFFF", "#DC143C", "N", 28],
  ["AUT", "Austria", "Austria", "🇦🇹", "#ED2939", "#FFFFFF", "N", 25],
  ["TUR", "Turkey", "Turquía", "🇹🇷", "#E30A17", "#FFFFFF", "O", 26],
  ["AUS", "Australia", "Australia", "🇦🇺", "#002B5C", "#FFCD00", "O", 24],
  ["IRN", "Iran", "Irán", "🇮🇷", "#239F40", "#DA0000", "P", 22],
  ["QAT", "Qatar", "Catar", "🇶🇦", "#8A1538", "#FFFFFF", "P", 35],
  ["KSA", "Saudi Arabia", "Arabia Saudí", "🇸🇦", "#006C35", "#FFFFFF", "Q", 53],
  ["TUN", "Tunisia", "Túnez", "🇹🇳", "#E70013", "#FFFFFF", "Q", 41],
  ["CMR", "Cameroon", "Camerún", "🇨🇲", "#007A5E", "#CE1126", "R", 49],
  ["NGA", "Nigeria", "Nigeria", "🇳🇬", "#008753", "#FFFFFF", "R", 30],
  ["EGY", "Egypt", "Egipto", "🇪🇬", "#CE1126", "#000000", "S", 36],
  ["ALG", "Algeria", "Argelia", "🇩🇿", "#006233", "#FFFFFF", "S", 37],
  ["CHL", "Chile", "Chile", "🇨🇱", "#0039A6", "#D52B1E", "T", 42],
  ["PER", "Peru", "Perú", "🇵🇪", "#D91023", "#FFFFFF", "T", 32],
  ["PAR", "Paraguay", "Paraguay", "🇵🇾", "#D52B1E", "#0038A8", "U", 56],
  ["CRC", "Costa Rica", "Costa Rica", "🇨🇷", "#002B7F", "#CE1126", "U", 52],
  ["PAN", "Panama", "Panamá", "🇵🇦", "#005293", "#D21034", "V", 45],
  ["NZL", "New Zealand", "Nueva Zelanda", "🇳🇿", "#00247D", "#CC142B", "V", 103],
  ["UKR", "Ukraine", "Ucrania", "🇺🇦", "#0057B7", "#FFD700", "W", 24],
  ["SRB", "Serbia", "Serbia", "🇷🇸", "#C6363C", "#0C4076", "W", 29],
  ["CZE", "Czechia", "Chequia", "🇨🇿", "#11457E", "#D7141A", "X", 39],
  ["ROU", "Romania", "Rumanía", "🇷🇴", "#002B7F", "#FCD116", "X", 46],
];

async function main() {
  await prisma.country.createMany({
    data: countries.map(([code, name, nameEs, flagEmoji, primaryColor, secondaryColor, group, fifaRanking]) => ({
      code,
      name,
      nameEs,
      flagEmoji,
      flagUrl: `/assets/flags/${String(code).toLowerCase()}.svg`,
      shieldUrl: `/assets/shields/${String(code).toLowerCase()}.svg`,
      primaryColor,
      secondaryColor,
      group,
      fifaRanking,
    })),
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed completed.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
