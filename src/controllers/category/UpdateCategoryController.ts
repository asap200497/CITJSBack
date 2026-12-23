import {Request, Response} from 'express'

import {  UpdateCategoryService } from '../../services/category/UpdateCategoryService'

class UpdateCategoryController {
    async handle(req: Request, res: Response) {

        const  id  = req.params.id;
        //const id = req.query.grupo_id as string;
 
        
        const updatCategoryService = new UpdateCategoryService ();

            const grupo = await updatCategoryService.execute( id, req.body );
            res.json(grupo);
        

        return;

    }

}


export { UpdateCategoryController }