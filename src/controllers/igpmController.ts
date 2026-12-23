import { Request, Response } from 'express';
import axios from "axios";
import { tiersService } from '../services/configService';

const calculateAccumulatedIGPM = (values: number[]) => {
    return values.reduce((acc, current) => acc * (1 + current / 100), 1) - 1;
};


export const igpmController = {
    getAll: async (req: Request, res: Response) => {

    try {
            const response = await axios.get(
                "https://api.bcb.gov.br/dados/serie/bcdata.sgs.4175/dados/ultimos/12?formato=json"
            );

            const data = response.data;

            const monthlyRates = data.map((item: any) => parseFloat(item.valor.replace(",", ".")));

            const acumulado = calculateAccumulatedIGPM(monthlyRates);

            res.json({
                acumulado_percentual: (acumulado * 100).toFixed(2) + "%",
                meses_considerados: data.length,
                detalhe: data.map((d: any) => ({
                    data: d.data,
                    valor_percentual: d.valor,
                })),
            });
    } catch (error) {
        console.error("Erro ao buscar IGPM:", error);
        res.status(500).json({ error: "Erro ao buscar dados do IGPM" });
    }


} 

};