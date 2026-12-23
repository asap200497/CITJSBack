import { Request, Response } from 'express'

import { GetJobService } from '../../services/jobs/GetJobService'

class GetJobController {
    async handle(req: Request, res: Response) {

        const id = req.params.id;
        //const id = req.query.grupo_id as string;


        const job = new GetJobService();

        const jobret = await job.execute(id);
        res.json(jobret);


        return;

    }

}


export { GetJobController }