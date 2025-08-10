import express from "express";
import artistRoute from "./routes/artist.js";
import genreRoute from "./routes/genre.js";
import cors from "cors";
const app = express()
const port = 3000
app.use(cors({
  origin: 'http://localhost:5173', // your Vite dev server
  credentials: true, // if you need to send cookies or headers
}));
app.use(express.json());
app.use("/api/artist", artistRoute)
app.use("/api/genre", genreRoute)
app.listen(port, () => {
  console.log(`app listening on port ${port}`)
})