

import prismaClient from "../../prisma"



class AddJobService {
  async execute(dados: any) {

    const { identificador, printdata, ...rest } = dados;



    const printer = await prismaClient.printers.findUnique({ where: { identificator: identificador } });
    if (printer) {
      const xdados = { ...rest, printer_id: printer.id };

      try {
        const job = await prismaClient.jobs.create({
          data: {
            ...rest,
            printdata: JSON.stringify(printdata),
            status: { connect: { id: 0 } }, // example
            printer: { connect: { id: printer.id } },
          },
        });
        return { id: job.id, status: job.status_id }
      } catch (err) {
        console.log(err)
      }

    }
    else {
      throw "Impressora no identificada";
    }

  }
}

export { AddJobService }