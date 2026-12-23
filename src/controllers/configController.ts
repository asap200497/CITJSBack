import { Request, Response } from 'express';
import { tiersService } from '../services/configService';

export const tiersController = {
    getAll: async (req: Request, res: Response) => {

        const tiers  = await tiersService.getAll();
        res.json({ data: tiers } );
    },

};