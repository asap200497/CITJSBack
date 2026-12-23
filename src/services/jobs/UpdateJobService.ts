

import prismaClient from "../../prisma"


class UpdateJobService {
    async execute(id: string, dados: any) {


        const { printdata, ...rest } = dados;

        const xdata = printdata ? { ...rest, printdata: JSON.stringify(printdata) } : { ...rest };

        const job = await prismaClient.jobs.update({
            where: {
                id: id
            },
            data: xdata
        });
        return job;

    }
}

export { UpdateJobService }