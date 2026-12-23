
import prismaClient from "../../prisma";
import { hsmService } from "./HsmService";

class SyncAlgorithmsService {

    async execute(slot: Buffer) {

        const capabilities =
            hsmService.getKeyGenerationCapabilities(slot);

        const algorithms =
            await prismaClient.algoritmos.findMany();


        const updates = algorithms.map(algorithm => {

            const enabled = capabilities.some(capability =>
                capability.name === algorithm.algoritmo &&
                capability.size === algorithm.keylen
            );

            console.log(
                `HSM Algorithm: ${algorithm.algoritmo.padEnd(12)}` +
                ` ${enabled ? "ENABLED" : "DISABLED"}`
            );

            return prismaClient.algoritmos.update({
                where: {
                    id: algorithm.id
                },
                data: {
                    enabled: enabled
                }
            });
        });

        await prismaClient.$transaction(updates);

        console.log("HSM algorithms synchronized");
    }
}

export const syncAlgorithmsService =
    new SyncAlgorithmsService();
