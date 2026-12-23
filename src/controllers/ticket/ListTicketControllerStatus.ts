import { Request, Response } from 'express'

import { ListTicketsStatusService } from '../../services/ticket/ListTicketStatusService'

class ListTicketControllerStatus {
    async handle(req: Request, res: Response) {

        const status = req.params.status;
        const user_id = req.userId;

        const list = new ListTicketsStatusService();

        const tickets = await list.execute(status, user_id);


        res.json({ data: tickets });



        return;

    }

}


export { ListTicketControllerStatus }