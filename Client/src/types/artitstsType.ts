export interface Artists{
  name:string,
  mbid:string,
  url:string,
  images: ArtistImage[]
}

interface ArtistImage{
  url:string
}