

import prismaClient from "../../prisma"



interface CreateGrupoRequest {
    funcionalidades?: string[];
    [key: string]: any; // Allow any additional fields
}


class AddCategoryService {
    async execute( dados : any ) {

    const { empresas = [], ...otherFields } = dados;


      const categoria = await prismaClient.category.create(
        {
          data: {
                ...otherFields,
                empresas : {
                    create: empresas.map((emp: string) => ({
                        empresa_id: emp,
                    }))
                }
          } ,
            include: {
                empresas: {
                    select: {
                        empresas: {
                            select: {
                                id: true,
                                nomefantasia: true,
                            }
                        }
                    }
                }
            }
        });
           return {
            id: categoria.id,
            name: categoria.name,
            empresas: categoria.empresas.map(ec => ec.empresas),
        };
         
    }
}

export { AddCategoryService }