import { PrismaClient } from '@prisma/client';
//import { connect } from 'http2';
import crypto from "crypto";
import { buffer } from 'stream/consumers';
import { hsmService} from "./hsm/HsmService"

const prisma = new PrismaClient();

export async function calculateKCVFromBuffer(keyBuffer: Buffer) {

    const zeroKey = Buffer.alloc(keyBuffer.length, 0x00);
    let kcv = ""; 
    console.log("tamanho",keyBuffer.length)
    let cipherKey: Buffer = keyBuffer;
    if (keyBuffer.length == 8 ||keyBuffer.length == 16 || keyBuffer.length == 24) {
        const iv = Buffer.alloc(8, 0x00);
        if (keyBuffer.length == 8) {
            cipherKey = Buffer.concat([
                keyBuffer,
                keyBuffer,
                keyBuffer
            ]);

        }
        if (keyBuffer.length == 16) {
            cipherKey = Buffer.concat([
                keyBuffer,
                keyBuffer.subarray(0, 8)
            ]);

        }
        if (keyBuffer.length == 24) {
            cipherKey = Buffer.concat([
                keyBuffer
            ]);

        }
        // Create cipher
        console.log("keybuffer len", keyBuffer.length)

        const cipher = crypto.createCipheriv("des-ede3", cipherKey, null);
  
        cipher.setAutoPadding(false); 

        let encrypted = cipher.update(zeroKey);
        encrypted = Buffer.concat([encrypted, cipher.final()]);

        kcv = encrypted.slice(0, 3).toString("hex").toUpperCase();
    }
    if (keyBuffer.length == 32) {
        const iv = Buffer.alloc(16, 0x00);

        // Create cipher

        const cipher = crypto.createCipheriv("aes-256-ecb", keyBuffer, null);
        cipher.setAutoPadding(false); // use PKCS#7 padding

        let encrypted = cipher.update(zeroKey);
        encrypted = Buffer.concat([encrypted, cipher.final()]);

        kcv = encrypted.slice(0, 3).toString("hex").toUpperCase();

    }
    const strbase = keyBuffer.toString("base64");
    // Return first 3 bytes of ciphertext as KCV
    return { kcv, valuebase64: strbase };
}
export async function calculateKCVFromMultilineHex(multilineHex: string) {
    // Remove all whitespace and newlines, convert to uppercase
    const cleanHex = multilineHex.replace(/[^0-9A-Fa-f]/g, "").toUpperCase();

    // Validate input
    if (cleanHex.length % 2 !== 0) {
        throw new Error("Invalid hex string: must contain complete bytes");
    }

    const keyBuffer = Buffer.from(cleanHex, "hex");

    // Create 24-byte zeroed 3DES key

    return await calculateKCVFromBuffer(keyBuffer);
}


export const llavesService = {
    getAllWithCount: async (skip = 0, take = 10) => {
        const [data, total] = await Promise.all([
            await prisma.llavesCifrado.findMany({
                skip,
                take,
                select: {
                    id: true,
                    label: true,
                    qty: true,
                    algoritmo: {
                        select: {
                            algoritmo: true,
                            keylen: true,
                        }
                    },
                    type: true,
                    kcv: true,
                    created_at: true,
                    components: {
                        select: {
                            id: true,
                            number: true,
                            kcv: true
                        }
                    },
                    _count: {
                        select: {
                            components: true
                        }
                    }
                }
            })
            ,
            await prisma.empresas.count()
        ]);

        return { data, total };
    },
    getById: async (id: string) => {
        return await prisma.llavesCifrado.findUnique({
            where: { id },
            select: {
                id: true,
                label: true,
                type: true,
                kcv: true,
                qty: true,

                created_at: true,
                components: {
                    select: {
                        id: true,
                        number: true,
                        kcv: true
                    }
                }


            }
        })

    },
    create: async (data: any) => {
        console.log(data)
        const {random,  ...restdata} = data;
        const key = await prisma.llavesCifrado.create({
           data: {
            ...restdata }
        });
        const algoritimo =await prisma.algoritmos.findUnique({ where: {id: key.type}});
        console.log(random)
        if (random) {
            const slot = hsmService.getSlotByTokenLabel(process.env.PKCS11_TOKEN_LABEL);
            const session = hsmService.openSession(slot);
            try {

                hsmService.login(session, process.env.PKCS11_TOKEN_USERPASSW);

                 const keyId = crypto.randomBytes(16);

                const keyHandle = hsmService.generateSymmetricKey(
                 session,
                    {
                        label: key.label,
                        id: Buffer.from(key.id.replace(/-/g, ""), "hex"),

                        algoritmo: algoritimo.algoritmo,
                        keylen: algoritimo.keylen,
                        mechanism: algoritimo.mechanism,
            
                        sign: key.sign,
                        verify: key.verify,
                        encrypt: key.encrypt,
                        decrypt: key.decrypt,
                        wrap: key.wrap,
                        unwrap: key.unwrap,
                        derive: key.derive,
                        sensitive: key.sensitive,
                        extractable: key.extractable,
                        private: key.private
                    }
            );
            const kcv = hsmService.calculateKCVFromHSM(
                session,
                keyHandle,
                algoritimo.algoritmo
            );
            await prisma.llavesCifrado.update({
                where: {
                    id: key.id
                },
                data: {
                    kcv: kcv
                }
            });


            } finally {

                 hsmService.closeSession(session);
            }
  
        } 
        return (key);
    },
    createkey: async (id: string, data: any) => {
        const key = await prisma.llavesCifrado.findFirst({ where: { id } });
        if (!key) {
            throw ("Key not found");
        }
        const lastcomponent = prisma.components.findFirst({
            where: { llavecifrado_id: id },
            orderBy: { number: 'desc' }
        })
        let ultimo = 1;
        if (lastcomponent) {
            ultimo = (await lastcomponent).number + 1;
        }
        const { value, ...restdados } = data;
       // const { kcv, valuebase64 } = await calculateKCVFromMultilineHex(value);

        const registro = await prisma.components.create({
            data: {
                llavecifrado_id: id,
                number: ultimo,
            //    valuebase64,
            //    kcv,
                ...restdados
            }
        });
        return (registro);
    },

    update: async (id: string, data: any) => {

        return await prisma.llavesCifrado.update({
            where: { id },
            data
        });

    },

    delete: async (id: string) => {
        const slot = hsmService.getSlotByTokenLabel(process.env.PKCS11_TOKEN_LABEL);
        const session = hsmService.openSession(slot);

        try {

            hsmService.login(session, process.env.PKCS11_TOKEN_USERPASSW);

            hsmService.deleteKey(session, id);

        } catch{
                console.log("sem chave no HSM")
        } finally {

            hsmService.closeSession(session);
        }
        await prisma.llavesCifrado.delete({
            where: { id },
        })
    },
    kcvcalc: async (bytes: string) => {
        console.log(bytes)
        return ((await calculateKCVFromMultilineHex(bytes)).kcv);
    },
    addcomponent: async (key_id: string, bytes: string) => {

        const { kcv, valuebase64 } = await calculateKCVFromMultilineHex(bytes);
        const key = await prisma.llavesCifrado.findUnique({
            where: { id: key_id },
            select: {
                id: true,
                qty: true,
                label: true,
                decrypt: true,
                encrypt: true,
                sign: true,
                verify: true,
                wrap: true, 
                unwrap: true,
                derive: true,
                private: true,
                extractable: true,
                sensitive: true,
                algoritmo: {
                    select: {
                        algoritmo: true,
                        keylen: true,
                        mechanism: true,
                    }
                },
                components: true,
                _count: {
                    select: {
                        components: true
                    }
                }
            }
        });

        const cont = key._count.components;
        if (cont < (key.qty - 1)) {
            const ret = await prisma.components.create({
                data: {
                    llavecifrado_id: key_id,
                    value: valuebase64,
                    kcv: kcv,
                    number: cont
                }
            })
            return key;
        }
        let buffer = Buffer.from(valuebase64, "base64");
        const componentes = await prisma.components.findMany({ where: { llavecifrado_id: key_id } });
        componentes.forEach(componente => {
            const buffer2 = Buffer.from(componente.value, "base64");
            for (let i = 0; i < buffer.length; ++i) {
                buffer[i] = buffer[i] ^ buffer2[i];
            }
        });

        const newkey = await calculateKCVFromBuffer(buffer);

        const slot = hsmService.getSlotByTokenLabel(process.env.PKCS11_TOKEN_LABEL);
        const session = hsmService.openSession(slot);
        
        try {

    hsmService.login(session, process.env.PKCS11_TOKEN_USERPASSW);

    const keyId = crypto.randomBytes(16);

    const keyHandle = hsmService.importSymmetricKey(
        session,
        {
            label: key.label,
            id: Buffer.from(key.id.replace(/-/g, ""), "hex"),

            algoritmo: key.algoritmo.algoritmo,
            keylen: key.algoritmo.keylen,
            mechanism: key.algoritmo.mechanism,
  
            sign: key.sign,
            verify: key.verify,
            encrypt: key.encrypt,
            decrypt: key.decrypt,
            wrap: key.wrap,
            unwrap: key.unwrap,
            derive: key.derive,
            sensitive: key.sensitive,
            extractable: key.extractable,
            private: key.private
        }, buffer
    );

    console.log("Key created successfully");
    console.log("Key ID:", keyId.toString("hex"));
    console.log("Key Handle:", keyHandle);

    } finally {

        hsmService.closeSession(session);
    }
        
        await prisma.llavesCifrado.update({ where: { id: key_id }, 
            data: { //value: newkey.valuebase64, 
                   kcv: newkey.kcv } });

        await prisma.components.deleteMany({ where: { llavecifrado_id: key_id } });

        return newkey;

    }

};