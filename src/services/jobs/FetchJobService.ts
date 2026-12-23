

import prismaClient from "../../prisma"


class FetchJobService {
  async execute(reqhost: string) {
    const printers = await prismaClient.printers.findMany({ where: { controler: { hostname: reqhost } }, select: { id: true, printdevicename: true } });

    const pids = printers.map((p) => p.id);
    const jobs = await prismaClient.jobs.findMany({ where: { printer_id: { in: pids }, status_id: 0 }, select: { id: true } });// await prismaClient.jobs.updateMany({ where: { printer_id: { in: pids }, status_id: 0 }, data: { status_id: 1 } });
    const updated: string[] = [];

    for (const jj of jobs) {
      try {
        const upd = await prismaClient.jobs.update({
          where: { id: jj.id, status_id: 0 },
          data: { status_id: 1 },
        });

        if (upd) updated.push(upd.id);
      } catch (errr) {

      }
    }

    return await prismaClient.printers.findMany({
      where: { controler: { hostname: reqhost } },
      select: {
        id: true,
        printdevicename: true,
        jobs: {
          where: { id: { in: updated }, status_id: 1 },
          select: { id: true, printdata: true, readmag: true, dataneeded: true, created_at: true },
          orderBy: { created_at: "asc" },
        },
      },
    });

  }
}

export { FetchJobService }