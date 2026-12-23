import {Request, Response} from 'express'

import {  AddCategoryService } from '../../services/category/AddCategoryService'

class AddCategoryController {
    async handle(req: Request, res: Response) {

        
        const createCategoryService = new AddCategoryService ();

            const grupo = await createCategoryService.execute( req.body );
            res.json(grupo);
        

        return;

    }

}


export { AddCategoryController }