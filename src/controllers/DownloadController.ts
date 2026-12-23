import {Request, Response} from 'express'
import express from "express";
import fetch from "node-fetch";
import { resolve } from 'path';
import fs from 'fs';
import { isAuthenticated } from '../middlewares/isAuthenticated';
import { GetProductService } from '../services/product/GetProductService'

class DownloadController {
    async handle(req: Request, res: Response) {

        try {
            const getProductService = new GetProductService ();


            const { filename } = req.params;
            if (filename.includes("..")) {
                res.status(400).json({ error: "Invalid filename" });
                return;
            }
            const prod = await getProductService.execute(filename,req.userId);
            if (!prod ) {
                res.status(400).json({ error: "File Not Found" });
                return;
            }

            // Prevent directory traversal attacks

            const filebanner = prod.banner;
            const original = prod.originalbanner;
            // Build full path to the file
            const filePath = resolve(process.env.STORAGE || "", "uploads", filebanner);

            // Check if file exists
            if (!fs.existsSync(filePath)) {
                res.status(404).json({ error: "File not stored" });
                return;
            }
            res.setHeader("Access-Control-Expose-Headers", "Content-Disposition");
            res.download(filePath, original);
            return;
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: "Internal server error" });
            return;
    }
    }

}


export { DownloadController }