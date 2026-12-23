import { PrismaClient } from '@prisma/client';
//import { connect } from 'http2';

const prisma = new PrismaClient();

async function getfuncionalidade(userid: string) {
    const empresas = await prisma.empresas.findMany({
        where: {
            usuariosEmpresa: {
                some: {
                    user_id: userid,
                },
            },
        },
        select: {
            id: true,
            nomefantasia: true,
            created_at: true,
            usuariosEmpresa: {
                where: {
                    user_id: userid,
                },
                select: {
                    usuario: {
                        select: {
                            grupos: {
                                select: {
                                    grupo: {
                                        select: {
                                            funcionalidades: {
                                                select: {
                                                    funcionalidade: {
                                                        select: {
                                                            id: true,
                                                            nome: true,
                                                        },
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        }, orderBy: {
            created_at: 'desc'
        }
    });


    const flattened = empresas.map((empresa) => {
        const funcionalidadesMap = new Map<string, { id: string; nome: string }>();

        empresa.usuariosEmpresa.forEach((ue) => {
            ue.usuario.grupos.forEach((g) => {
                g.grupo.funcionalidades.forEach((f) => {
                    const func = f.funcionalidade;
                    if (func?.id) {
                        funcionalidadesMap.set(func.id, func);
                    }
                });
            });
        });

        return {
            id: empresa.id,
            nomefantasia: empresa.nomefantasia,
            created_at: empresa.created_at,
            funcionalidades: Array.from(funcionalidadesMap.values()),
        };
    });

    // ✅ Sort by created_at
    return flattened.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

}




export const empresaService = {
    getAll: (skip = 0, take = 10) =>
        prisma.empresas.findMany({
            skip,
            take,
            select: {
                id: true,
                nomefantasia: true,
                razaosocial: true,
                cnpj: true,
                inscrestadual: true,
                inscrmunicipal: true,
                endereco: true,
                habilitada: true,
                numero: true,
                complemento: true,
                cidade: true,
                tier_id: true,
                estado: true,
                telefone: true,
                telefone2: true,
                created_at: true,
                updated_at: true,
                tipoEmpresa: {
                    select: {
                        tipo: true
                    }
                },
                usuariosEmpresa: {
                    select: {
                        usuario: true
                    }

                }
            }
        }),
    getAllWithCount: async (skip = 0, take = 10) => {
        const [data, total] = await Promise.all([

            await prisma.empresas.findMany({
                skip,
                take,
                select: {
                    id: true,
                    empresapai_id: true,
                    nomefantasia: true,
                    razaosocial: true,
                    tier_id: true,
                    cnpj: true,
                    habilitada: true,
                    // inscrestadual: true,
                    // inscrmunicipal: true,
                    // endereco: true,
                    // numero: true,
                    // complemento: true,
                    // cidade: true,
                    // estado: true,
                    // telefone: true,
                    // telefone2: true,
                    created_at: true,
                    updated_at: true,
                    // tipoEmpresa: {
                    //     select: {
                    //         tipo: true
                    //     }
                    // },
                    // usuariosEmpresa: {
                    //     select: {
                    //         usuario: true
                    //     }

                    // }
                }
            })
            ,
            await prisma.empresas.count()
        ]);

        return { data, total };
    },
    getAllWithCountRelated: async (skip = 0, take = 10, userid: string) => {
        const [data, total] = await Promise.all([
            await prisma.empresas.findMany({
                where: {
                    usuariosEmpresa: {
                        some: {
                            user_id: userid
                        }
                    }
                },
                orderBy: [
                    { empresapai_id: 'desc' },
                    { nomefantasia: 'asc' }
                ],
                skip,
                take,
                select: {
                    id: true,
                    tier_id: true,
                    empresapai_id: true,
                    nomefantasia: true,
                    razaosocial: true,
                    habilitada: true,
                    cnpj: true,
                    // inscrestadual: true,
                    // inscrmunicipal: true,
                    // endereco: true,
                    // numero: true,
                    // complemento: true,
                    // cidade: true,
                    // estado: true,
                    // telefone: true,
                    // telefone2: true,
                    created_at: true,
                    updated_at: true,
                    // tipoEmpresa: {
                    //     select: {
                    //         tipo: true
                    //     }
                    // },
                    // usuariosEmpresa: {
                    //     select: {
                    //         usuario: true
                    //     }

                    // }
                }
            })
            ,
            await prisma.empresas.count({
                where: {
                    usuariosEmpresa: {
                        some: {
                            user_id: userid
                        }
                    }
                }
            }),
        ]);


        return { data, total };
    },

    getAllRelatedTasks: (userid: string) =>
        getfuncionalidade(userid)
    ,
    getByCNPJ: (CNPJ: string) =>
        prisma.empresas.findFirst({
            where: {
                cnpj: CNPJ,
            },
            select: {
                id: true,
                nomefantasia: true,
            },
        })
    ,
    getById: async (id: string) => {
        const empresa = await prisma.empresas.findUnique({
            where: { id },
            select: {
                id: true,
                empresapai_id: true,
                nomefantasia: true,
                razaosocial: true,
                cnpj: true,
                habilitada: true,
                inscrestadual: true,
                inscrmunicipal: true,
                cep: true,
                bairro: true,
                endereco: true,
                tier_id: true,
                tier: {
                    select: {
                        nome: true,
                        multiplicador: true
                    }
                },
                numero: true,
                complemento: true,
                cidade: true,
                estado: true,
                telefone: true,
                telefone2: true,
                created_at: true,
                updated_at: true,
                tipoEmpresa: {
                    select: {
                        tipo: {
                            select: {
                                id: true,
                                nome: true
                            }
                        }
                    }
                },
                usuariosEmpresa: {
                    select: {
                        usuario: {
                            select: {
                                id: true,
                                name: true,
                            }
                        }
                    }

                }
            }
        });

        if (!empresa) {
            throw new Error("Empresa not found");
        }
        // Climb the parent chain until empresapai_id is null
        let currentId = empresa.empresapai_id;
        let topParentId = empresa.id;

        while (currentId) {
            const parent = await prisma.empresas.findUnique({
                where: { id: currentId },
                select: { id: true, empresapai_id: true }
            });

            if (!parent) break;

            topParentId = parent.id;
            currentId = parent.empresapai_id;
        }

        const result = await prisma.$queryRaw<{ depth: number }[]>`
            WITH empresa_down (id, empresapai_id, depth) AS (
                SELECT id, empresapai_id, 1 AS depth
                FROM empresas
                WHERE id = ${empresa.id}

                UNION ALL

                SELECT e.id, e.empresapai_id, ed.depth + 1
                FROM empresas e
                JOIN empresa_down ed ON e.empresapai_id = ed.id
            )
            SELECT MAX(depth) AS depth FROM empresa_down;
        `;

        //               (SELECT MAX(position) FROM empresa_up) AS position;


        return {
            ...empresa,
            niveis: result[0]?.depth ?? 1,
            //            posicao: result[0]?.position ?? 1,
            top_parent_id: topParentId,
        };
    },
    create: async (data: any) => {

        const { tipoEmpresa, usuariosEmpresa, ...dados } = data;

        let nivel = 1;

        // If the new empresa has a parent, compute its nivel
        if (dados.empresapai_id) {
            const parent = await prisma.empresas.findUnique({
                where: { id: dados.empresapai_id },
                select: { nivel: true },
            });

            if (parent?.nivel != null) {
                nivel = parent.nivel + 1;
            }
        }

        const registro = await prisma.empresas.create({
            data: { ...dados, nivel }
        });

        await prisma.empresaTipo.createMany({
            data: tipoEmpresa.map((tipoId) => ({
                empresa_id: registro.id,
                tipo_id: tipoId,
            })),
        });

        return (registro);
    },
    createrelated: async (data: any, id: string) => {
        try {

            const { tipoEmpresa = [], usuariosEmpresa, tier_id, ...dados } = data;


            const pai = await prisma.empresas.findFirst({ where: { id: dados.empresapai_id } });

            const tierId = pai.tier_id;
            const nivel = pai.nivel + 1;
            console.log("nivel");
            console.log(nivel);


            const registro = await prisma.empresas.create({
                data: { tier_id: tierId, nivel, ...dados }
            });

            await prisma.empresaTipo.createMany({
                data: tipoEmpresa.map((tipoId) => ({
                    empresa_id: registro.id,
                    tipo_id: tipoId,

                }))
            });


            await prisma.usuarioEmpresa.create({
                data: {
                    user_id: id,
                    empresa_id: registro.id
                }
            });

        } catch (err) {
            console.log(err);
        }




        // console.log("usuarios empresa");
        // console.log(usuariosEmpresa)
        // await prisma.usuarioEmpresa.createMany({
        // data: usuariosEmpresa.map((tipoId) => ({
        //     empresa_id: registro.id,
        //     user_id: tipoId,
        // })),
        // });
        return ({});
    },
    addusuario: async (data: any) => {
        const reg1 = await prisma.usuarioEmpresa.findFirst({
            where: {
                user_id: data?.user_id,
                empresa_id: data?.empresa_id
            }
        })
        if (reg1) {
            throw ("Registro Existente");
        }
        const reg = await prisma.usuarioEmpresa.createMany({
            data: data,
        });
        return (reg);
    },

    update: async (id: string, data: any) => {

        const { tipoEmpresa, usuariosEmpresa, ...dados } = data;
        const updatedEmpresa = await prisma.empresas.update({
            where: { id },
            data: dados
        });

        await prisma.empresaTipo.deleteMany({
            where: { empresa_id: id },
        });
        await prisma.empresaTipo.createMany({
            data: tipoEmpresa.map((tipoId) => ({
                empresa_id: id,
                tipo_id: tipoId,
            })),
        });
        await prisma.usuarioEmpresa.deleteMany({
            where: { empresa_id: id },
        });
        await prisma.usuarioEmpresa.createMany({
            data: usuariosEmpresa.map((tipoId) => ({
                empresa_id: id,
                user_id: tipoId,
            })),
        });
    },

    delete: (id: string) =>
        prisma.empresas.delete({
            where: { id },
        }),

};