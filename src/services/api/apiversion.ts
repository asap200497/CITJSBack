
import prismaClient from "../../prisma"
import { buildInfo } from "../../build-info";
import { hsmService } from '../../services/hsm/HsmService';

interface CategoryRequest {
    name: string;
}

class Api {
    execute() {
for (const slot of hsmService.getSlots()) {

    const token = hsmService.getTokenInfo(slot);

    console.log("Token:", token.label.trim());

    console.log(
        JSON.stringify(
            hsmService.getKeyGenerationCapabilities(slot),
            null,
            2
        )
    );
}
        return (buildInfo);
    }
}

export { Api }