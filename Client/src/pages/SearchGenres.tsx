import { useOutletContext } from "react-router-dom";
import SearchArtistBar from "../components/SearchArtistBar";
import type { ContextType } from "../types/contextType";
import { useEffect, useState } from "react";
import genres from "../assets/genres.json"
import type { Artists } from "../types/artitstsType";
import { searchArtistByGenre } from "../services/genre";
import CardArtist from "../components/CardArtist";
import { CardLoader } from "../components/SkeletonLoader";

type FilteredGenresType = {
  metal:string[];
  rock:string[];
  hardcore:string[];
}
type GetArtistProp={
  input:string,
  setArtists:React.Dispatch<React.SetStateAction<Artists[]>>,
  setLoading:React.Dispatch<React.SetStateAction<boolean>>,
  setMessage:React.Dispatch<React.SetStateAction<string>>
}
const getArtistByGenre = async({input,setArtists,setMessage,setLoading}:GetArtistProp)=>{
  setArtists([]);
  setMessage("")
  try {
    setLoading(true);
    const response = await searchArtistByGenre(input);
    setLoading(false);
    
    setArtists(response);
    console.log(response);
  } catch (error) {
    console.log(error)
  }
}

export default function SearchGenres() {
  const [artists,setArtists] = useState<Artists[]>([]);
  const [visibleDropGenre,setVisibleDropGenre] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [message,setMessage] = useState<string>("");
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
  },[searchedGenre])
  return (
    <div className="flex flex-col relative justify-center items-center ">
        <SearchArtistBar currentMode="Genre" onClick={()=>{}} onChange={()=>{
          setVisibleDropGenre(true);
        }} input={searchedGenre} setInput={setSearchGenre}/>
        {
          (searchedGenre != "" && visibleDropGenre == true )&&
          <div className="bg-gray-200 absolute top-8 mt-2 z-20 rounded-lg ">
            <div className="flex gap-1 flex-row" >
            {
              Object.entries(filteredGenre).map(([key,values])=>(
                <>
                {values.length < 1 ? <></>:
                (<> 
                <div className="flex flex-col gap-2 p-2 m-2">
                  <h2 className="text-md font-black px-2">{key}</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {values.map((genre)=>(
                      <div onClick={()=>
                        {
                          setSearchGenre(genre);
                          setVisibleDropGenre(false);
                          getArtistByGenre({input:genre,setArtists,setLoading,setMessage})
                        }} 
                      className="p-2 font-semibold cursor-pointer rounded-2xl text-sm bg-background text-white">{genre}</div>
                    ))}
                  </div>
                  </div>
                  </>
                  )
                }
                </>
              ))
            }
            </div>
          </div>
        }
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
    </div>
  )
}