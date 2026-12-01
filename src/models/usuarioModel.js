import { connAdmin } from "../config/database";

class UsuarioModel {
    static async listarDocentes () {
        const {
            data,
            error
        } =  await connAdmin.from("usuario").select("*").eq("perfil_usuario", "Docente").eq("ativo", true);
        if (error) {
            throw error;
        }
        return data;
    }
    //listarAuxiliares()
}

export default UsuarioModel;