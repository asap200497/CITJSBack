import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const tiersService = {
    getAll: async ( ) => {
        const tiers = await prisma.tiers.findMany({
                select: {
                    id: true,
                    nome: true,
                }

        });

        return  tiers 

    }
 

};