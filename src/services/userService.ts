import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const userService = {
    getAll: async (skip = 0, take = 10) =>  {
       const dados = await prisma.user.findMany({
            skip,
            take,
            select: {
                id: true,
                login: true,
                cpf: true,
                name: true,
                email: true,
                endereco: true,
                estado: true,
                numero: true,
                complemento: true,
                pais: true,
                trocarsenha: true,
                telefone1: true,
                telefone2: true,
                created_at: true,
                updated_at: true,
                lastchange: true,
                logincount: true,
                grupos: {
                    select: {
                        grupo : true
                    } 
                },
                empresa: {
                    select: {
                        empresa: {
                            select: {
                                id: true,
                                nomefantasia: true
                            }
                        }
                    }
                }

            },
        });
        return{data: dados}
    },

    getById: (id: string) =>
        prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                login: true,
                cpf: true,
                name: true,
                email: true,
                endereco: true,
                estado: true,
                numero: true,
                complemento: true,
                pais: true,
                trocarsenha: true,
                telefone1: true,
                telefone2: true,
                created_at: true,
                updated_at: true,
                lastchange: true,
                logincount: true,
                grupos: {
                    select: {
                        grupo : true
                    } 
                },
                empresa: {
                    select: {
                        empresa: {
                            select: {
                                 id: true,
                                 nomefantasia: true
                            }
                        }
                    }
                }
            },
        }),
        getRelatedUsers: async (skip = 0, take = 10, id: string) => {
            const empresas = await prisma.usuarioEmpresa.findMany({
                where: {
                    user_id: id
                },
                select: {
                    empresa_id: true
                }
            });
            const empresaIds = empresas.map(e => e.empresa_id);
            const users = prisma.user.findMany({
            where: {
                empresa: {  // ✅ correct name based on your model
                    some: {
                        empresa_id: { in: empresaIds }
                    }
                }
            },
            select: {
                id: true,
                login: true,
                name: true,
                // cpf: true,
                // email: true,
                // endereco: true,
                // estado: true,
                // numero: true,
                // complemento: true,
                // pais: true,
                // trocarsenha: true,
                // telefone1: true,
                // telefone2: true,
                // created_at: true,
                // updated_at: true,
                // lastchange: true,
                // logincount: true,
                 grupos: {
                    select: {
                         grupo : {
                            select: {
                                nome: true
                            }
                         }
                     } 
                },
            },
        })
        return (users);
   },
    getByCPF: (cpf: string) => {

        return prisma.user.findUnique({
            where: { cpf: cpf },
            select: {
                id: true,
                login: true,
                cpf: true,
                name: true,
            },
        })
    }
    ,
    create: (data: any) =>
        prisma.user.create({
            data,
        }),

    update: (id: string, data: any) =>
        prisma.user.update({
            where: { id },
            data,
        }),

    delete: (id: string) =>
        prisma.user.delete({
            where: { id },
        }),
};