import {Request, Response} from 'express'

import { ListProductsService } from '../../services/product/ListProductsService'

class ListProductsController {
    async handle(req: Request, res: Response) {

        const user_id = req.userId;
        
        const listByCategoryService = new ListProductsService ();


            const products = await listByCategoryService.execute( user_id );

        
            res.json( {data:products } );


            
        return;

    }

}


export { ListProductsController }