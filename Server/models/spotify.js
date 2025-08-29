import dotenv from "dotenv";
import axios from "axios";
import { formatSearchSpotify } from "../utils/responseFormatter.js";
import { getGenres } from "../utils/readGenres.js";
import { getPreview } from "../service/previewscrapper.js";
import { getRandomInt } from "../utils/utils.js";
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
      q: `${query}`,
      type: "artist",
      limit: 20,
      offset: 0
    }
    const response = await axios.get(process.env.spotifyurl + "search", { headers, params });
    return response.data;
  } catch (e) {
    throw new Error(e);
  }
}
async function getSpotifyIdByArtist(query, headers) {
  try {
    const response = await searchSpotifyArtist(query, headers);
    const result = response.artists.items.find(i => i.name.toLowerCase() === query.toLowerCase());
    return result.id;
  } catch (error) {
    console.log(error)
    return { error: error };
  }
}
async function getTopArtistTrack(query, headers) {
  try {
    const response = await axios.get(process.env.spotifyurl + `artists/${query}/top-tracks`, { headers });
    return response.data;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}
async function getSpotifyArtistByGenre(query) {
  try {
    console.log(query);
    const token = await getToken();
    const response = await searchSpotifyArtist(query, createHeader(token));
    const formatedResponse = formatSearchSpotify(response.artists.items);
    const filteredArtists = formatedResponse.artists.filter((artist) => {
      return artist.genres.some((tag) => query.toLowerCase() == tag.toLowerCase());
    })
    const result = await Promise.all(filteredArtists.map(async (artist) => {
      const topTrack = await getTopArtistTrack(artist.id, createHeader(token));
      const preview = await getPreview(topTrack?.tracks[getRandomInt(0, topTrack?.tracks.length - 1)]?.id);
      return {
        id: artist.id,
        genres: artist.genres,
        name: artist.name,
        images: artist.images,
        preview
      }
    }))
    return result;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}
async function getArtist(query) {
  try {
    const token = await getToken();
    const artistId = await getSpotifyIdByArtist(query, createHeader(token));
    const response = await axios.get(`${process.env.spotifyurl}artists/${artistId}`, { headers: createHeader(token) });
    return response.data;
  } catch (e) {
    console.log(e);
    return { error: e };
  }
}

async function spotifySearchBand(query) {
  try {
    const token = await getToken();
    const response = await searchSpotifyArtist(query, createHeader(token));
    const formatedResponse = formatSearchSpotify(response.artists.items);
    const allGenres = Object.values(getGenres()).flat();

    const filteredArtists = formatedResponse.artists.filter((artist) => {
      return artist.genres.some((tag) => allGenres.some(genre => tag.toLowerCase().includes(genre.toLowerCase())));
    })
    const result = await Promise.all(filteredArtists.map(async (artist) => {
      const topTrack = await getTopArtistTrack(artist.id, createHeader(token));
      const preview = await getPreview(topTrack?.tracks[getRandomInt(0, topTrack?.tracks.length - 1)]?.id);
      return {
        id: artist.id,
        genres: artist.genres,
        name: artist.name,
        images: artist.images,
        preview
      }
    }))
    return result;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}

function createHeader(token) {
  return {
    'Authorization': "Bearer " + token,
  };
}
export { getToken, getArtist, searchSpotifyArtist, spotifySearchBand, getSpotifyArtistByGenre };