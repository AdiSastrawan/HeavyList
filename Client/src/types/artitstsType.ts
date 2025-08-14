export interface Artists{
  name:string,
  mbid:string,
  url:string,
  preview:string,
  images: ArtistImage[]
}
export interface Artist{
  artistName?:string,
  spotifyId?:string,
  images?:ArtistImage[],
  genres?:string[],
  description?:string,
  summary?:string,
  content?:string
}
export interface ArtistImage{
  url:string
}