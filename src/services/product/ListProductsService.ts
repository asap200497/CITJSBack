import prismaClient from "../../prisma";
import { ListCategoryService } from "../category/ListCategoryService";

class ListProductsService {
    async execute(user_id: string) {
        const lstcategorias = new ListCategoryService();
        const lst = await lstcategorias.execute(user_id);

        const products = await prismaClient.product.findMany({
            where: {
                category_id: {
                    in: lst.map((cat) => cat.id),
                },
            },
            select: {
                id: true,
                status: true,
                name: true,
                description: true,
                banner: true,
                originalbanner: true,
                category_id: true,
                created_at: true,
                price: true,
                category: {
                    select: {
                        id: true,
                        name: true,
                        empresas: {
                            select: {
                                empresas: {
                                    select: {
                                        id: true,
                                        empresapai_id: true,
                                        nomefantasia: true,
                                    },
                                },
                            },
                        },
                    },
                },
                mensagens: {
                    select: {
                        created_at: true,
                        mensagem: true,
                    },
                },
            },
        });


        return products;
    }
}

export { ListProductsService };
