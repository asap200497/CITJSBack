import { Request, Response } from 'express';
import { userService } from '../services/userService';

export const userController = {
    getAll: async (req: Request, res: Response) => {
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const dados = await userService.getAll(skip, pageSize);
        res.json(dados);
    },

    getById: async (req: Request, res: Response) => {
        const { id } = req.params;
        const user = await userService.getById(id);
        if (user) res.json(user);
        else res.status(404).json({ message: 'User not found' });
    },
    getrelated: async (req: Request, res: Response) => {   // retorna todos usuarios com a mesma empresa
        const page = parseInt(req.query.page as string) || 1;
        const xxx = req.userId;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const user = await userService.getRelatedUsers(page, pageSize, xxx);
        if (user) 
            res.json({ data: user });
        else 
            res.status(404).json({ message: 'User not found' });
    },
    getByCPF: async (req: Request, res: Response) => {
       const  cpf  = req.query.cpf as string;
        const user = await userService.getByCPF(cpf);
        if ( user ) res.json(user);
        else res.status(404).json({ message: 'User not found' });
    },

    create: async (req: Request, res: Response) => {
        const user = await userService.create(req.body);
        res.status(201).json(user);
    },

    patch: async (req: Request, res: Response) => {
        const { id } = req.params;
        const user = await userService.update(id, req.body);
        res.json(user);
    },

    delete: async (req: Request, res: Response) => {
        const { id } = req.params;
        await userService.delete(id);
        res.status(204).send();
    },
};