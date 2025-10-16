const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

async function convertImages(inputDir, outputDir) {
  // Skapa output-mappen om den inte finns
  fs.mkdirSync(outputDir, { recursive: true });

  // Hämta alla filer i input-mappen
  const files = fs.readdirSync(inputDir);

  for (const file of files) {
    if (/\.(jpg|jpeg|png)$/i.test(file)) {
      const inputPath = path.join(inputDir, file);
      const baseName = path.parse(file).name;

      await sharp(inputPath).webp({ quality: 80 })
        .toFile(path.join(outputDir, `${baseName}.webp`));

      await sharp(inputPath).avif({ quality: 40 })
        .toFile(path.join(outputDir, `${baseName}.avif`));
    }
  }

  console.log("Alla bilder konverterade!");
}

// Kör funktionen
convertImages("./input", "./output");

