import {Request, Response} from 'express'
import { verify } from 'jsonwebtoken'

import { ListaMenuAcesso } from '../../services/menuacesso/ListaMenuAcesso'
import { isConstructorDeclaration } from 'typescript';

interface Menu {
  grupos: {
    grupo: {
      id: string;
    };
  }[];
}

class ListaMenuAcessoController {
    async handle(req: Request, res: Response) {
        
        const listaMenuService = new ListaMenuAcesso ();
        const authToken = req.headers.authorization;

        if (!authToken) {
            res.status(401).end();
            return;
         }
            const [,token] = authToken.split(" ");
            const { grupos } = verify(token,process.env.JWT_SECRET) as Menu;
         
            const menus = await listaMenuService.execute( grupos );
            res.json(menus);



        return;

    }

}


export { ListaMenuAcessoController }