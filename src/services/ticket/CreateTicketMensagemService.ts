

import prismaClient from "../../prisma"


class CreateTicketMensagemService {
    async execute( data: any) {

        const mensagem = await prismaClient.mensagensTicket.create({
            data: data
        });

        return { mensagem }

    }

}

export { CreateTicketMensagemService }