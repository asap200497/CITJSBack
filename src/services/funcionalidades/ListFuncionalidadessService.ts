

import prismaClient from "../../prisma"


class ListFuncionalidadesService {
  async execute() {

    const funcoes = await prismaClient.funcionalidades.findMany({
      select: {
        id: true,
        nome: true,
        descricao: true,
      }
    });

    return { data: funcoes };

  }
}

export { ListFuncionalidadesService }