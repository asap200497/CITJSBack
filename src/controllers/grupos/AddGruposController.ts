import {Request, Response} from 'express'

import {  AddGruposService } from '../../services/grupos/AddGruposService'

class CreateGruposController {
    async handle(req: Request, res: Response) {

        
        const createGrupoService = new AddGruposService ();

            const grupo = await createGrupoService.execute( req.body );
            res.json(grupo);
        

        return;

    }

}


export { CreateGruposController }