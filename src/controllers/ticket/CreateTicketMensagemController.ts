import { Request, Response} from 'express'

import { CreateTicketMensagemService } from '../../services/ticket/CreateTicketMensagemService'


class CreateTicketMensagemController {
    async handle(req: Request, res: Response) {
            console.log(req.body );
     
        const mensagem = new CreateTicketMensagemService ();
        
        const product = await mensagem.execute( req.body );
        
         res.json(product);

    }
}

export { CreateTicketMensagemController }