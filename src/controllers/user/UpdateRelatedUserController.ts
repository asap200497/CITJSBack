
import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { UpdateRelatedUserService } from '../../services/user/UpdateRelatedUserService'

class UpdateRelatedUserController{
    async handle(req: Request, res:Response)  {
    const { name, email, password , logincount }  = req.body;

    const updateUserService = new UpdateRelatedUserService();

    const  user_id  = req.params.id;

    const user = await updateUserService.execute( user_id, req.body );

        res.json(user);
    }
}

export { UpdateRelatedUserController } 