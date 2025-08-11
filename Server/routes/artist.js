import express from "express";
import { artistDetail, searchBand } from "../models/lastfm.js"
import { getArtist, searchSpotifyArtist, spotifySearchBand } from "../models/spotify.js";
import { formatArtist } from "../utils/responseFormatter.js";
import { generateDesc } from "../models/generateAI.js";
const route = express.Router();

route.get("/search", async (req, res) => {
  if (req.query.query == "") {
    return res.json({
      message: "query shouldn't be null"
    })
  }
  const result = await spotifySearchBand(req.query.query);
  return res.send(result);
})
route.get("/:name/detail", async (req, res) => {
  const resultLastFm = await artistDetail(req.params.name);
  const resultSpotify = await getArtist(req.params.name);
  console.log(req.params.name);
  const generateAI = await generateDesc(req.params.name);
  const formattedResult = formatArtist(resultLastFm, resultSpotify, generateAI);
  return res.send(formattedResult);
})
export default route;
