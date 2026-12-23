import {Request, Response} from 'express'

import {  UpdateGruposService } from '../../services/grupos/UpdateGruposService'

class UpdateGruposController {
    async handle(req: Request, res: Response) {

        const  id  = req.params.id;
        //const id = req.query.grupo_id as string;
 
        
        const updateGrupoService = new UpdateGruposService ();

            const grupo = await updateGrupoService.execute( id, req.body );
            res.json(grupo);
        

        return;

    }

}


export { UpdateGruposController }