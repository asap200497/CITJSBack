import { Request, Response } from 'express';
import { cmcService } from '../services/cmcService';




export const cmcControler = {
    getAll: async (req: Request, res: Response) => {
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 50;
        const skip = (page - 1) * pageSize;

        const cmcs = await cmcService.getAllWithCount(skip, pageSize);
        res.json(cmcs);
    },
    getById: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await cmcService.getById(id);
        if (empresas) res.json(empresas);
        else res.status(404).json({ message: 'CMC nao encontrada' });
    },

    create: async (req: Request, res: Response) => {

        const empresas = await cmcService.create(req.body);
        res.status(201).json(empresas);
    },
    patch: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await cmcService.update(id, req.body);
        res.json(empresas);
    },

    delete: async (req: Request, res: Response) => {
        const { id } = req.params;

        await cmcService.delete(id);
        res.status(204).send();
    }

};