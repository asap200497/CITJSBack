import { Request, Response} from 'express'
import { DeleteTicketService } from '../../services/ticket/DeleteTicketService'

import fs from 'fs';

import {extname, resolve, join} from 'path'


class DeleteTicketController {
    async handle(req: Request, res: Response) {

        const prod_id = req.params.id;

        const deleteProd = new DeleteTicketService ();
            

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


export { DeleteTicketController }