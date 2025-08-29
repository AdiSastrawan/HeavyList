import { useOutletContext, } from "react-router-dom"
import type {  Artists } from "../types/artitstsType"
import {  useState } from "react";
import { CardLoader } from "../components/SkeletonLoader";
import {  searchArtist } from "../services/artist";
import SearchArtistBar from "../components/SearchArtistBar";
import type { ContextType } from "../types/contextType";
import CardArtist from "../components/CardArtist";

const getArtist = async (input:string,setArtists:React.Dispatch<React.SetStateAction<Artists[]>>,setLoading:React.Dispatch<React.SetStateAction<boolean>>,setMessage:React.Dispatch<React.SetStateAction<string>>)=>{
  setArtists([]);
  setMessage("")
  try {
    setLoading(true);
    const result = await searchArtist(input);
    setLoading(false);
    if(result.length<1)setMessage("No result Found");
    setArtists(()=>result);
  } catch (error) {
    console.log(error);
  }
}

export default function SearchArtist (){
  const [loading, setLoading] = useState<boolean>(false);
  const [message,setMessage] = useState<string>("");
  const [input,setInput] = useState<string>("");
  const [artists,setArtists] = useState<Artists[]>([]);
  const {audioRef} = useOutletContext<ContextType>();
  return (
    <>
    <div className="flex flex-col relative justify-center items-center ">
     <SearchArtistBar currentMode="Artist" onClick={(input)=>{
      getArtist(input,setArtists,setLoading,setMessage);
     }} input={input} setInput={setInput} />
    </div>
      <div className="flex w-full justify-center">
        {loading ? (<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <CardLoader/>
            <CardLoader/>
            <CardLoader/>
          </div>)
          :
          <>
            {artists.length >0 ?
              (  <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {artists.map((e:Artists)=>{
                  return <CardArtist key={e.mbid} title={e.name} imageUrl={e.images} preview={e.preview} audioRef={audioRef}/>
                })}
              </div>)
              : 
              <>
                {message != null && <h1 className="text-white font-bold text-2xl">{message}</h1>}
              </>
            }
          </>
        }
       
      </div>
    </>
  )
}
