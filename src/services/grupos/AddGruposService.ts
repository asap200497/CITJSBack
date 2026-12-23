

import prismaClient from "../../prisma"
import {GrupoRequest} from "./GrupoRequest"


interface CreateGrupoRequest {
    funcionalidades?: string[];
    [key: string]: any; // Allow any additional fields
}


class AddGruposService {
    async execute( dados : any ) {
    const { funcionalidades = [], ...otherFields } = dados;


      const grupo = await prismaClient.grupo.create(
        {
          data: { 
              ...otherFields,
              funcionalidades: {
                create : funcionalidades.map((funcionalidade_id) => ({
                  funcionalidade: {
                    connect: {id: funcionalidade_id}
                  }
                })
                
                )
              }

        }
        });
        return { grupo }
         
    }
}

export { AddGruposService }