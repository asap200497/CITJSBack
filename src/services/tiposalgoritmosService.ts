import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const tipoalgoritmoService = {
    getAll: async () => {
        const dados = await prisma.algoritmos.findMany();
        return { data: dados }

    }

};