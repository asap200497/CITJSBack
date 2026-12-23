import prismaClient from "../../prisma"


class GetTicketService {
    async execute( id: string) {


        const Ticket = await prismaClient.ticket.findFirst({
            where: {
                id: id
            }, 
            select: {
                id: true,
                descricao: true,
                banner: true,
                numero: true,
                originalbanner: true,
                created_at: true,
                mensagens: {
                    select: {
                        created_at: true,
                        mensagem: true
                    }
                }

                
            },

        })

        return Ticket;
    }
}

export { GetTicketService }