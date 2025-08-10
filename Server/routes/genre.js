import express from "express";
import { genreDetail } from "../models/lastfm.js";
const route = express.Router();
route.get("/:name", async (req, res) => {
  const result = await genreDetail(req.params.name);
  return res.send(result);
})
export default route;