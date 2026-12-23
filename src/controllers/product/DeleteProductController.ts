import {Request, Response} from 'express'
import express from "express";
import fetch from "node-fetch";
import { DeleteProductService } from '../../services/product/DeleteProductService'
import { GetProductService } from '../../services/product/GetProductService'
import { byteScaleController } from '../ByteScaleTokenController'
import fs from 'fs';

import {extname, resolve, join} from 'path'


class DeleteProductController {
    async handle(req: Request, res: Response) {

        const prod_id = req.params.id;

        const deleteProd = new DeleteProductService ();
            

        const record = await deleteProd.execute( prod_id );

        const fullPath = resolve(process.env.STORAGE, "uploads", record.banner );
        fs.rm(fullPath, (err) => {
            if (err) {
                console.error("Failed to delete file:", err);
            } else {
                console.log("File deleted successfully");
            }
});

        res.json("OK");


            
        return;

    }

}


export { DeleteProductController }