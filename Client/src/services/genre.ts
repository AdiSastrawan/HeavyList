import axiosClient from "../axios-client";

const searchArtistByGenre = async (query:string)=>{
  const response = await axiosClient.get(`genre/search/artist?query=${query}`)
  return response.data;
}

export {searchArtistByGenre}