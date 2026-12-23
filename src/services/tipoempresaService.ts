import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const tipoempresaService = {
    getAll: async () => {
        const dados = await prisma.tipoEmpresa.findMany();
        return {data: dados}

    }

};