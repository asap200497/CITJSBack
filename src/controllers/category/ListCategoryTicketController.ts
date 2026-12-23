import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { ListCategoryTicketService } from '../../services/category/ListCategoryTicketService'

class ListCategoryTicketController{

    async handle(req: Request, res:Response)  {
  
        const field = req.query["filters[0][field]"];
        const value = req.query["filters[0][value]"];

        // Ensure it’s the expected filter

        const ticket_id = value as string;

        if (!ticket_id) {
            res.status(400).json({ error: "Missing ticket_id value" });
            return;
        }


        const listCategoryService = new ListCategoryTicketService();


        const category = await listCategoryService.execute(ticket_id);

         res.json({data: category});
         return
    }
}
export { ListCategoryTicketController }