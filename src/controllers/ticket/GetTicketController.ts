import {Request, Response} from 'express'

import { GetTicketService } from '../../services/ticket/GetTicketService'

class GetTicketController {
    async handle(req: Request, res: Response) {

        const prod_id = req.params.id;


        
        const dados = new GetTicketService ();
            const { id } = req.params;
            

            const product = await dados.execute(id);

        
            res.json({data: product});


            
        return;

    }

}


export { GetTicketController }