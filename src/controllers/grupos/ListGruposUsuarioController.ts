

import { Request, Response } from 'express'

import {  ListGruposUsuarioService } from '../../services/grupos/ListGruposUsuarioService'

//lista todos os grupos ligados ao usuario atual
class ListGruposUsuarioController {
    
    async handle(req: Request, res: Response) {
        


        const  id  = req.userId;

        const getGruposService = new ListGruposUsuarioService ();

        const grupos = await getGruposService.execute( id );
        

        res.json(grupos);
        return;
          

    }

}


export { ListGruposUsuarioController }