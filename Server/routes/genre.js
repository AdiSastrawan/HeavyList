import express from "express";
import { genreDetail } from "../models/lastfm.js";
import { getSpotifyArtistByGenre } from "../models/spotify.js";
const route = express.Router();
route.get("/:name", async (req, res) => {
  const result = await genreDetail(req.params.name);
  return res.send(result);
})
route.get("/search/artist", async (req, res) => {
  try {
    const result = await getSpotifyArtistByGenre(req.query.query);
    return res.send(result);
  } catch (error) {
    console.log(error)
  }
})
export default route;