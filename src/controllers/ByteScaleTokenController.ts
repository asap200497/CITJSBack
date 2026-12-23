import express from 'express'
import crypto from "crypto";
import { Request, Response } from 'express';
import { userService } from '../services/userService';
import jwt from 'jsonwebtoken';


const apiKey = "public_kW2K8Pn6B76PFRND3a5DKGmWofxk";         // public
const apiSecret = "secret_kW2K8Pn9rAxUKUVwJSWt564Dvd5P";   // secret from dashboard


export const byteScaleController = {
    post: async (req: Request, res: Response) => {

        const expires = Math.floor(Date.now() / 1000) + 15 * 60; // 15 min

        const payload = {
            path: "/uploads",
            permissions: ["upload"],
            expires,
        };
        const payloadStr = JSON.stringify(payload);
        const encodedPayload = Buffer.from(payloadStr).toString("base64");
          const signature = crypto
        .createHmac("sha256", apiSecret)
        .update(encodedPayload)
         .digest("hex");

        const token = `${signature}.${encodedPayload}`;

        res.json({ token });

    },
    getById: async (req: Request, res: Response) => {

        const { id } = req.params;

 

        const expires = Math.floor(Date.now() / 1000) + 15 * 60; // 15 min

        const payload = {
            path: "/uploads",
            permissions: ["download"],
            expires,
        };
        const payloadStr = JSON.stringify(payload);
        const encodedPayload = Buffer.from(payloadStr).toString("base64");
          const signature = crypto
        .createHmac("sha256", apiSecret)
        .update(encodedPayload)
         .digest("hex");

        const token = `${signature}.${encodedPayload}`;

        res.json({ token });

    },
    delete: async ( destipath: string) => {

        const expires = Math.floor(Date.now() / 1000) + 60 * 60; // 15 min

        const payload = {
        accountId: "kW2K8Pn",
        access: {
            pathPermissions: [
            {
                match: {
                path: destipath,
                scope: "Exact"
                },
                permissions: {
                write: {
                    file: {
                    deleteFile: true
                    }
                }
                }
            }
            ]
        },
        exp: Math.floor(Date.now() / 1000) + 60 * 5,
        };
        const payloadStr = JSON.stringify(payload);
        const encodedPayload = Buffer.from(payloadStr).toString("base64");
          const signature = crypto
        .createHmac("sha256", apiSecret)
        .update(encodedPayload)
         .digest("hex");

        const token = `${signature}.${encodedPayload}`;       
        
        /*
        const payloadStr = JSON.stringify(payload);
        const encodedPayload = Buffer.from(payloadStr).toString("base64");
          const signature = crypto
        .createHmac("sha256", apiSecret)
        .update(encodedPayload)
         .digest("hex");

        const token = `${signature}.${encodedPayload}`;*/

        return token ;

    }

 
};