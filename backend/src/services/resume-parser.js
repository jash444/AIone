import fs from "fs/promises";
import path from "path";

import pdfParse from "pdf-parse";

const normalizeText = (text = "") => text.replace(/\s+/g, " ").trim();

export const extractTextFromPdf = async (filePath) => {
  if (path.extname(filePath).toLowerCase() !== ".pdf") {
    const error = new Error("Invalid PDF file");
    error.statusCode = 400;
    throw error;
  }

  try {
    const buffer = await fs.readFile(filePath);
    const result = await pdfParse(buffer);
    const text = normalizeText(result.text);

    if (!text) {
      const error = new Error("Invalid PDF file");
      error.statusCode = 400;
      throw error;
    }

    return text;
  } catch (error) {
    if (error.statusCode === 400) {
      throw error;
    }

    const parsingError = new Error("Resume parsing failed");
    parsingError.statusCode = 500;
    parsingError.cause = error;
    throw parsingError;
  }
};

export default extractTextFromPdf;