import { PrismaClient } from '@prisma/client';
//import { connect } from 'http2';

const prisma = new PrismaClient();


export const dashboardService = {
    getAllWithCount: async (skip = 0, take = 10, userid : string = undefined) => {
        const [data, total] = await Promise.all([
            prisma.empresas.findMany({
                skip,
                take,
                orderBy: { created_at: "desc" },
                where: userid ? {  
                                    usuariosEmpresa: {
                                    some: {
                                        user_id: userid
                                    }
                                    }       
                                } : undefined,
                select: {
                    id: true,
                    empresapai_id: true,
                    nomefantasia: true, // 👈 only this top-level field
                    cnpj: true,
                    _count: {
                        select: {
                            usuariosEmpresa: true,
                        },
                    },
                    categorias: {
                        select: {
                            categorias: {
                                select: {
                                    name: true,
                                    product: {
                                        select: {
                                            name: true,
                                        }
                                    }
                                }
                            }

                        }
                    },
                    usuariosEmpresa: {
                        take: 10,
                        select: {
                            usuario: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                        },
                    },
                },
            }),
            prisma.empresas.count(),
        ]);

        return { data, total };

        },

        getAllWithCountRelated: async (skip = 0, take = 10, userid : string) => {
               const [data, total] = await Promise.all([
                await prisma.empresas.findMany({
                    where: {
                        usuariosEmpresa: {
                            some: {
                                user_id: userid
                            }
                        }
                    },
                    orderBy:[ 
                        { empresapai_id: 'desc' },
                        { nomefantasia: 'asc' }
                    ],
                    skip,
                    take,  
                    select: {
                        id: true,
                        empresapai_id: true,
                        nomefantasia: true,
                        razaosocial: true,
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
    
    
};