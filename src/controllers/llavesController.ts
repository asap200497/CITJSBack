import { Request, Response } from 'express';
import { llavesService } from '../services/llavesService';




export const llavesControler = {
    getAll: async (req: Request, res: Response) => {
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const empresas = await llavesService.getAllWithCount(skip, pageSize);
        res.json(empresas);
    },
    getById: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await llavesService.getById(id);
        if (empresas) res.json(empresas);
        else res.status(404).json({ message: 'Empresa nao encontrada' });
    },

    create: async (req: Request, res: Response) => {

        const empresas = await llavesService.create(req.body);
        res.status(201).json(empresas);
    },
    patch: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await llavesService.update(id, req.body);
        res.json(empresas);
    },

    delete: async (req: Request, res: Response) => {
        const { id } = req.params;

        await llavesService.delete(id);
        res.status(204).send();
    },
    kcvcalc: async (req: Request, res: Response) => {
        const { key } = req.body;

        const kcv = await llavesService.kcvcalc(key);

        res.json(kcv);


    },
    addcomponent: async (req: Request, res: Response) => {
        const { component, key_id } = req.body;
        console.log(req.body);
        const kcv = await llavesService.addcomponent(key_id, component);

        res.json(kcv);


    },
};