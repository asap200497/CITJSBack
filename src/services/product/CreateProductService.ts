

import { connect } from "net";
import prismaClient from "../../prisma"

interface ProductRequest {
    name: string;
    price: string;
    description: string;
    banner: string;
    category_id: string;
}

class CreateProductService {
    async execute(data: any) {
        const { items = [], ...otherFields } = data;

        const product = await prismaClient.product.create({
            data: {
                ...otherFields,
                items: {
                    create: items.map((item: { material_id: string; quantity: number }) => ({
                        material: { connect: { id: item.material_id } },
                        quantity: parseInt(String(item.quantity), 10)
                    })),
                },
            },
        });

        return { product };
    }
}

export { CreateProductService }