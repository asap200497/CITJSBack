import {Request, Response} from 'express'

import {  UpdateFuncionalidadesService } from '../../services/funcionalidades/UpdateFuncionalidadessService'

class UpdateFuncionalidadesController {
    async handle(req: Request, res: Response) {

        const id = req.query.Funcionalidade_id as string;
        const { nome } = req.body;
        
        const createFuncionalidadeService = new UpdateFuncionalidadesService ();

            const Funcionalidade = await createFuncionalidadeService.execute( id, {
                nome
            });
            res.json(Funcionalidade);
        

        return;

    }

}


export { UpdateFuncionalidadesController }