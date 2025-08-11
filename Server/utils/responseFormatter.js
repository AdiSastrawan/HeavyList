export function formatSearch(response) {
  const artistArray = [];
  response.forEach(element => {
    if (element.mbid != "") {
      artistArray.push(element);
    }
  });
  const result = {
    artists: artistArray
  }
  return result;
}
export function formatSearchSpotify(response) {
  const artistArray = response.artists.items;
  return {
    artists: artistArray
  }
}

export function formatArtist(lastFmData, spotifyData, generateAI) {
  const lastfmGenres = lastFmData.artist.tags.tag.map(t => t.name.toLowerCase());
  const spotifyGenres = spotifyData.genres.map(t => t.toLowerCase());
  const mergeGenres = [...new Set([...lastfmGenres, ...spotifyGenres])]
  const artist = {
    spotifyId: spotifyData.id,
    artistName: lastFmData.artist.name,
    images: spotifyData.images,
    genres: mergeGenres,
    description: lastFmData.artist.bio.content,
    summary: lastFmData.artist.bio.summary,
    content: generateAI
  }
  return artist;
}