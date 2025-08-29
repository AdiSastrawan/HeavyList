import { useEffect, useState } from "react";
import { NavLink, useLoaderData, useParams } from "react-router-dom"
import type { Artist } from "../types/artitstsType";
import ReadMore from "../components/ReadMore";


export default function ArtistDetail(){
  const data : Artist = useLoaderData().response;
  const [detailArtist,setDetailArtist] = useState<Artist>({});
  useEffect(()=>{
    
  },[])
  console.log(data);
  return <div className="w-full">
    <div
    style={{ backgroundImage: `url(${data.images?.[0]?.url})` }}
    className={` bg-fixed w-full flex flex-col-reverse bg-cover bg-center min-h-54 text-white `}>
      <div className="flex  gap-2 font-bold px-6 py-2">
       
          <NavLink to="overview">Overview</NavLink>
          <NavLink to="album">Album</NavLink>
          <NavLink to="track">Track</NavLink>
          <NavLink to="similiar">Similiar Artist</NavLink>
      </div>
      <h1 className=" font-black p-4">{data.artistName}</h1>
    </div>
    <section className="text-white p-4 grid grid-cols-2 ">
      <div className=" rounded-3xl shadow-2xl text-xs bg-neutral-900 p-4">
        <ReadMore text={data.description||""} maxLength={500}/>
      </div>
    </section>
  </div>
}