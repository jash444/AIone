import fs from "fs/promises";
import path from "path";

import mammoth from "mammoth";
import pdfParse from "pdf-parse";

export const extractTextFromFile = async (filePath) => {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".pdf") {
    const buffer = await fs.readFile(filePath);
    const data = await pdfParse(buffer);
    return normalizeText(data.text);
  }

  if (ext === ".docx") {
    const result = await mammoth.extractRawText({ path: filePath });
    return normalizeText(result.value);
  }

  return "";
};

const normalizeText = (text) =>
  text
    .replace(/\s+/g, " ")
    .trim();