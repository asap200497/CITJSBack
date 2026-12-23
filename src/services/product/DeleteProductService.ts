import prismaClient from "../../prisma"


class DeleteProductService {
    async execute( id: string) {


        
        const product = await prismaClient.product.delete({
            where: {
                id: id
            }

        })
        return product;
    }
}

export { DeleteProductService }