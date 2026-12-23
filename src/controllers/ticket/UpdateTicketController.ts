import {Request, Response} from 'express'
import express from "express";
import fetch from "node-fetch";
import { UpdateTicketService } from '../../services/ticket/UpdateTicketService'


class UpdateTicketController {
    async handle(req: Request, res: Response) {

        const prod_id = req.params.id;
        const user_id = req.userId;

        const updateProd = new UpdateTicketService ();
            
        await updateProd.execute( prod_id , req.body, user_id);
        
        res.json("OK");
            
        return;

    }

}


export { UpdateTicketController }