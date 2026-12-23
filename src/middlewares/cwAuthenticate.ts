import { NextFunction, Request, Response } from 'express'
import prismaClient from "../prisma"
import { format, toZonedTime } from "date-fns-tz";
import { apicw } from '../services/cardwizard/apicw'

const cwlogin = {
    username: "wizard2!",
    password: "Entrust2!!"
};

export async function cwAuthenticate(req: Request, res: Response, next: NextFunction) {

    const now = new Date();
    const timeZone = 'America/Sao_Paulo';
    const zonedDate = toZonedTime(now, timeZone);

    const horario = format(zonedDate, 'yyyy-MM-dd HH:mm:ss', { timeZone });


    if (req.app.locals.cwjwt && now < req.app.locals.cwjwtdate) {
        const now = new Date(); // current time
        const plus10Min = new Date(now.getTime() + 9 * 60000);
        req.app.locals.cwjwtdate = plus10Min;

        return next();

    }
    try {

        const login = await apicw.post("/OAuthTokens", cwlogin);
        req.app.locals.cwjwt = login.headers.jwt;

        const now = new Date(); // current time
        const plus10Min = new Date(now.getTime() + 9 * 60000);
        req.app.locals.cwjwtdate = plus10Min;

        return next();


    } catch (err) {

        console.log(`[${horario}] ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for']} SESSAO INVALIDA`);

        res.status(401).end();
        return;
    }
}


