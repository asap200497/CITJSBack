import {Request, Response} from 'express'

import {  DeleteFuncionalidadessService } from '../../services/funcionalidades/DeleteFuncionalidadessService'

class DeleteFuncionalidadesController{
    async handle(req: Request, res: Response) {

        const  funcionalidade_id  = req.query.Funcionalidade_id as string;
        
        const deleteFuncionalidadeService = new DeleteFuncionalidadessService ();

            const Funcionalidade = await deleteFuncionalidadeService.execute( { funcionalidade_id } );
            res.json(Funcionalidade);
        

        return;

    }

}


export { DeleteFuncionalidadesController}
