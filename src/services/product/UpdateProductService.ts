

import { connect } from "http2";
import prismaClient from "../../prisma"



class UpdateProductService {
    async execute(id: string, dados: any) {


        const { items, prices, category_id, ...safeData } = dados;
        const data: any = {
            ...safeData,
            category: {
                connect: { id: category_id }
            }
        };
        if (items) {
            data.items = {
                deleteMany: {},
                create: items.map((item) => ({
                    material: { connect: { id: item.material_id } },
                    quantity: parseInt(String(item.quantity), 10)
                }))
            };
        }
        if (prices) {
            data.prices = {
                deleteMany: {},
                create: prices.map((price) => ({
                    price: price.price,
                    nivel: price.nivel
                }))
            }

        }

        const product = await prismaClient.product.update({
            where: {
                id: id
            },
            data
        });


        return product;
    }
}

export { UpdateProductService }