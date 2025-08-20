import { useOutletContext, type NavigateFunction } from "react-router-dom"
import type { Artist, ArtistImage, Artists } from "../types/artitstsType"
import { useEffect, useState } from "react";
import { CardLoader, SkeletonLoader } from "../components/SkeletonLoader";
import { FaPause, FaPlay, FaSearch } from "react-icons/fa";
import { detailArtist, searchArtist } from "../services/artist";
import SearchArtistBar from "../components/SearchArtistBar";
import type { ContextType } from "../types/contextType";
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

export default function SearchArtist (){
  const [loading, setLoading] = useState<boolean>(false);
  const [message,setMessage] = useState<string>("");
  const [artists,setArtists] = useState<Artists[]>([]);
  const {audioRef} = useOutletContext<ContextType>();
  return (
    <>
    <div className="flex flex-col relative justify-center items-center ">
     <SearchArtistBar currentMode="Artist" onClick={(input)=>{
      getArtist(input,setArtists,setLoading,setMessage);
     }}/>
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
                  return <Card key={e.mbid} title={e.name} imageUrl={e.images} preview={e.preview} audioRef={audioRef}/>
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
        className="border-variant border px-4 py-2 rounded-xl">{playMusic ? <FaPause/>:<FaPlay />}</button>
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