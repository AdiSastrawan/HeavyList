import axiosClient from "../axios-client";

const searchArtist = async(query:string)=>{
  const response = await axiosClient.get(`artist/search?query=${query}`)
  return response.data;
}
const detailArtist = async(query:string)=>{
  const response = await axiosClient.get(`artist/${query}/detail`)
  return response.data;
}
export {searchArtist,detailArtist}