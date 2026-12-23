import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { ListCategoryService } from '../../services/category/ListCategoryService'

class ListCategoryController{

    async handle(req: Request, res:Response)  {
  
        const user_id = req.userId;
        const listCategoryService = new ListCategoryService();


        const category = await listCategoryService.execute(user_id);

         res.json({data: category});
         return
    }
}
export { ListCategoryController }