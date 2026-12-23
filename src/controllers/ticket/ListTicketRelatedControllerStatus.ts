import { Request, Response } from 'express'

import { ListTicketsStatusService } from '../../services/ticket/ListTicketStatusRelated'

class ListTicketRelatedControllerStatus {
    async handle(req: Request, res: Response) {


        const user_id = req.userId;

        const list = new ListTicketsStatusService();

        const tickets = await list.execute("online", user_id);


        res.json({ data: tickets });



        return;

    }

}


export { ListTicketRelatedControllerStatus }