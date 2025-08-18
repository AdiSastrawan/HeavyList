import React, {  useRef, useState } from "react";
import { searchArtist } from "../services/artist";
import { type Artists, } from "../types/artitstsType";
import {  FaSearch } from "react-icons/fa";
import { CardLoader} from "../components/SkeletonLoader.tsx";
import { Outlet } from "react-router-dom";

const subText = "Discover artists, explore their albums, and listen to previews";

enum Filter{
  Artist,
  Genre
}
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


function Home(){
  const [input, setInput] = useState<string>("");
  const [artists,setArtists] = useState<Artists[]>([]);
  const [mode,setMode] = useState<Filter>(Filter.Artist);
  const [dropMode,setDropMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [message,setMessage] = useState<string>("");
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  const filterValues = Object.values(Filter).filter(v => typeof v === "number");
  return (
    <div className="mb-24 pb-20 ">
     <div className="flex flex-col relative justify-center items-center min-h-[280px] mt-12 ">
      <div className="absolute animate-pulse [animation-duration:8s] bg-sky-400/50  w-64 ml-2 blur-3xl top-10 h-48 -z-10"></div>
      <h1 className="text-2xl text-white font-bold mb-4">Search Bands</h1>
      <h2 className="text-base text-gray-200 font-normal mb-6"> {subText}</h2>
      <div className="flex text-white items-center rounded-2xl z-10 focus-within:shadow-[0_0_45px_#386097]   shadow-[0_0_30px_#0046FF] duration-1000 hover:duration-500 hover:shadow-[0_0_45px_#386097] transition-all">
        <div onClick={()=>{setDropMode(true)}} className={`rounded-xl z-10 cursor-pointer relative after:absolute after:py-2  after:h-3/4 after:top-1.5 after:right-0 after:bg-gray-400/20 after:w-[2px] px-4 py-2 font-semibold after:content-['']`}>
          {Filter[mode]}
          <div  className={`rounded-xl cursor-pointer top-0 left-0 w-full z-20 px-4 transition-all duration-300 ease-in-out absolute bg-amber-600 font-semibold overflow-hidden ${
    dropMode ? "max-h-32 opacity-100 py-2" : "max-h-0 opacity-0"
  }`}>
            <ul>
              {filterValues.map((e,i)=>{
                return(<li key={i} className="hover:bg-red-500" onClick={(ev)=>
                {
                   ev.stopPropagation()
                  setDropMode(false);
                  setMode(e);
                  }}>
                  {Filter[e]}
                </li>)
              })}
            </ul>
          </div>
        </div>
        <input
          type="text"
          onChange={(e)=>setInput(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key == "Enter") getArtist(input,setArtists,setLoading,setMessage);
          }}
          value={input}
          className="p-2  text-white font-light focus:outline-none"
          placeholder="Enter band name..."
          />
        <button onClick={()=>{
          getArtist(input,setArtists,setLoading,setMessage);
        }} className="  focus:outline-none group focus:ring-2 focus:ring-blue-500 duration-450 transition-all relative font-semibold px-4 py-2 rounded-r-2xl before:absolute before:top-0.5 before:left-0 before:bg-gray-400/20 before:h-11/12 before:rounded-2xl before:w-[2px] before:content-['']">
            <FaSearch className=" group-hover:text-elegant transition-colors duration-450"/>
        </button>
      </div>
     </div>
      <div className="flex w-full justify-center">
        {loading ? (<div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <CardLoader/>
            <CardLoader/>
            <CardLoader/>
          </div>)
          :
          <>
            {artists.length >0 ?
             <Outlet context={{artists,audioRef}}/>
              : 
              <>
                {message != null && <h1 className="text-white font-bold text-2xl">{message}</h1>}
              </>
            }
          </>
        }
       
      </div>
    </div>
  )
}
export default Home;