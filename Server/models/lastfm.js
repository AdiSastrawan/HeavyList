import dotenv from "dotenv";
import axios from "axios";
import { formatSearch } from "../utils/responseFormatter.js";
import { URLSearchParams } from "url";
import { getGenres } from "../utils/readGenres.js";
dotenv.config();
export async function searchBand(query) {
  try {
    const response = await axios.get(process.env.lastFMurl + `?method=artist.search&artist=${query}&api_key=${process.env.apiKey}&format=json`);
    const formattedResponse = formatSearch(response.data.results.artistmatches.artist);
    const rockMusic = [];
    const genres = getGenres();
    const allGenres = Object.values(genres).flat();
    const tagPromises = formattedResponse.artists.map(async (e) => {
      try {
        const result = await axios.get(process.env.lastFMurl + `?method=artist.gettoptags&artist=${e.name}&api_key=${process.env.apiKey}&format=json`)
        if (result.data.toptags && Array.isArray(result.data.toptags.tag)) {
          const slicedResult = result.data.toptags.tag.slice(0, 10);
          const matched = slicedResult.some(tag =>
            allGenres.some(genre => genre.toLowerCase() === tag.name.toLowerCase())
          );

          if (matched) {
            rockMusic.push(e);
          }
        }
      } catch (error) {
        throw new Error(error);
      }
    })
    await Promise.all(tagPromises);
    return rockMusic;
  } catch (error) {
    console.error(error)
  }
}

export async function genreDetail(query) {
  const searchQuery = new URLSearchParams(
    {
      method: "tag.getinfo",
      tag: query,
      api_key: process.env.apiKey,
      format: "json"
    }
  )
  try {
    const response = await axios.get(process.env.lastFMurl + "?" + searchQuery.toString());
    return response.data;
  } catch (error) {
    console.log(error);
    return {}
  }
}

export async function artistDetail(query) {
  const artistQuery = new URLSearchParams(
    {
      method: "artist.getinfo",
      artist: query,
      api_key: process.env.apiKey,
      format: "json"
    }
  )
  try {
    const response = await axios.get(process.env.lastFMurl + "?" + artistQuery.toString());
    return response.data;
  } catch (error) {
    console.log(error);
    return {}
  }
}