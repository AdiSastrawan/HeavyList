import { createBrowserRouter, useParams } from "react-router-dom";
import Home from "./pages/Home"
import SearchArtist from "./pages/SearchArtist";
import SearchGenres from "./pages/SearchGenres";
import ArtistDetail from "./pages/ArtistDetail";
import { detailArtist } from "./services/artist";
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
    },
    {
      path:"/artist/:artist",
      loader: async ({params}) => {
      return { response: await detailArtist(params.artist||"") };
      },
      Component:ArtistDetail
    }
  ]
)

export default router;