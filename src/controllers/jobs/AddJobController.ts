import { Request, Response } from 'express'

import { AddJobService } from '../../services/jobs/AddJobService'

class AddJobController {
    async handle(req: Request, res: Response) {


        const newjob = new AddJobService();

        try {
            const job = await newjob.execute(req.body);
            res.json(job);

        } catch (err) {
            res.status(404).json(err)
        }


        return;

    }

}


export { AddJobController }