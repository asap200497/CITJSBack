import prismaClient from "../../prisma"
import { ListCategoryService } from "../category/ListCategoryService"
import { GetProductService } from "./GetProductService"

class ListProductsStatusService {
    async execute(status: ["ONLINE"], user_id: string, skip = 0, take = 10) {

        const lstcategorias = new ListCategoryService();

        const lst = await lstcategorias.execute(user_id);

        const where = {
            status: { in: status },
            category_id: {
                in: lst.map((cat) => cat.id),
            }
        }

        const products = await prismaClient.product.findMany({
            skip,
            take,
            where,
            select: {
                id: true,
            }
        });

        const data = [];
        const getproduto = new GetProductService();

        for (const element of products) {
            const { prices, ...produto } = await getproduto.execute(element.id, user_id);
            data.push(produto);
        }


        const total = await prismaClient.product.count({ where });

        return ({ data, total: total });
    }
}

export { ListProductsStatusService }

/*

       const products = await prismaClient.product.findMany({
            skip,
            take,
            where,
            select: {
                id: true,
                status: true,
                name: true,
                description: true,
                banner: true,
                originalbanner: true,
                items: {
                    select: {
                        quantity: true,
                        material: {
                            select: {
                                id: true,
                                produto: true,
                                insumo: true,
                                tangivel: true,
                                padrao: true,
                                custoproducao: {
                                    select: { descricao: true, valor: true },
                                },
                                empresamaterial: {
                                    select: { nomefantasia: true },
                                },
                                markupproducao: {
                                    select: { descricao: true, valor: true },
                                },
                            },
                        },
                    },
                },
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

        const enrichedProducts = await Promise.all(
            products.map(async (product) => {
                const {
                    enrichedItems: items,
                    total,
                    materialOptions,
                } = await calculateProductPricing(product);

                return {
                    ...product,
                    items,
                    total,
                    materialOptions,
                };
            })
        );

        */