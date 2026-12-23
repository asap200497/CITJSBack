

import prismaClient from "../../prisma"



class UpdateTicketService {
    async execute(  id   : string , dados: any , userid: string ) {
    
   
        const order = await prismaClient.ticket.update({
            where: {
                id: id
            },
            data: {
                ...dados, working_id: userid
           }
            
        });
        return order;
         
    }
}

export { UpdateTicketService }