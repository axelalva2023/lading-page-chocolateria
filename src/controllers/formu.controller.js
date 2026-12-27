import { formChocolate } from "../model/formChocolate.js";

export const enviarFormulario = async (req, res) => {
    const cuerpo = req.body
    res.json(await formChocolate.create(cuerpo))
}