import prismaClient from "../../prisma"


class DeleteTicketService {
    async execute( id: string) {


        
        const Ticket = await prismaClient.ticket.delete({
            where: {
                id: id
            }

        })
        return Ticket;
    }
}

export { DeleteTicketService }