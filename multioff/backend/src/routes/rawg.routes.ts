import { Router } from "express";
import { getRawgGames } from "../controllers/rawg.controller";

const router = Router();


router.get("/", getRawgGames);

export default router;
