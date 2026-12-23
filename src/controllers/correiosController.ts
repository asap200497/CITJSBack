import { Request, Response } from 'express';
import { correiosService } from '../services/correiosService';

export const correiosController = {
    getcep: async (req: Request, res: Response) => {

        const cep = req.query.cep as string;
        const endereco = await correiosService.getCEP(cep);
        res.json(endereco);
    },
    getcotacao: async (req: Request, res: Response) => {
        const ceporigem = req.query.ceporigem as string;
        const cepdestino = req.query.cepdestino as string;
        const cotacao = await correiosService.getCotacao(ceporigem,cepdestino); 
        res.json(cotacao);

    }

};