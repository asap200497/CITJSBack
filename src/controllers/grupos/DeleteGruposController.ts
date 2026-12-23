import {Request, Response} from 'express'

import {  DeleteGruposService } from '../../services/grupos/DeleteGruposService'

class DeleteGruposController{
    async handle(req: Request, res: Response) {


        const  grupo_id  = req.params.id;

        
        const deleteGrupoService = new DeleteGruposService ();

            const grupo = await deleteGrupoService.execute( { grupo_id } );
            res.json(grupo);
        

        return;

    }

}


export { DeleteGruposController}