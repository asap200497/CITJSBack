
import { Request, Response } from 'express'
import { Api } from '../../services/api/apiversion'

class CreateApiController {
    async handle(req: Request, res: Response) {

        const api = new Api();
        res.json(api.execute());
    }
}

export { CreateApiController } 