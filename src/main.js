import express from "express";
import mongoose from "mongoose";
import __dirname from "./utils.js"
import handlebars from "express-handlebars";
import cors from "cors";
import formuRouter from "./routes/formu.route.js"
import dotenv from "dotenv";

const servidor = express();

dotenv.config();

const httpServer = servidor.listen(process.env.PORT, () => console.log("Servidor corriendo exitosamente")); mongoose.connect(process.env.MONGO_URI, {dbName: "formu"}).then(() => console.log("Conectado a MONGODB"))

servidor.use(express.json());

servidor.use(cors());

servidor.engine("handlebars", handlebars.engine({
    defaultLayout: "main",
    layoutsDir: __dirname + "/views/layout"
}))
servidor.set("view engine", "handlebars")
servidor.set("views", __dirname + "/views")

servidor.use(express.static(__dirname + "/../public")); 

servidor.use("/formulario", formuRouter)

