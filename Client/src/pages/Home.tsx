import React, {  useEffect, useRef, useState } from "react";
import { Outlet, useNavigate, type NavigateFunction } from "react-router-dom";
import { Filter } from "../types/filterEnum";

const subText = "Discover artists, explore their albums, and listen to previews";



function Home(){
  
  const [mode,setMode] = useState<Filter>(Filter.Artist);
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  return (
    <div className="mb-24 pb-20 ">
     <div className="flex flex-col relative justify-center items-center mb-8 mt-32 ">
      <div className="absolute animate-pulse [animation-duration:8s] bg-sky-400/50  w-64 ml-2 blur-3xl -top-8 h-48 -z-10"></div>
      <h1 className="text-2xl text-white font-bold mb-4">Search Bands</h1>
      <h2 className="text-base text-gray-200 font-normal "> {subText}</h2>
     </div>
      <Outlet context={{audioRef,mode,setMode}}/>
    </div>
  )
}
export default Home;