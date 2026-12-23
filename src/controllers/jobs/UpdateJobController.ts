import { Request, Response } from 'express'

import { UpdateJobService } from '../../services/jobs/UpdateJobService'

class UpdateJobController {
    async handle(req: Request, res: Response) {

        const id = req.params.id;
        //const id = req.query.grupo_id as string;


        const job = new UpdateJobService();


        const grupo = await job.execute(id, req.body);
        res.json(grupo);


        return;

    }

}


export { UpdateJobController }