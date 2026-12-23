

import prismaClient from "../../prisma"



class UpdateCategoryService {
    async execute(id: string, dados: any) {
        const { empresas = [], ...otherFields } = dados;

        // ✅ Ensure the category exists first
        const exists = await prismaClient.category.findUnique({
            where: { id },
            select: { id: true },
        });

        if (!exists) {
            throw new Error("Category not found");
        }

        // ✅ Proceed with update
        const categoria = await prismaClient.category.update({
            where: { id },
            data: {
                ...otherFields,
                empresas: {
                    deleteMany: {}, // clear existing links
                    create: empresas.map((empresaId: string) => ({
                        empresa_id: empresaId,
                    })),
                },
            },
            include: {
                empresas: {
                    select: {
                        empresas: {
                            select: {
                                id: true,
                                nomefantasia: true,
                            },
                        },
                    },
                },
            },
        });

        return {
            id: categoria.id,
            name: categoria.name,
            empresas: categoria.empresas.map((e) => e.empresas),
        };
    }
}
export { UpdateCategoryService }