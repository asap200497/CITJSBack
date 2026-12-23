

import prismaClient from "../../prisma"
import { apicw } from "./apicw"



class AddCWService {
  async execute(jwt: string) {

    const cf = await apicw.get("/CardFormats", { headers: { JWT: jwt } })
    return cf.data;

  }
}

export { AddCWService }