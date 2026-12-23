import { Request, Response } from 'express'

import { ListProductsStatusService } from '../../services/product/ListProductsStatusService'

class ListProductsControllerStatus {
    async handle(req: Request, res: Response) {


        const protocol = req.protocol; // 'http' or 'https'
        const host = req.get("host");
        const fullBaseUrl = `${protocol}://${host}`;

        const user_id = req.userId;
        const status = req.params.status;
        const page = parseInt(req.query.page as string) || 1;
        const pageSize = parseInt(req.query.pageSize as string) || 10;
        const skip = (page - 1) * pageSize;

        const list = new ListProductsStatusService();
        const products = await list.execute(["ONLINE"], user_id, skip, pageSize);
        const data = [];
        for (const element of products.data) {
            const { banner, ...rest } = element;
            const link = banner.replace(process.env.STORAGE, fullBaseUrl + "/pdfs");
            data.push({ banner: link, ...rest });
        }
        res.json({ data, total: products.total });
    }

}


export { ListProductsControllerStatus }