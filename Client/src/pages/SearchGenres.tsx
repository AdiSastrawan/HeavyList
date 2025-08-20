import { useOutletContext } from "react-router-dom";
import SearchArtistBar from "../components/SearchArtistBar";
import type { ContextType } from "../types/contextType";
import { useEffect, useState } from "react";
import genres from "../assets/genres.json"

type FilteredGenresType = {
  metal:string[];
  rock:string[];
  hardcore:string[];
}
export default function SearchGenres() {
  const [visibleDropGenre,setVisibleDropGenre] = useState<boolean>(false);
  const [searchedGenre,setSearchGenre]=useState<string>("");
  const {audioRef} = useOutletContext<ContextType>();
  const [filteredGenre,setFilteredGenre]=useState<FilteredGenresType>({metal:genres.metal,rock:genres.rock,hardcore:genres.hardcore})
  useEffect(()=>{
    const filterGenre =  Object.fromEntries(
      Object.entries(genres).map(([key, values]) => [
        key,
        values.filter(v => v.includes(searchedGenre))
      ])
      ) as FilteredGenresType;
    setFilteredGenre(filterGenre)
  },[searchedGenre,filteredGenre])
  return (
    <div className="flex flex-col relative justify-center items-center ">
        <SearchArtistBar currentMode="Genre" onClick={()=>{}} onChange={(input)=>{
          setSearchGenre(input)
        }}/>
        <div className="bg-gray-200 mt-8 rounded-lg p-2">
          <div className="flex gap-1 flex-row" >
          {
            Object.entries(filteredGenre).map(([key,values])=>(
              <>
              {values.length < 1 ? <></>:
               (<> 
               <div className="flex flex-col gap-2">
                <h2 className="text-md font-black px-2">{key}</h2>
                <div className="grid grid-cols-2 gap-2">
                  {values.map((genre)=>(
                    <div className="p-2 font-semibold rounded-2xl text-sm bg-background text-white">{genre}</div>
                  ))}
                </div>
                </div>
                <div className="h-full w-2 rounded-2xl bg-gray-900"></div>
                </>
                )
              }
              </>
            ))
          }
          </div>
        </div>
    </div>
  )
}