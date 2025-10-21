import { Router } from "express";
import controladorPlaylist from "../controllers/PlayList.controller.js";

const rotutePlayList = Router();

rotutePlayList.get("/", controladorPlaylist.obtenerPlaylist);

export default rotutePlayList;