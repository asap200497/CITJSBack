

import prismaClient from "../../prisma"

interface ItemRequest {
  funcionalidade_id: string
}


class DeleteFuncionalidadessService {
    async execute( { funcionalidade_id }  : ItemRequest ) {

      const Funcionalidade = await prismaClient.funcionalidades.delete(
        {
          where: {
           id: funcionalidade_id
          }
        });
        return { Funcionalidade }
         
    }
}

export { DeleteFuncionalidadessService }