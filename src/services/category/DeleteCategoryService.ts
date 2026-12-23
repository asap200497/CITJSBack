

import prismaClient from "../../prisma"

interface ItemRequest {
  grupo_id: string
}


class DeleteCategoryService {
    async execute(id:string ) {

      const grupo = await prismaClient.category.delete(
        {
          where: {
           id: id
          }
        });
        return { grupo }
         
    }
}

export { DeleteCategoryService }