import prismaClient from "../../prisma"
import { GetProductService } from "../product/GetProductService"
import { empresaService } from "../empresasService"
import { Decimal } from "@prisma/client/runtime/library";

class PostTicketClose {
    async execute(idticket: string, userid: string) {

        const produtos = await prismaClient.product.findMany({
            where: { ticket_id: idticket },
            select: {
                id: true,
                category: {
                    select: {
                        empresas: {
                            select: {
                                empresas: {
                                    select: {
                                        id: true,
                                        nomefantasia: true,
                                        empresapai_id: true,
                                        tier: {
                                            select: {
                                                multiplicador: true,
                                            }
                                        }
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        for (const prod of produtos) {
            let empresapai = "";
            for (const empresaRel of prod.category.empresas) {
                if (empresaRel.empresas.empresapai_id == null) {
                    empresapai = empresaRel.empresas.id;
                    let contrato = await prismaClient.contratos.findFirst({
                        where: {
                            empresa_id: empresaRel.empresas.id,
                            ativo: true
                        }
                    });

                    if (!contrato) {

                        contrato = await prismaClient.contratos.create({
                            data: {
                                ativo: true,
                                empresa_id: empresaRel.empresas.id,
                                descricao: "Criado automaticamente",
                                vencimento: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), // +1 year
                            }
                        });

                    }
                }
            }
        }

        const ticketret = await prismaClient.ticket.update({
            where: { id: idticket },
            data: { working_id: userid, status: "FINALIZADO", },
        });

        return ticketret;
    }
}

export { PostTicketClose }
