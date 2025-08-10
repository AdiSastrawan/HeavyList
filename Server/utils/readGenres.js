import fs from "fs";
import filePath from "../utils/filePath.js";
import path from "path";

export function getGenres() {
  const rawGenresData = fs.readFileSync(path.join(filePath, "genres.json"), "utf-8")
  return JSON.parse(rawGenresData);
}