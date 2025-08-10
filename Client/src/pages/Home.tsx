import { useState } from "react";
import { searchArtist } from "../services/artist";
import type { Artists } from "../types/artitstsType";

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
const subText = "Discover artists, explore their albums, and listen to previews";
interface CardProps {
  title: string;
  imageUrl?: string;
}

const Card: React.FC<CardProps> = ({ title, imageUrl }) => {
  return (
    <div className="bg-main  text-white rounded-4xl transition-all hover:shadow-[0_0_20px_#386097] overflow-hidden w-80 transform hover:scale-105">
      {imageUrl && (
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
      </div>
    </div>
  );
};

function Home(){
  const [input, setInput] = useState<string>("")
  const [artists,setArtists] = useState<Artists[]>([])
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
          value={input}
          className="p-2  text-white font-light focus:outline-none"
          placeholder="Enter band name..."
          />
        <button onClick={()=>{
          getArtist(input,setArtists);
        }} className="  hover:bg-variant/50 focus:outline-none focus:ring-2 focus:ring-blue-500 duration-450 transition-all relative font-semibold px-4 py-2 rounded-r-2xl before:absolute before:top-1.5 before:left-0 before:bg-gray-400/20 before:h-3/4 before:w-[2px] before:content-['']">
          Search
        </button>
      </div>
     </div>
      <div className="flex w-full justify-center">
        {artists.length >0 ?
        <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {artists.map((e:Artists)=>{
            return <Card  title={e.name} imageUrl={e.images[0].url}/>;
          })
        }
        </div> :
        <div></div>}
        
      </div>
    </div>
  )
}
export default Home;