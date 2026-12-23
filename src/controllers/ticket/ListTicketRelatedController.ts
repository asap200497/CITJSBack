import {Request, Response} from 'express'

import { ListTicketsService } from '../../services/ticket/ListTicketService'

class ListTicketRelatedController {
    async handle(req: Request, res: Response) {

        
        const  user_id = req.userId as string;
        
        const tickets = new ListTicketsService ();


            const products = await tickets.execute( user_id  );

            res.json(products.map(({ banner, ...rest }) => rest));
          

        return;

    }

}


export { ListTicketRelatedController }