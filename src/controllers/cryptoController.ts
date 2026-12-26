import { Request, Response } from 'express';
import { crytpoService } from '../services/cryptoService';




export const crytoControler = {
    derivekey: async (req: Request, res: Response) => {

        const keylabel = req.query.keylabel as string;
        const context = req.query.context as string;
        const keklabel = req.query.keklabel as string

        const cmcs = await crytpoService.deriveAndWrap(keylabel,context,keklabel);
        res.json(cmcs);
    },
    



};