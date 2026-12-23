import { Request, Response } from 'express';
import { dashboardService } from '../services/dashboard';

export const dashboardController = {
    getAll: async (req: Request, res: Response) => {

        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const empresas = await dashboardService.getAllWithCount(skip, pageSize);
        res.json(empresas);
    },
    getAllRelated: async (req: Request, res: Response) => {

        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;
        
        const empresas = await dashboardService.getAllWithCount(skip, pageSize, req.userId);
        res.json(empresas);
    },    


};