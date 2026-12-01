import { connAdmin } from "../config/database";
import UsuarioModel from "../models/usuarioModel";

class UsuarioService {
    static async listarDocentes() {
        const docentes = await UsuarioModel.listarDocentes();
        const docentesComDados = await Promise.all(
            docentes.map(async itemDoc => {
                const {
                    data,
                    error
                } = await connAdmin.auth.admin.getUserById(itemDoc.id_usuario)
                if (error) {
                    throw error;
                }
                return {
                    id_usuario: itemDoc.id_usuario,
                    nome: data.user.user_metadata?.name
                    
                }
            })
        );
    }
}

export default UsuarioService;