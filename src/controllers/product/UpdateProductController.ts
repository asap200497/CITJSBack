import {Request, Response} from 'express'
import express from "express";
import fetch from "node-fetch";
import { UpdateProductService } from '../../services/product/UpdateProductService'


class UpdateProductController {
    async handle(req: Request, res: Response) {

        const prod_id = req.params.id;

        const updateProd = new UpdateProductService ();
            
        const prod = await updateProd.execute( prod_id , req.body);
        
        res.json(prod);
            
        return;

    }

}


export { UpdateProductController }