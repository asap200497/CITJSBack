

import prismaClient from "../../prisma"


class GetGruposService {
    async execute( id: string) {

const grupo = await prismaClient.grupo.findFirst({
  where: {
    id: id
  },
  select: {
    id: true,
    nome: true,
    // usuariosGrupo: {
    //   select: {
    //     id: false,
    //     usuario: {
    //       select: {
    //         id: true,
    //         name: true ,
    //         created_at: true,

    //       }
    //     }
    //   }
    // },
    funcionalidades: {      
      select: {
        id: false,
        funcionalidade: {
            select: {
                id: true,
                nome: true
            }
        } 
      }
    },
    usuariosGrupo: {
      select: {
        usuario: {
          select: {
            id: true,
            login: true,
          }
        }
        
      }
    }
  }
});
      
        return  grupo ;

    }
}

export { GetGruposService }