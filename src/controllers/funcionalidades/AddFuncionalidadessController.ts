import {Request, Response} from 'express'

import {  AddFuncionalidadesService } from '../../services/funcionalidades/AddFuncionalidadessService'

class AddFuncionalidadessController {
    async handle(req: Request, res: Response) {

        const { nome } = req.body;
        
        const createFuncionalidadeService = new AddFuncionalidadesService ();

            const Funcionalidade = await createFuncionalidadeService.execute( {
                nome
            });
            res.json(Funcionalidade);
        

        return;

    }

}


export { AddFuncionalidadessController }