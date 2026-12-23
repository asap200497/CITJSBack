import prismaClient from "../../prisma"
import { empresaService } from "../empresasService"
import { userService } from "../userService"

class ListTicketsStatusService {
    async execute(status: string, user_id: string) {

        const lst = await userService.getRelatedUsers(1, 200, user_id);

        const Tickets = await prismaClient.ticket.findMany({
            where: {
                status: status,
                usuario_id: {
                    in: lst.map((e) => e.id),
                }
            },
            select: {
                id: true,
                status: true,
                numero: true,
                descricao: true,
                banner: true,
                originalbanner: true,
                created_at: true,
                usuario_id: true,
                produtos: true,
                usuarios: {
                    select: {
                        name: true,
                        empresa: {
                            select: {
                                empresa: {
                                    select: {
                                        nomefantasia: true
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

export { ListTicketsStatusService }