import { Request, Response } from 'express';
import { empresaService } from '../services/empresasService';

export const empresasControllerController = {
    getAll: async (req: Request, res: Response) => {
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const empresas = await empresaService.getAllWithCount(skip, pageSize);
        res.json(empresas);
    },
    getAllRelated: async (req: Request, res: Response) => {

        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;
        
        const empresas = await empresaService.getAllWithCountRelated(skip, pageSize, req.userId);
        res.json(empresas);
    },    
    getAllRelatedTasks: async (req: Request, res: Response) => {
        
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;
        
        const empresas = await empresaService.getAllRelatedTasks( req.userId);
        res.json(empresas);
    },

    getById: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await empresaService.getById(id);
        if (empresas) res.json(empresas);
        else res.status(404).json({ message: 'Empresa nao encontrada' });
    },    
    getByCNPJ: async (req: Request, res: Response) => {
        const { cnpj } = req.body;

        const empresas = await empresaService.getByCNPJ(cnpj);
        if (empresas) res.json(empresas);
        else res.status(404).json({ message: 'Empresa nao encontrada' });
    },

    create: async (req: Request, res: Response) => {
        const empresas = await empresaService.create(req.body);
        res.status(201).json(empresas);
    },
    createrelated: async (req: Request, res: Response) => {
        const empresas = await empresaService.createrelated(req.body,req.userId);
        res.status(201).json(empresas);
    },
    addusuario: async (req: Request, res: Response) => {
        const empresas = await empresaService.addusuario(req.body);
        res.status(201).json(empresas);
    },

    patch: async (req: Request, res: Response) => {
        const { id } = req.params;
        const empresas = await empresaService.update(id, req.body);
        res.json(empresas);
    },

    delete: async (req: Request, res: Response) => {
        const { id } = req.params;

        await empresaService.delete(id);
        res.status(204).send();
    },
};