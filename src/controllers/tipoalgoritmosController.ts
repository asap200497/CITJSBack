import { Request, Response } from 'express';
import { tipoalgoritmoService } from '../services/tiposalgoritmosService';

export const tipalgoritmosController = {
    getAll: async (req: Request, res: Response) => {

        const tipos = await tipoalgoritmoService.getAll();
        res.json(tipos);
    },

};