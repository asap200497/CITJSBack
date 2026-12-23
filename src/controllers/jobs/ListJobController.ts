import { Request, Response } from 'express'

import { ListJobService } from '../../services/jobs/ListJobService'

class ListJobController {
    async handle(req: Request, res: Response) {

        const id = req.params.id;
        //const id = req.query.grupo_id as string;
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const job = new ListJobService();

        const jobret = await job.execute(skip, pageSize);
        res.json(jobret);

        return;

    }

}


export { ListJobController }