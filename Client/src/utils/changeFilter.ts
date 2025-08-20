import type { NavigateFunction } from "react-router-dom";
import {Filter} from "../types/filterEnum";

export const changeSearchingMode = (filterMode:Filter,navigate:NavigateFunction)=>{
  switch (filterMode) {
    case Filter.Genre:
      navigate("/genre");
      break;
    case Filter.Artist:
      navigate("/");
      break;
  }
}