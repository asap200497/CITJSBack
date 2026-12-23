
import { Decimal } from "@prisma/client/runtime/library";
import prismaClient from "../../prisma"

interface CategoryRequest {
    name: string;
}

class DetailCategoryService {
    async execute(id_categoria: string) {
        // Step 1: Get empresa_ids linked to the user

                // Step 2: Get categories linked to these empresas
        const categorias = await prismaClient.category.findFirst({
        where: {
            id: id_categoria
        },
        select: {
            id: true,
            name: true,
            created_at: true,
            empresas: {
            select: {
                empresas: {
                select: {
                    id: true,
                    nomefantasia: true
                }
                }
            }
            }
        }
        });
        if (!categorias) return null;

        const flattened = {
            id: categorias.id,
            name: categorias.name,
            created_at: categorias.created_at,

            empresas: categorias.empresas.map(rel => rel.empresas),
        };

        return flattened;

    }
}

export { DetailCategoryService }