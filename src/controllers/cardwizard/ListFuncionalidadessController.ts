

import { Request, Response } from 'express'

import {  ListFuncionalidadesService } from '../../services/funcionalidades/ListFuncionalidadessService'

class ListFuncionalidadesController {
    
    async handle(req: Request, res: Response) {
        
        
        const listFuncionalidadesService = new ListFuncionalidadesService ();

        const dados = await listFuncionalidadesService.execute();
                  

        res.json(dados);
        

    }

}


export { ListFuncionalidadesController }