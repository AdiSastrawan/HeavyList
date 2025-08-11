import React, { useEffect, useState } from "react";
import { detailArtist, searchArtist } from "../services/artist";
import { type Artists,type ArtistImage, type Artist } from "../types/artitstsType";
import { FaSearch } from "react-icons/fa";

const getArtist = async (input:string,setArtists:React.Dispatch<React.SetStateAction<Artists[]>>)=>{
  try {
    const result = await searchArtist(input);
    console.log(result);
    setArtists(()=>result);
  } catch (error) {
    console.log(error);
    setArtists([]);
  }
}
const getArtistDetail = async (input:string,setDetailArtist:React.Dispatch<React.SetStateAction<Artist>>)=>{
  try {
    const result = await detailArtist(input);
    setDetailArtist(()=>result);
  } catch (error) {
    console.log(error);
  }
}

const subText = "Discover artists, explore their albums, and listen to previews";
interface CardProps {
  title: string;
  imageUrl?: ArtistImage[];
}
interface MousePos{
  x:number,
  y:number
}
const Card: React.FC<CardProps> = ({ title, imageUrl }) => {
  const [mousePos,setMousePos] = useState<MousePos>({x:0,y:0});
  const [visible,setVisible] = useState<boolean>(false);
  const [detailArtist,setDetailArtist] = useState<Artist>({});
  useEffect(()=>{
    getArtistDetail(title,setDetailArtist);
  },[])
  return (
    <>
    <div 
    onMouseMove={(e)=>{
      setMousePos({x:e.clientX,y:e.clientY});
    }}
    onMouseEnter={()=>setVisible(true)} 
    onMouseLeave={()=>setVisible(false)} 
    className="bg-main text-white rounded-4xl transition-all hover:shadow-[0_0_20px_#386097] overflow-hidden w-80 transform hover:scale-105">
      {imageUrl && (
        <img src={imageUrl[0].url} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
      </div>
    </div>
    { visible && 
      (<div style={{
        top : mousePos.y,
        left : mousePos.x
      }} 
      className="bg-white rounded-3xl wrap-normal max-w-2xs h-fit text-main p-4 font-bold fixed pointer-events-none flex flex-col">
          <p>
            {detailArtist.artistName}
            </p>
          <p className="text-sm font-light">
            {detailArtist.content}
          </p>
      </div>)
    }
    </>
  );
};

function Home(){
  const [input, setInput] = useState<string>("");
  const [artists,setArtists] = useState<Artists[]>([]);

  return (
     <div className="mb-12 ">
     <div className="flex flex-col relative justify-center items-center min-h-[280px] mt-12 ">
      <div className="absolute animate-pulse [animation-duration:8s] bg-sky-400/50  w-64 ml-2 blur-3xl top-10 h-48 -z-10"></div>
      <h1 className="text-2xl text-white font-bold mb-4">Search Bands</h1>
      <h2 className="text-base text-gray-200 font-normal mb-6"> {subText}</h2>
      <div className="flex text-white items-center rounded-2xl z-10 focus-within:shadow-[0_0_45px_#386097]   shadow-[0_0_30px_#0046FF] duration-1000 hover:duration-500 hover:shadow-[0_0_45px_#386097] transition-all">
        <div className="rounded-xl relative after:absolute after:py-2  after:h-3/4 after:top-1.5 after:right-0 after:bg-gray-400/20 after:w-[2px] px-4 py-2 font-semibold after:content-['']">Artist</div>
        <input
          type="text"
          onChange={(e)=>setInput(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key == "Enter") getArtist(input,setArtists);
          }}
          value={input}
          className="p-2  text-white font-light focus:outline-none"
          placeholder="Enter band name..."
          />
        <button onClick={()=>{
          getArtist(input,setArtists);
        }} className="  focus:outline-none group focus:ring-2 focus:ring-blue-500 duration-450 transition-all relative font-semibold px-4 py-2 rounded-r-2xl before:absolute before:top-0.5 before:left-0 before:bg-gray-400/20 before:h-11/12 before:rounded-2xl before:w-[2px] before:content-['']">
            <FaSearch className=" group-hover:text-elegant transition-colors duration-450"/>
        </button>
      </div>
     </div>
      <div className="flex w-full justify-center">
        {artists.length >0 ?
        <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {artists.map((e:Artists,i)=>{
            return <Card key={i} title={e.name} imageUrl={e.images}/>;
          })
        }
        </div> :
        <div></div>}
        
      </div>
    </div>
  )
}
export default Home;