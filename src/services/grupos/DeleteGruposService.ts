

import prismaClient from "../../prisma"

interface ItemRequest {
  grupo_id: string
}


class DeleteGruposService {
    async execute( { grupo_id }  : ItemRequest ) {

      const grupo = await prismaClient.grupo.delete(
        {
          where: {
           id: grupo_id
          }
        });
        return { grupo }
         
    }
}

export { DeleteGruposService }