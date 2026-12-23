import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const printerService = {
    getAllWithCount: async (skip = 0, take = 10) => {
        const [data, total] = await Promise.all([
            await prisma.printers.findMany({
                skip,
                take,
                select: {
                    id: true,
                    controller_id: true,
                    bandamagnetica: true,
                    chip: true,
                    duplex: true,
                    identificator: true,
                    manufacturer: true,
                    modelo: true,
                    printdevicename: true,
                    created_at: true,
                    pooled_at: true,
                    status_id: true,
                    ribbon: true,
                    status: {
                        select: {
                            status: true
                        }
                    }

                }
            })
            ,
            await prisma.printers.count()
        ]);

        return { data, total };
    },
    getById: async (id: string) => {
        return await prisma.printers.findUnique({
            where: { id },
            select: {
                id: true,
                controller_id: true,
                bandamagnetica: true,
                chip: true,
                duplex: true,
                identificator: true,
                manufacturer: true,
                modelo: true,
                printdevicename: true,
                created_at: true,
                pooled_at: true,
                status_id: true,
                ribbon: true,
                status: {
                    select: {
                        status: true
                    }
                }
            }
        })

    },
    create: async (data: any) => {

        console.log(data)

        try {
            const registro = await prisma.printers.create({
                data
            });
            return (registro);

        } catch (err) {
            console.log(err)
        }
    },

    update: async (id: string, data: any) => {
        const patch: any = { ...data, updated_at: new Date() };
        if (patch.ribbon === null || patch.ribbon === undefined) {
            delete patch.ribbon;
        }

        try {
            const x = await prisma.printers.update({
                where: { id },
                data: patch
            });

            return x;

        } catch (err) {
            console.log(err)
        }

    },

    delete: async (id: string) => {
        await prisma.printers.delete({
            where: { id },
        })

    }

};