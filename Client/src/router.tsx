import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home"
import SearchArtist from "./pages/SearchArtist";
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
        }
      ]
    }
  ]
)

export default router;