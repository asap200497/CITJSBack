import { Request, Response } from 'express'

import { AddCWService } from '../../services/cardwizard/CardFormatsService'

class AddCWController {
    async handle(req: Request, res: Response) {


        const logincw = new AddCWService();

        const login = await logincw.execute(
            req.app.locals.cwjwt
        );
        res.json(login);

    }

}


export { AddCWController }