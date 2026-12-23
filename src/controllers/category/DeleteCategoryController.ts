import {Request, Response} from 'express'

import {  DeleteCategoryService } from '../../services/category/DeleteCategoryService'

class DeleteCategoryController{
    async handle(req: Request, res: Response) {


        const  category_id  = req.params.id;

        
        const deleteCategoryService = new DeleteCategoryService ();

            const grupo = await deleteCategoryService.execute( category_id );
            res.json(grupo);
        

        return;

    }

}


export { DeleteCategoryController}