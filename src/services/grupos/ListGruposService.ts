

import prismaClient from "../../prisma"


class ListGruposService {
    async execute( ) {

const grupos = await prismaClient.grupo.findMany({
      select: {
        id: true,
        nome: true,
        created_at: true,
        // usuariosGrupo: {
        //   select: {
        //     id: false,
        //     usuario: {
        //       select: {
        //         id: true,
        //         name: true,
        //         created_at: true,
        //       }
        //     }
        //   }
        // },
        funcionalidades: {      
          select: {
            id: true,
            funcionalidade: {
                select: {
                    id: true,
                    nome: true
                }
            } 
          }
        },
      }
    });
      
        return { data:  grupos };

    }
}

export { ListGruposService }