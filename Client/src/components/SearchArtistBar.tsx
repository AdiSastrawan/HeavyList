import { useState } from "react";
import { Filter } from "../types/filterEnum";
import { changeSearchingMode } from "../utils/changeFilter";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

type SearchArtistBarProps = {
  currentMode: string;
  onClick: (value:string) => void;
  onChange?: (value:string) => void | null;
  input: string,
  setInput: React.Dispatch<React.SetStateAction<string>>
};

export default function SearchArtistBar({currentMode,onClick,onChange,input,setInput}:SearchArtistBarProps){
  const [dropMode,setDropMode] = useState<boolean>(false);
  const navigate = useNavigate();
  const filterValues = Object.values(Filter).filter(v => typeof v === "number");
  return (
    <div className="flex text-white items-center rounded-2xl z-10 focus-within:shadow-[0_0_45px_#386097]   shadow-[0_0_30px_#0046FF] duration-1000 hover:duration-500 hover:shadow-[0_0_45px_#386097] transition-all">
            <div onClick={()=>{setDropMode(true)}} className={`rounded-xl z-10 cursor-pointer relative after:absolute after:py-2  after:h-3/4 after:top-1.5 after:right-0 after:bg-gray-400/20 after:w-[2px] px-4 py-2 font-semibold after:content-['']`}>
              {currentMode}
              <div  className={`rounded-br-xl rounded-bl-xl rounded-tl-xl cursor-pointer top-0 left-0 w-full z-20  transition-all duration-300 ease-in-out absolute bg-[#093140] font-semibold overflow-hidden ${
        dropMode ? "max-h-32 opacity-100 " : "max-h-0 opacity-0"
      }`}>
                <ul>
                  {filterValues.map((e,i)=>{
                    return(<li key={i} className="hover:text-shadow-lg hover:text-shadow-black  px-4 py-2 transition-all " onClick={(ev)=>
                    {
                       ev.stopPropagation()
                      setDropMode(false);
                      changeSearchingMode(e,navigate);
                      }}>
                      {Filter[e]}
                    </li>)
                  })}
                </ul>
              </div>
            </div>
            <input
              type="text"
              onChange={(e)=>
                {
                  setInput(e.target.value)
                  if(onChange)onChange(e.target.value);
                }
              }
              onKeyDown={(e)=>{
                if(e.key == "Enter")onClick(input);
              }}
              value={input}
              className="p-2  text-white font-light focus:outline-none"
              placeholder={ `Enter ${currentMode.toLowerCase()} name.....`}
              />
            <button onClick={()=>{
              onClick(input)
            }} className="  focus:outline-none group focus:ring-2 focus:ring-blue-500 duration-450 transition-all relative font-semibold px-4 py-2 rounded-r-2xl before:absolute before:top-0.5 before:left-0 before:bg-gray-400/20 before:h-11/12 before:rounded-2xl before:w-[2px] before:content-['']">
                <FaSearch className=" group-hover:text-elegant transition-colors duration-450"/>
            </button>
    </div>
  )
}