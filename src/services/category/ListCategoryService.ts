
import { Decimal } from "@prisma/client/runtime/library";
import prismaClient from "../../prisma"

interface CategoryRequest {
    name: string;
}

class ListCategoryService {
    async execute(id_usuario: string) {
        // Step 1: Get empresa_ids linked to the user
        const usuarioEmpresas = await prismaClient.usuarioEmpresa.findMany({
            where: { user_id: id_usuario },
            select: { empresa_id: true },
        });

        const empresaIds = usuarioEmpresas.map(ue => ue.empresa_id);

                // Step 2: Get categories linked to these empresas
        const categorias = await prismaClient.category.findMany({
              where: {
                    empresas: {
                    some: {
                        empresa_id: {
                            in: empresaIds
                        }
                    }
                    }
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
        const cleanResult = categorias.map(categoria => ({
        id: categoria.id,
        name: categoria.name,
        created_at: categoria.created_at,
        empresas: categoria.empresas.map(rel => rel.empresas),
        }));
        return cleanResult;
    }
}

export { ListCategoryService }