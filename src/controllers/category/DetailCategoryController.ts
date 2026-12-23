import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { DetailCategoryService } from '../../services/category/DetailCategoryService'

class DetailCategoryController{

    async handle(req: Request, res:Response)  {
  
        const { id } = req.params;

        const detailCategoryService = new DetailCategoryService();

        const category = await detailCategoryService.execute(id);

         res.json(category);
         return
    }
}
export { DetailCategoryController }