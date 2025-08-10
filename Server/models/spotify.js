import dotenv from "dotenv";
import axios from "axios";
import { formatSearchSpotify } from "../utils/responseFormatter.js";
import { getGenres } from "../utils/readGenres.js";
dotenv.config();
async function getToken() {
  const client_id = process.env.clientId;
  const client_secret = process.env.clientSecret;

  const tokenUrl = 'https://accounts.spotify.com/api/token';

  const headers = {
    'Authorization': 'Basic ' + Buffer.from(client_id + ':' + client_secret).toString('base64'),
    'Content-Type': 'application/x-www-form-urlencoded',
  };

  const data = new URLSearchParams({
    grant_type: 'client_credentials',
  });

  try {
    const response = await axios.post(tokenUrl, data, { headers });
    const token = response.data.access_token;
    return token;
  } catch (e) {
    console.error('Error getting token:', e.response?.data || e.message);
    return { error: 'Failed to get Spotify token' };
  }
}
async function searchSpotifyArtist(query, headers) {
  try {
    const params =
    {
      q: `artist:${query}`,
      type: "artist",
      limit: 10,
      offset: 0
    }
    const response = await axios.get(process.env.spotifyurl + "search", { headers, params });
    return response.data;
  } catch (e) {
    // console.log(e);
    throw new Error(e);
  }
}
async function getSpotifyIdByArtist(query, headers) {
  try {
    const response = await searchSpotifyArtist(query, headers);
    const result = response.data.artists.items.find(i => i.name.toLowerCase() === query.toLowerCase());
    return result.id;
  } catch (error) {
    console.log(e)
    return { error: e };
  }
}
async function getArtist(query) {
  try {
    const token = await getToken();
    const artistId = await getSpotifyIdByArtist(query, createHeader(token));
    const response = await axios.get(`${process.env.spotifyurl}artists/${artistId}`, { headers });
    console.log(response.data.genres);
    return response.data;
  } catch (e) {
    return { error: e };
  }
}

async function spotifySearchBand(query) {
  try {
    const token = await getToken();
    const response = await searchSpotifyArtist(query, createHeader(token));
    const formatedResponse = formatSearchSpotify(response);
    const allGenres = Object.values(getGenres()).flat();
    const filteredArtists = formatedResponse.artists.filter((artist) => {
      return artist.genres.some((tag) => allGenres.some(genre => genre.toLowerCase() === tag.toLowerCase()));
    })
    return filteredArtists;
  } catch (error) {
    console.log(error);
  }
}

function createHeader(token) {
  return {
    'Authorization': "Bearer " + token,
  };
}
export { getToken, getArtist, searchSpotifyArtist, spotifySearchBand };