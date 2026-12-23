import { NextFunction, Request, response, RequestHandler,  Response } from 'express'
import { AuthUserService } from '../../services/user/AuthUserService'

class AuthUserController{
    async handle(req: Request, res:Response)  {

        const { login, password }  = req.body;
        const authUserService = new AuthUserService();

        const auth = await authUserService.execute( {login, password });

        res.json(auth);
    }
}

export { AuthUserController } 
