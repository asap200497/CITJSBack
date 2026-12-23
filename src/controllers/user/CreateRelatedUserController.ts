import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { CreateRelatedUserService } from '../../services/user/CreateRelatedUserService'

class CreateRelatedUserController{
    async handle(req: Request, res:Response)  {
 
    const createRelatedUserService = new CreateRelatedUserService();

    const user = await createRelatedUserService.execute( req.body , req.userId);

    res.json(user);
    }
}

export { CreateRelatedUserController } 
 

