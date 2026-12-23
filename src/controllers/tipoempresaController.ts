import { Request, Response } from 'express';
import { tipoempresaService } from '../services/tipoempresaService';

export const tipompresasController = {
    getAll: async (req: Request, res: Response) => {

        const tipos = await tipoempresaService.getAll();
        res.json(tipos);
    },

};