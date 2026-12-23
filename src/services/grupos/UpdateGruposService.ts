

import prismaClient from "../../prisma"
import {GrupoRequest} from "./GrupoRequest"


class UpdateGruposService {
    async execute(  id   : string , dados: any ) {
    
        const { funcionalidades } = dados;
    
        const order = await prismaClient.grupo.update({
            where: {
                id: id
            },
            data: {
                ...dados,
                funcionalidades: {
                    deleteMany: {},
                    create: funcionalidades.map((funcid: string) => ({ 
                        funcionalidade: { connect: { id: funcid } } 
                    } ))
                }           
            },
            include: {
                funcionalidades: { 
                    include: { funcionalidade: true}
                }
            }
            
        });
        return order;
         
    }
}

export { UpdateGruposService }