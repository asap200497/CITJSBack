import { Request, Response} from 'express'

import { CreateProductService } from '../../services/product/CreateProductService'
import fs from 'fs';
import path from 'path';
import archiver from 'archiver';



class CreateProductController {
    async handle(req: Request, res: Response) {
        var upfilepath = "";
        var uporiginal = "";


        const createProductService = new CreateProductService ();
        try {
            const files = req.files as unknown as Express.Multer.File[];

            if (!files || files.length === 0) {
                res.status(400).json({ error: 'No files received' });
                return;
             }

            if (files.length === 1) {
                const file = files[0];
                const filePath = path.resolve(file.path);
                upfilepath = filePath;
                uporiginal =  file.originalname;
                //res.download(filePath, file.originalname);
            } else {

                const firstFile = files[0];
                const originalBaseName = path.basename(firstFile.path, path.extname(firstFile.path));
                const zipFilename = `${originalBaseName}.zip`;
                const zipDir = path.dirname(firstFile.path);
                const zipFullPath = path.join(zipDir, zipFilename);
                upfilepath = zipFullPath;
                uporiginal = files[0].originalname.replace(/\.[^/.]+$/, "") + ".zip";;

                const output = fs.createWriteStream(zipFullPath);
                const archive = archiver('zip', { zlib: { level: 9 } });

                output.on('close', () => {

                    }
                );
                archive.on('error', (err) => {
                        throw err;
                });
                archive.pipe(output);
                for (const file of files) {
                    archive.file(file.path, { name: file.originalname });                    
                }
                await archive.finalize();
                for (const file of files) {   
                     fs.unlink(file.path, (err) => {
                        if (err) {
                            console.error("Error deleting archive:", err);
                        } else {
                        }
                    });            
                }                    
            }
        } catch (err) {
             console.error(err);
            res.status(500).json({ error: 'Internal server error' });
            return;
        }
        const product = await createProductService.execute( {
                ...req.body, banner : upfilepath, originalbanner : uporiginal
             });
         res.json(product);

    };

}

export { CreateProductController }