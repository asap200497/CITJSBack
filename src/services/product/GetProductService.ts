import { Decimal, PrismaClientRustPanicError } from "@prisma/client/runtime/library";
import prismaClient from "../../prisma"
import { empresaService } from "../empresasService"
import { IpcNetConnectOpts } from "net";

class GetProductService {
    async execute(id: string, userid: string) {
        const consultas = await prismaClient.usuarioEmpresa.findFirst({ where: { user_id: userid }, orderBy: { created_at: "asc" } });
        const empresaraiz = consultas.empresa_id;

        const result = await prismaClient.$queryRawUnsafe<
            { nivel: number | null }[]
        >(`
        SELECT e.nivel
        FROM usuariosempresas ue
        JOIN empresas e ON ue.empresa_id = e.id
        WHERE ue.user_id = $1
        ORDER BY e.nivel ASC
        LIMIT 1
        `, userid);

        const posicao = result[0]?.nivel ?? null;

        const product = await prismaClient.product.findFirst({
            where: {
                id: id
            },
            select: {
                id: true,
                name: true,
                description: true,
                banner: true,
                status: true,
                pesoestimado: true,
                pesoreal: true,
                originalbanner: true,
                category_id: true,
                created_at: true,
                price: true,
                precointernet: true,
                category: {
                    select: {
                        id: true,
                        name: true,
                        empresas: {
                            select: {
                                empresas: {
                                    select: {
                                        id: true,
                                        empresapai_id: true,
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
                },
                prices: {
                    select: {
                        id: true,
                        nivel: true,
                        price: true,
                    },
                    orderBy: {
                        nivel: "asc"
                    }
                }



            },

        })



        return {
            ...product,
        };

    }

}



export { GetProductService }


