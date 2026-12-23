import { Request, Response} from 'express'

import { CreateProductMensagemService } from '../../services/product/CreateProductMensagemService'
import fs from 'fs';
import path from 'path';
import archiver from 'archiver';



class CreateProductMensagemController {
    async handle(req: Request, res: Response) {

     
        const mensagem = new CreateProductMensagemService ();
        
        const product = await mensagem.execute( req.body );
        
         res.json(product);

    }
}

export { CreateProductMensagemController }