import prismaClient from "../../prisma"
import { empresaService } from "../empresasService"
import { userService } from "../userService"

class ListTicketsStatusService {
    async execute(status: string, user_id: string) {

        const lst = await userService.getRelatedUsers(1, 200, user_id);

        const where = (status == "ANALISEINTERNA" ?
            { status: status, working_id: user_id } :
            { status: status })

        const Tickets = await prismaClient.ticket.findMany({
            where,
            select: {
                id: true,
                status: true,
                numero: true,
                descricao: true,
                banner: true,
                originalbanner: true,
                created_at: true,
                usuario_id: true,
                produtos: {
                    select: {
                        id: true,
                        name: true,
                        originalbanner: true,
                        category: {
                            select: {
                                name: true
                            }
                        }
                    }
                },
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