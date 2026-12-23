import { Request, Response } from 'express';
import { printerService } from '../services/printersService';




export const printerControler = {
    getAll: async (req: Request, res: Response) => {
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const empresas = await printerService.getAllWithCount(skip, pageSize);
        res.json(empresas);
    },
    getById: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await printerService.getById(id);
        if (empresas) res.json(empresas);
        else res.status(404).json({ message: 'Empresa nao encontrada' });
    },

    create: async (req: Request, res: Response) => {

        const empresas = await printerService.create(req.body);
        res.status(201).json(empresas);
    },
    patch: async (req: Request, res: Response) => {

        const { id } = req.params;
        const empresas = await printerService.update(id, req.body);
        res.json(empresas);
    },

    delete: async (req: Request, res: Response) => {
        const { id } = req.params;

        await printerService.delete(id);
        res.status(204).send();
    }
};