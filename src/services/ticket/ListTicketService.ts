import { Category } from "@prisma/client";
import prismaClient from "../../prisma"


class ListTicketsService {
    async execute( user_id : string) {



        const Tickets = await prismaClient.ticket.findMany({
       
            select: {
                id: true,
                status: true,
                descricao: true,
                banner: true,
                numero: true,
                originalbanner: true,
                usuario_id: true,
                created_at: true,
                usuarios: {
                    select: {
                            name: true,
                            empresa: {
                                select : {
                                    empresa: {
                                        select: {
                                            nomefantasia: true,
                                        }
                                    }

                                }
                            }
                   }
                },
                mensagens: {
                    select: {
                        created_at: true,
                        mensagem: true
                    }
                }

                
            },

        })


        return Tickets;
    }
}

export { ListTicketsService }