

import prismaClient from "../../prisma"


class GetJobService {
    async execute(id: string) {

        const job = await prismaClient.jobs.findUnique({
            where: {
                id: id
            }, select: {
                id: true,
                status_id: true,
                status: {
                    select: {
                        status: true
                    }
                },
                returnstring: true,
                printdata: true,
            },
        });
        const { returnstring, printdata, ...rest } = job;


        return { ...rest, data: JSON.parse(returnstring), printdata };

    }
}

export { GetJobService }