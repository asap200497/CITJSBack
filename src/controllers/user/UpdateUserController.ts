
import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { UpdateUserService } from '../../services/user/UpdateUserService'

class UpdateUserController{
    async handle(req: Request, res:Response)  {
    const { name, email, password , logincount }  = req.body;

    const updateUserService = new UpdateUserService();

    const  user_id  = req.params.id;

    const user = await updateUserService.execute( user_id, req.body );

        res.json(user);
    }
}

export { UpdateUserController } 