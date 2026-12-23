import { Request, Response} from 'express'

import { CreateTicketService } from '../../services/ticket/CreateTicketService'
import fs from 'fs';
import path from 'path';
import archiver from 'archiver';



class CreateTicketController {
    async handle(req: Request, res: Response) {
        var upfilepath = "";
        var uporiginal = "";

        console.log(req.body);
     
        const ticket = new CreateTicketService ();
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
        const product = await ticket.execute( {
                ...req.body, banner : upfilepath, originalbanner : uporiginal
             }, req.userId);
         res.json(product);

    };

    //     if (!req.file)
    //     {
    //          throw new Error("Error upload file")
    //          return;
    //     }
    //     else {
    //         const uploadedPath = (req as any).uploadedFilePath;
    //         const uploadedfname = (req as any).file.originalname;

    //          const product = await createProductService.execute( {
    //              ...req.body, banner : uploadedPath, originalbanner : uploadedfname

    //          });
    //          res.json(product);
    //    }

    // }

}

export { CreateTicketController }