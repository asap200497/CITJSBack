import express, { Request, Response, NextFunction } from 'express';
import fileUpload from 'express-fileupload';

import fs from "fs";
import cors from 'cors';
import https from "https";

import { router } from './routes'
import path from 'path'
import { isAuthenticated } from './middlewares/isAuthenticated'
import cron from "node-cron"
import { fileURLToPath } from 'url';
import { hsmService } from './services/hsm/HsmService';

import { syncAlgorithmsService } from    './services/hsm/SyncAlgorithmsService';


async function initializeHSM() {

    const libraryPath = process.env.PKCS11_LIBRARY;
    const tokenLabel = process.env.PKCS11_TOKEN_LABEL;

    if (!libraryPath) {
        throw new Error("PKCS11_LIBRARY not configured");
    }

    if (!tokenLabel) {
        throw new Error("PKCS11_TOKEN_LABEL not configured");
    }

    hsmService.initialize(libraryPath);

    const slots = hsmService.getSlots();

    console.log("HSM slots found:", slots.length);

    const slot = slots.find(slot => {

        const token = hsmService.getTokenInfo(slot);

        return token.label.trim() === tokenLabel;
    });

    if (!slot) {
        throw new Error(`HSM token not found: ${tokenLabel}`);
    }

    console.log("Selected HSM token:", tokenLabel);

    await syncAlgorithmsService.execute(slot);
}


const app = express();

initializeHSM();

app.locals.cwjwt = "";
app.locals.cwjwtdate = "";


app.disable('x-powered-by');

app.use(express.json());
app.use(cors());
app.set('trust proxy', true);
app.use(router);


cron.schedule("25 8 * * *", () => {
   console.log("Maintenance task");
})

const dev = process.env.NODE_ENV !== "production";

const server = dev
    ? app.listen(process.env.PORTBACK, () => {
        console.log("HTTP server running on port", process.env.PORTBACK);
    })
    : https.createServer({
        key: fs.readFileSync(process.env.SITE_KEY!),
        cert: fs.readFileSync(process.env.SITE_CERT!)
    }, app).listen(process.env.PORTBACK, () => {
        console.log("HTTPS server running on port", process.env.PORTBACK);
    });

let shuttingDown = false;

function shutdown() {

    if (shuttingDown) return;
    shuttingDown = true;

    console.log("Shutting down server...");

    server.close(() => {

        try {
            hsmService.finalize();
            process.exit(0);
        } catch (error) {
            console.error("HSM shutdown error:", error);
            process.exit(1);
        }

    });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
