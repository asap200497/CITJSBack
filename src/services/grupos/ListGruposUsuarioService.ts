

import prismaClient from "../../prisma"

//Lista grupos ligados ao usuario atual indicado peo parametro
class ListGruposUsuarioService {
    async execute(id: string) {

    const grupos = await prismaClient.grupo.findMany({
      where: {
        usuariosGrupo: {
          some: {
            user_id: id,
          },
        },
      },
      select: {
        id: true,
        nome: true,
        created_at: true,
      },
    });
      
        return  { data: grupos } ;

    }
}

export { ListGruposUsuarioService }