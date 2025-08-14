import React, { useEffect, useRef, useState } from "react";
import { detailArtist, searchArtist } from "../services/artist";
import { type Artists,type ArtistImage, type Artist } from "../types/artitstsType";
import { FaSearch } from "react-icons/fa";
import { SkeletonLoader } from "../components/SkeletonLoader.tsx";

const getArtist = async (input:string,setArtists:React.Dispatch<React.SetStateAction<Artists[]>>)=>{
  setArtists([]);
  try {
    const result = await searchArtist(input);
    console.log(result);
    setArtists(()=>result);
  } catch (error) {
    console.log(error);
  }
}
const getArtistDetail = async (input:string,setDetailArtist:React.Dispatch<React.SetStateAction<Artist>>,setLoading:React.Dispatch<React.SetStateAction<boolean>>)=>{
  try {
    setLoading(true);
    const result = await detailArtist(input);
    setDetailArtist(()=>result);
    setLoading(false);
  } catch (error) {
    console.log(error);
  }
}

const subText = "Discover artists, explore their albums, and listen to previews";
interface MousePos{
  x:number,
  y:number
}
interface CardProps {
  title: string;
  imageUrl?: ArtistImage[];
  preview?:string,
  audioRef:React.RefObject<HTMLAudioElement>
}
const playAudio = (setPlayMusic:React.Dispatch<React.SetStateAction<boolean>>,audioRef:React.RefObject<HTMLAudioElement>,preview?:string,)=>{
  if( !audioRef.current && preview ) return;
  if(audioRef.current.src != preview )audioRef.current.src = preview || "";
  setPlayMusic((e)=>{
    if(!e){
      audioRef?.current?.play();
    }else{
      audioRef?.current?.pause();
    }
    return !e;
  });
}
const Card: React.FC<CardProps> = ({ title, imageUrl,preview,audioRef}) => {
  const [mousePos,setMousePos] = useState<MousePos>({x:0,y:0});
  const [visible,setVisible] = useState<boolean>(false);
  const [detailArtist,setDetailArtist] = useState<Artist>({});
  const [loading,setLoading] = useState<boolean>(false);
  const [playMusic,setPlayMusic] = useState<boolean>(false);

  useEffect(()=>{
    getArtistDetail(title,setDetailArtist,setLoading);
  },[title])
  useEffect(()=>{
    const audio = audioRef.current;
    if (!audio) return;

    const handleSrcChange = () => {
      setPlayMusic(preview == audio.src&&!audio.paused);
    };

    audio.addEventListener('loadeddata', handleSrcChange);

    return () => {
      audio.removeEventListener('loadeddata', handleSrcChange);
    };
  },[audioRef,preview])
  const handleEnded = () => {
    setPlayMusic(false);
  };
  audioRef.current?.addEventListener("ended", handleEnded);
  
  return (
    <>
    <div 
    onMouseMove={(e)=>{
      setMousePos({x:e.clientX,y:e.clientY});
    }}
    onMouseEnter={()=>setVisible(true)} 
    onMouseLeave={()=>setVisible(false)} 
    className={`bg-main 
     text-white rounded-4xl transition-all group hover:shadow-[0_0_20px_#386097]  overflow-hidden w-80 transform hover:scale-105 ${playMusic&&" scale-105 shadow-[0_0_20px_#386097] "}`}>
      {imageUrl && (
        <img src={imageUrl[0].url} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
      </div>
      <div className={`w-full scale-y-0 ${playMusic&&" max-h-40 scale-y-100 p-5"} group-hover:scale-y-100 group-hover:max-h-40 group-hover:duration-500 duration-450 group-hover:p-5 px-5 transition-all`}>
        <button onClick={()=>playAudio(setPlayMusic,audioRef,preview)} 
        className="border-variant border px-2 py-1 rounded-xl">{playMusic ? "Pause":"Preview"}</button>
      </div>
    </div>
    { visible &&
      (<>
      <div style={{
        top : mousePos.y + 10,
        left : mousePos.x + 10
      }} 
      className="bg-white rounded-3xl wrap-normal z-30 max-w-2xs h-fit gap-1 text-main p-4 font-bold fixed pointer-events-none flex flex-col">
        {loading?<SkeletonLoader/> :
        <>
          <p>
            {detailArtist.artistName}
            </p>
          <p className="text-xs font-normal">
            {detailArtist.content}
          </p>
          <div className="flex flex-wrap text-xs gap-1 items-center">
            <span className="font-bold">Genres : </span> 
            {
              detailArtist.genres?.map((genre)=><div className="font-medium rounded-xl border-variant border px-2 py-1">{genre}</div>)
            }
          </div>
        </>
          }
      </div>
      </>)
    }
    </>
  );
};

function Home(){
  const [input, setInput] = useState<string>("");
  const [artists,setArtists] = useState<Artists[]>([]);
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  return (
     <div className="mb-24 pb-20 ">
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
        <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {artists.map((e:Artists)=>{
            return <Card key={e.mbid} title={e.name} imageUrl={e.images} preview={e.preview} audioRef={audioRef}/>;
          })
        }
        </div> :
        <div></div>}
        
      </div>
    </div>
  )
}
export default Home;