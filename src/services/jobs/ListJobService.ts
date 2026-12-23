

import prismaClient from "../../prisma"


class ListJobService {
    async execute(skip = 0, take = 10) {

        const [data, total] = await Promise.all([
            await prismaClient.jobs.findMany({
                skip,
                take,
                select: {
                    id: true,
                    status: {
                        select: {
                            status: true,
                        }
                    },
                    created_at: true,
                    status_id: true,
                    printer: {
                        select: {
                            identificator: true
                        }
                    }
                },
                orderBy: {
                    created_at: "desc"
                }
            })
            ,
            await prismaClient.jobs.count()
        ]);

        return { data, total };

    }
}

export { ListJobService }