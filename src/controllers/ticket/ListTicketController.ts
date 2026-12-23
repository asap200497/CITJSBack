import {Request, Response} from 'express'

import { ListTicketsService } from '../../services/ticket/ListTicketService'

class ListTicketController {
    async handle(req: Request, res: Response) {

        const user_id = req.userId;
        
        const listByCategoryService = new ListTicketsService ();


            const ticket = await listByCategoryService.execute( user_id );

        
            res.json(ticket);


            
        return;

    }

}


export { ListTicketController }