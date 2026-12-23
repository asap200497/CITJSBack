import { NextFunction, Request, Response } from 'express'
import { verify } from 'jsonwebtoken'
import prismaClient from "../prisma"
import { format, toZonedTime } from "date-fns-tz";

interface PayLoad {
    sub: string;
    name: string;


}

declare global {
    namespace Express {
        interface Request {
            userId?: string;
        }
    }
}

function getClientIp(req: Request): string {
    const xForwardedFor = req.headers["x-forwarded-for"];
    if (typeof xForwardedFor === "string") {
        return xForwardedFor.split(",")[0].trim();
    }

    return req.socket.remoteAddress || "unknown";
}

const linksisentos = [
    "/api",
    "/me",
    "/igpm"];

const linknolog = [
    "/jobs/fetch"
];

export async function isAuthenticated(req: Request, res: Response, next: NextFunction) {

    const ipcliente = getClientIp(req);
    const now = new Date();
    const timeZone = 'America/Sao_Paulo';
    const zonedDate = toZonedTime(now, timeZone);
    const horario = format(zonedDate, 'yyyy-MM-dd HH:mm:ss', { timeZone });

    const isExempt = linksisentos.some((path) => req.originalUrl.startsWith(path));
    const nolog = linknolog.some((path) => req.originalUrl.startsWith(path));



    if (isExempt) {
        return next();
    }
    // if (req.method == "GET" && (req.originalUrl == "/api" || req.originalUrl == "/me" || req.originalUrl.startsWith("/materiais?") )) {

    //     return next();    
    // }    


    if (req.method == "POST" && req.originalUrl == "/session") {
        console.log(`[${horario}] ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for'] || ipcliente}`);
        return next();
    }
    const cleanedPath = req.originalUrl
        .split('?')[0]                    // remove query string
        .replace(/\/[a-zA-Z0-9-]{24,}/g, '')  // remove Mongo-like IDs or long UUIDs
        .replace(/\/\d+$/, '');           // remove trailing numeric ID

    const authToken = req.headers.authorization;
    const strrota = req.method + cleanedPath;

    // console.log(`[${new Date().toLocaleString()}] ` + strrota );

    if (!authToken) {
        console.log(`[${horario}] ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for'] || ipcliente} NOTOKEN`);
        res.status(401).end();
        return;
    }
    const [, token] = authToken.split(" ");


    try {
        const decrp = verify(token, process.env.JWT_SECRET) as PayLoad;
        req.userId = decrp.sub;
        const nome = decrp.name;

        const rota = await prismaClient.permissoes.findFirst({
            where: { rota: strrota }
        })


        if (!rota) {
            if (!nolog)
                console.log(`[${horario}] ${nome} ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for'] || ipcliente}`);
            return next();
        }

        const grupo = await prismaClient.usuarioGrupo.findFirst({
            where: { user_id: req.userId },
            select: {
                grupo: {
                    select: {
                        funcionalidades: {
                            select: {
                                funcionalidade: {
                                    select: {
                                        rotas: {
                                            where: { rota: strrota },
                                            select: {
                                                rota: true
                                            }
                                        }

                                    }
                                }
                            }
                        }
                    }

                }
            }
        });
        if (!grupo) {
            console.log(`[${horario}] ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for'] || ipcliente} SEM GRUPO`);
            res.status(401).end();
            return;
        }

        const hasRotas = grupo.grupo.funcionalidades.some(f =>
            f.funcionalidade.rotas.length > 0
        );

        if (!hasRotas) {
            console.log(`[${horario}] ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for'] || ipcliente} SEM FUNCAO`);
            res.status(401).end();
            return;
        }
        if (req.method == "GET" && (req.originalUrl.startsWith("/materiais?"))) {

            return next();
        }

        console.log(`[${horario}] ${nome} ${req.method} ${req.originalUrl} ${nome}`);

        return next();


    } catch (err) {

        console.log(`[${horario}] ${req.method} ${req.originalUrl} ${req.headers['x-forwarded-for'] || ipcliente} SESSAO INVALIDA`);

        res.status(401).end();
        return;
    }
}