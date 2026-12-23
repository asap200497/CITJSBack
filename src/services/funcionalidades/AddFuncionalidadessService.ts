

import prismaClient from "../../prisma"
import { FuncionalidadeRequest } from "./FuncionalidadesRequest"

class AddFuncionalidadesService {
    async execute( { nome  } : FuncionalidadeRequest ) {

      const funcionalidade = await prismaClient.funcionalidades.create(
        {
        data: {
          nome: nome}
        });
        return { funcionalidade }
         
    }
}

export { AddFuncionalidadesService }