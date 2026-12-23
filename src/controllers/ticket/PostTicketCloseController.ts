import {Request, Response} from 'express'
import express from "express";
import fetch from "node-fetch";
import { PostTicketClose } from '../../services/ticket/PostTicketClose'


class PostTicketCloseController {
    async handle(req: Request, res: Response) {

        const prod_id = req.params.id;
        const user_id = req.userId;

        const updateProd = new PostTicketClose ();
            
        await updateProd.execute( prod_id , user_id);
        
        res.json("OK");
            
        return;

    }

}


export { PostTicketCloseController }