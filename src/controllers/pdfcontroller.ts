import { Request, Response } from 'express';
import { userService } from '../services/userService';
import { GetProductService } from '../services/product/GetProductService'
import fs from 'fs';
import { resolve } from 'path';

export const pdfController = {
    getAll: async (req: Request, res: Response) => {
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        //const dados = await userService.getAll(skip, pageSize);
        res.json({data:"OK"} );
    },

    getById: async (req: Request, res: Response) => {
            const { id } = req.params;
            const protocol = req.protocol; // 'http' or 'https'
            const host = req.get("host");
            const fullBaseUrl = `${protocol}://${host}`;


            const getProductService = new GetProductService ();

            const prod = await getProductService.execute(id, req.userId);
            if (!prod ) {
                res.status(400).json({ error: "File Not Found" });
                return;
            }

            // Prevent directory traversal attacks

            const filebanner = prod.banner;
            const original = prod.originalbanner;
            console.log(filebanner);
            console.log(fullBaseUrl);
            // Build full path to the file
            const filePath = resolve(process.env.STORAGE || "", "uploads", filebanner);
            res.json(filePath.replace(process.env.STORAGE, fullBaseUrl));
    },
    
    getrelated: async (req: Request, res: Response) => {   // retorna todos usuarios com a mesma empresa
        const page = parseInt(req.query.page as string) || 1;
        const xxx = req.userId;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const user = await userService.getRelatedUsers(page, pageSize, xxx);
        if (user) 
            res.json({data:"OK"} );
        else 
            res.status(404).json({ message: 'User not found' });
    },
};