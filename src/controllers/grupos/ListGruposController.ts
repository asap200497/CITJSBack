

import { Request, Response } from 'express'

import {  ListGruposService } from '../../services/grupos/ListGruposService'
import {  GetGruposService } from '../../services/grupos/GetGruposService'


class ListGruposController {
    
    async handle(req: Request, res: Response) {


        const  id  = req.params.id;

        if (!id) {
                    const listGruposService = new ListGruposService ();

                    const dados = await listGruposService.execute();
                  

                    res.json(dados);
                    return;

        }
        const getGruposService = new GetGruposService ();

        const dados = await getGruposService.execute( id );
        

        res.json(dados);
        return;
          

    }

}


export { ListGruposController }