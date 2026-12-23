

import prismaClient from "../../prisma"
import {FuncionalidadeRequest} from "./FuncionalidadesRequest"

class UpdateFuncionalidadesService {
    async execute(  id   : string , dados: FuncionalidadeRequest) {

        const order = await prismaClient.funcionalidades.update({
            where: {
                id: id
            },
            data: {
                nome: dados.nome
            }
        });
         
    }
}

export { UpdateFuncionalidadesService }