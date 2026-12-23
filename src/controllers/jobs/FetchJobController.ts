

import { Request, Response } from 'express'


import { FetchJobService } from '../../services/jobs/FetchJobService'


class FetchJobController {

    async handle(req: Request, res: Response) {


        const id = req.params.id;

        if (!id) {
            throw "Falta Hostname"

        }
        const jobfetch = new FetchJobService();

        const dados = await jobfetch.execute(id);


        res.json(dados);
        return;


    }

}


export { FetchJobController }