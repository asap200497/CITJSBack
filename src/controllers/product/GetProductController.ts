import {Request, Response} from 'express'
import { resolve } from 'path';

import { GetProductService } from '../../services/product/GetProductService'

class GetProductController {
    async handle(req: Request, res: Response) {

        const protocol = req.protocol; // 'http' or 'https'
        const host = req.get("host");
        const fullBaseUrl = `${protocol}://${host}`;
        const userid = req.userId;
        
        const getproduct = new GetProductService ();
            const { id } = req.params;
           

            const product = await getproduct.execute(id,userid);

                // converte os enderecos de imagem para link http
            const { banner, ...rest } = product;


;           const link = banner.replace(process.env.STORAGE, fullBaseUrl + "/pdfs");
            
            res.json({...rest,banner: link})


            
        return;

    }

}


export { GetProductController }