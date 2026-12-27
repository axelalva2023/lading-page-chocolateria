import { Schema, model } from "mongoose";

const formSchema = {
    nombre: String,
    apellido: String,
    correo: String,
    producto: String
}

export const formChocolate = model("formuu", formSchema);

