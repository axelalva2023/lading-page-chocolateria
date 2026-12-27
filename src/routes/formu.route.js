import { Router } from "express";
import { enviarFormulario } from "../controllers/formu.controller.js";

const router = Router();

router.post("/", enviarFormulario)

export default router;