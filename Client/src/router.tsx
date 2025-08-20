import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home"
import SearchArtist from "./pages/SearchArtist";
import SearchGenres from "./pages/SearchGenres";
const router = createBrowserRouter(
  [
    {
      path:"/",
      Component:Home,
      children:[
        {
          index:true,
          path:"/",
          Component:SearchArtist
        },
        {
          path:"/genre",
          Component:SearchGenres
        }
      ]
    }
  ]
)

export default router;