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
  return {
    artists: response
  }
}

export function formatArtist(lastFmData, spotifyData) {
  const lastfmGenres = lastFmData.artist.tags.tag.map(t => t.name.toLowerCase());
  const spotifyGenres = spotifyData.genres.map(t => t.toLowerCase());
  const mergeGenres = [...new Set([...lastfmGenres, ...spotifyGenres])]
  const artist = {
    spotifyId: spotifyData.id,
    artistName: lastFmData.artist.name,
    images: spotifyData.images,
    genres: mergeGenres,
    description: cleaningLastFmContent(lastFmData.artist.bio.content),
    summary: cleaningLastFmContent(lastFmData.artist.bio.summary),
    content: ""
  }
  return artist;
}

const cleaningLastFmContent = (text) => {
  text = text.replace(/<a[^>]*>.*?<\/a>/gi, "");
  const sentences = text.split(/(?<=[.!?])\s+/);
  sentences.pop();
  const result = sentences.join(" ");
  return result
}