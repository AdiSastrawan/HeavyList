import axios from 'axios';
import * as cheerio from 'cheerio';
import dotenv from 'dotenv';
dotenv.config();
export const getPreview = async (trackId) => {
  if (trackId == null) return null;
  const embedUrl = process.env.spotifyEmbed + trackId;
  const response = await axios.get(embedUrl);
  const html = response.data;
  const $ = cheerio.load(html);
  const scriptTagContent = $('#__NEXT_DATA__').html();
  const json = JSON.parse(scriptTagContent);
  const previewUrl = json?.props?.pageProps?.state?.data?.entity?.audioPreview?.url;
  return previewUrl;
}