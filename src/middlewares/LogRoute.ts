import { NextFunction, Request,  Response } from 'express'
import { verify } from 'jsonwebtoken'
import prismaClient from "../prisma"

interface PayLoad {
    sub: string;

}

export async function logRoute (req: Request, res: Response , next: NextFunction) {


    const strrota = req.method+req.route.path;

   // console.log(`[${new Date().toLocaleString()}] ` + strrota );

      console.log(`[${new Date().toLocaleString()}] ` + strrota + " (OK)");

      return next();
}