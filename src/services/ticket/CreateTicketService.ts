

import prismaClient from "../../prisma"

interface TicketRequest {
    name: string;
    price: string;
    description: string;
    banner: string;
    category_id: string;
}

class CreateTicketService {
    async execute( data: any, userid: string) {

        const dados = await prismaClient.ticket.create({
            data: { ...data, usuario_id: userid }
        });

        return { dados }

    }

}

export { CreateTicketService }