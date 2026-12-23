
import prismaClient from "../../prisma"

interface CategoryRequest {
    name: string;
}

class CreateCategoryService {
    async execute( dados: any) {
      

        const category = await prismaClient.category.create(dados);
        return category;
    }

}

export { CreateCategoryService }
