import axiosClient from "../axios-client";

const searchArtist = async(query:string)=>{
  const response = await axiosClient.get(`artist/search?query=${query}`)
  return response.data;
}

export {searchArtist}