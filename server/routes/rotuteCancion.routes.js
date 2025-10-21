import { Router } from "express";
import controladorCancion from "../controllers/Cancion.controller.js";

const rotuteCancion = Router();

rotuteCancion.get("/", controladorCancion.obtenerCancion);

export default rotuteCancion;
