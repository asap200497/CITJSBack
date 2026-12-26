import { PrismaClient } from '@prisma/client';
import {  hsmService } from './hsm/HsmService'

export const crytpoService = {

    derivekey: async (keylabel: string, context: string) => {

        const slot = hsmService.getDefaultSlot();
        const session = hsmService.openSession(slot);

        try {

            hsmService.login(
                session,
                process.env.PKCS11_TOKEN_USERPASSW!
            );

            const masterKeyHandle = hsmService.findKeyByLabel(
                session,
                keylabel
            );

            const derivedKeyHandle = hsmService.deriveSymmetricKey(
                session,
                masterKeyHandle,
                Buffer.from(context, "utf8"),
                true
            );

            const info = hsmService.getKeyInfo(
                session,
                derivedKeyHandle
            );

            const kcv = hsmService.calculateKCVFromHSM(
                session,
                derivedKeyHandle
            );

            const keyValue = hsmService.getKeyValue(
                session,
                derivedKeyHandle
            );

            try {
                return {
                    keylabel,
                    context,
                    algorithm: info.algoritmo,
                    keyLength: info.keyLength,
                    kcv,
                    value: keyValue.toString("hex").toUpperCase()
                };
            } finally {
                keyValue.fill(0);
            }

        } finally {
            hsmService.closeSession(session);
        }
    },
    deriveAndWrap: async (
    keylabel: string,
    context: string,
    wrappingKeyLabel: string
) => {

    const slot = hsmService.getDefaultSlot();
    const session = hsmService.openSession(slot);

    try {

        hsmService.login(
            session,
            process.env.PKCS11_TOKEN_USERPASSW!
        );

        const masterKeyHandle = hsmService.findKeyByLabel(
            session,
            keylabel
        );

        const wrappingKeyHandle = hsmService.findKeyByLabel(
            session,
            wrappingKeyLabel
        );

        const derivedKeyHandle = hsmService.deriveSymmetricKey(
            session,
            masterKeyHandle,
            Buffer.from(context, "utf8"),
            true,  // Extractable
            true   // Sensitive
        );

        try {

            const info = hsmService.getKeyInfo(
                session,
                derivedKeyHandle
            );

            const kcv = hsmService.calculateKCVFromHSM(
                session,
                derivedKeyHandle
            );

            const wrappedKey = hsmService.wrapKey(
                session,
                wrappingKeyHandle,
                derivedKeyHandle
            );

            return {
                keylabel,
                context,
                wrappingKeyLabel,
                algorithm: info.algoritmo,
                keyLength: info.keyLength,
                wrappingAlgorithm: "AES-KW",
                kcv,
                wrappedKey: wrappedKey
                    .toString("hex")
                    .toUpperCase()
            };

        } finally {

            hsmService.destroyKeyByHandle(
                session,
                derivedKeyHandle
            );
        }

    } finally {

        hsmService.closeSession(session);
    }
}   
};