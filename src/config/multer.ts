// uploadConfig.ts

import crypto from 'crypto';
import multer from 'multer';
import fs from 'fs';
import { extname, resolve, join } from 'path';

export default {
    upload(baseFolder: string) {
        return multer({
            storage: multer.diskStorage({
                destination: (req, file, callback) => {
                    const now = new Date();
                    const year = now.getFullYear().toString();
                    const month = String(now.getMonth() + 1).padStart(2, '0');
                    const day = String(now.getDate()).padStart(2, '0');

                    const relativePath = join(year, month, day);
                    (req as any).uploadRelativePath = relativePath;

                    const fullPath = resolve(process.env.STORAGE, baseFolder, relativePath);
                    fs.mkdirSync(fullPath, { recursive: true });

                    callback(null, fullPath);
                },
                filename: (req, file, callback) => {
                    const filehash = crypto.randomBytes(16).toString("hex");
                    const filename = `${filehash}-${file.originalname}`;
                    (req as any).uploadedFilePath = join((req as any).uploadRelativePath, filename);
                    callback(null, filename);
                }
            }),
        });
    },
};
