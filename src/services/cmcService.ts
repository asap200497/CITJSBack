import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const cmcService = {
    getAll: async () => {

        return await prisma.machinecontroller.findMany({
            select: {
                id: true,
                hostname: true,
            }
        })
    },
    getAllWithCount: async (skip = 0, take = 10) => {
        const [data, total] = await Promise.all([
            await prisma.machinecontroller.findMany({
                skip,
                take,
                select: {
                    id: true,
                    description: true,
                    hostname: true,
                    ip: true,
                    created_at: true,
                }
            })
            ,
            await prisma.machinecontroller.count()
        ]);

        return { data, total };
    },
    getById: async (id: string) => {
        return await prisma.machinecontroller.findUnique({
            where: { id },
            select: {
                id: true,
                description: true,
                hostname: true,
                ip: true,
                created_at: true,
            }
        })

    },
    create: async (data: any) => {

        const registro = await prisma.machinecontroller.create({
            data
        });
        return (registro);
    },

    update: async (id: string, data: any) => {

        return await prisma.machinecontroller.update({
            where: { id },
            data
        });

    },

    delete: async (id: string) => {
        await prisma.machinecontroller.delete({
            where: { id },
        })

    }

};