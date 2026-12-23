
import { Decimal } from "@prisma/client/runtime/library";
import prismaClient from "../../prisma"

interface CategoryRequest {
    name: string;
}

class ListCategoryTicketService {
    async execute(id_ticket: string) {

    const ticket = await prismaClient.ticket.findUnique({
        where: { id: id_ticket },
        select: {
            usuarios: {
                select: {
                    id: true,
                    empresa: {
                        select: {
                            empresa_id: true,
                        },
                    },
                },
            },
        },
    });
        if (!ticket) throw new Error("Ticket not found");

    const empresaIds = ticket.usuarios.empresa.map((e) => e.empresa_id);

    // Step 2: Find categories linked to those empresas
    const categories = await prismaClient.category.findMany({
        where: {
            empresas: {
                some: {
                    empresa_id: {
                        in: empresaIds,
                    },
                },
            },
        },
    });

    return categories;
    }
}

export { ListCategoryTicketService }