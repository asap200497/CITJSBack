

import prismaClient from "../../prisma"


class CreateProductMensagemService {
    async execute( data: any) {

        const mensagem = await prismaClient.mensagensProduct.create({
            data: data
        });

        return { mensagem }

    }

}

export { CreateProductMensagemService }