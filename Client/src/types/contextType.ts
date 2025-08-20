import type { NavigateFunction } from "react-router-dom"
import type { Artists } from "./artitstsType"
import type { Filter } from "./filterEnum"

export type ContextType = {
  artists:Artists[],
  audioRef:React.RefObject<HTMLAudioElement>,
  mode:Filter,
  setMode:React.Dispatch<React.SetStateAction<Filter>>,
  filterValues : number[],
}