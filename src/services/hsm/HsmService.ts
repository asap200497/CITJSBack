
import * as pkcs11js from "pkcs11js";
import { GenerateKeyParams } from "./HsmTypes"
import { mergeConfig } from "axios";
 
class HsmService {

    private pkcs11 = new pkcs11js.PKCS11();
    private initialized = false;

    public initialize(libraryPath: string): void {

        if (this.initialized) return;

        this.pkcs11.load(libraryPath);
        this.pkcs11.C_Initialize();

        this.initialized = true;

        console.log("PKCS#11 library initialized");
        console.log("Library:", libraryPath);
    }

public buildUsageTemplate(key: {
    sign?: boolean | null;
    verify?: boolean | null;
    encrypt?: boolean | null;
    decrypt?: boolean | null;
    wrap?: boolean | null;
    unwrap?: boolean | null;
    derive?: boolean | null;
}): pkcs11js.Template {

    const attributes = [
        { type: pkcs11js.CKA_SIGN, value: key.sign },
        { type: pkcs11js.CKA_VERIFY, value: key.verify },
        { type: pkcs11js.CKA_ENCRYPT, value: key.encrypt },
        { type: pkcs11js.CKA_DECRYPT, value: key.decrypt },
        { type: pkcs11js.CKA_WRAP, value: key.wrap },
        { type: pkcs11js.CKA_UNWRAP, value: key.unwrap },
        { type: pkcs11js.CKA_DERIVE, value: key.derive }
    ];

    return attributes
        .filter(attr => typeof attr.value === "boolean")
        .map(attr => ({
            type: attr.type,
            value: attr.value as boolean
        }));
}

    public finalize(): void {

        if (!this.initialized) return;

        this.pkcs11.C_Finalize();
        this.initialized = false;

        console.log("PKCS#11 library finalized");
    }

    public isInitialized(): boolean {
        return this.initialized;
    }

    private checkInitialized(): void {
        if (!this.initialized) {
            throw new Error("HSM not initialized");
        }
    }

    public getModuleInfo() {
        this.checkInitialized();
        return this.pkcs11.C_GetInfo();
    }

    public getSlots() {
        this.checkInitialized();
        return this.pkcs11.C_GetSlotList(true);
    }

    public getSlotInfo(slot: Buffer) {
        this.checkInitialized();
        return this.pkcs11.C_GetSlotInfo(slot);
    }

    public getTokenInfo(slot: Buffer) {
        this.checkInitialized();
        return this.pkcs11.C_GetTokenInfo(slot);
    }

    public getMechanisms(slot: Buffer) {
        this.checkInitialized();
        return this.pkcs11.C_GetMechanismList(slot);
    }

    public getMechanismInfo(slot: Buffer, mechanism: number) {
        this.checkInitialized();
        return this.pkcs11.C_GetMechanismInfo(slot, mechanism);
    }
    public getSlotByTokenLabel(tokenLabel: string): Buffer {

    this.checkInitialized();

    const slots = this.pkcs11.C_GetSlotList(true);

    for (const slot of slots) {

        const tokenInfo = this.pkcs11.C_GetTokenInfo(slot);

        if (tokenInfo.label.trim() === tokenLabel.trim()) {
            return slot;
        }
    }

    throw new Error(`HSM token not found: ${tokenLabel}`);
}

public getDefaultSlot(): Buffer {

    const tokenLabel = process.env.PKCS11_TOKEN_LABEL;

    if (!tokenLabel) {
        throw new Error("PKCS11_TOKEN_LABEL not configured");
    }

    return this.getSlotByTokenLabel(tokenLabel);
}
public getKeyGenerationCapabilities(slot: Buffer) {

    this.checkInitialized();

    const mechanisms = this.pkcs11.C_GetMechanismList(slot);

    const algorithms = [
        {
            name: "DES",
            mechanism: pkcs11js.CKM_DES_KEY_GEN,
            sizes: [8],
            fixed: true,
            asymmetric: false
        },
        {
            name: "DES2",
            mechanism: pkcs11js.CKM_DES2_KEY_GEN,
            sizes: [16],
            fixed: true,
            asymmetric: false
        },
        {
            name: "DES3",
            mechanism: pkcs11js.CKM_DES3_KEY_GEN,
            sizes: [24],
            fixed: true,
            asymmetric: false
        },
        {
            name: "AES",
            mechanism: pkcs11js.CKM_AES_KEY_GEN,
            sizes: [128, 192, 256],
            fixed: false,
            asymmetric: false
        },
        {
            name: "RSA",
            mechanism: pkcs11js.CKM_RSA_PKCS_KEY_PAIR_GEN,
            sizes: [1024, 2048, 3072, 4096],
            fixed: false,
            asymmetric: true
        },
        {
            name: "ECC",
            mechanism: pkcs11js.CKM_EC_KEY_PAIR_GEN,
            sizes: [224, 256, 384, 521],
            fixed: false,
            asymmetric: true
        }
    ];

    const result: { name: string; mechanism: Number, size: number }[] = [];

    for (const algorithm of algorithms) {

        if (!mechanisms.includes(algorithm.mechanism)) {
            continue;
        }

        const info = this.pkcs11.C_GetMechanismInfo(
            slot,
            algorithm.mechanism
        );

        const requiredFlag = algorithm.asymmetric
            ? pkcs11js.CKF_GENERATE_KEY_PAIR
            : pkcs11js.CKF_GENERATE;

        if (!(info.flags & requiredFlag)) {
            continue;
        }

        for (const size of algorithm.sizes) {

            if (algorithm.fixed) {

                result.push({
                    name: algorithm.name,
                    mechanism: algorithm.mechanism,
                    size: size
                });

                continue;
            }

            const mechanismSize = algorithm.asymmetric
                ? size
                : size / 8;

            if (
                mechanismSize >= info.minKeySize &&
                mechanismSize <= info.maxKeySize
            ) {
                result.push({
                    name: `${algorithm.name}${size}`,
                    mechanism: algorithm.mechanism,
                    size: mechanismSize
                });
            }
        }
    }

    return result;
}

public openSession(slot: Buffer): Buffer {

    this.checkInitialized();

    return this.pkcs11.C_OpenSession(
        slot,
        pkcs11js.CKF_SERIAL_SESSION |
        pkcs11js.CKF_RW_SESSION
    );
}
public closeSession(session: Buffer): void {

    this.pkcs11.C_CloseSession(session);
}

public login(session: Buffer, pin: string): void {

    this.pkcs11.C_Login(
        session,
        pkcs11js.CKU_USER,
        pin
    );
}

public logout(session: Buffer): void {

    this.pkcs11.C_Logout(session);
}
public generateSymmetricKey(
    session: Buffer,
    key: GenerateKeyParams
): Buffer {

    this.checkInitialized();

    let keyType: number;



    switch (key.algoritmo.toUpperCase()) {

        case "DES":
            keyType = pkcs11js.CKK_DES;
            break;

        case "DES2":
            keyType = pkcs11js.CKK_DES2;
            break;

        case "DES3":
            keyType = pkcs11js.CKK_DES3;
            break;

        case "AES128":
        case "AES192":
        case "AES256":
            keyType = pkcs11js.CKK_AES;
            break;

        default:
            throw new Error(
                `Unsupported algorithm: ${key.algoritmo}`
            );
    }

    const template: pkcs11js.Template = [

        {
            type: pkcs11js.CKA_CLASS,
            value: pkcs11js.CKO_SECRET_KEY
        },
        {
            type: pkcs11js.CKA_KEY_TYPE,
            value: keyType
        },
        {
            type: pkcs11js.CKA_LABEL,
            value: key.label
        },
        {
            type: pkcs11js.CKA_ID,
            value: key.id
        },
        {
            type: pkcs11js.CKA_TOKEN,
            value: true
        },
        {
            type: pkcs11js.CKA_PRIVATE,
            value: key.private ?? true
        },
        {
            type: pkcs11js.CKA_SENSITIVE,
            value: key.sensitive ?? true
        },
        {
            type: pkcs11js.CKA_EXTRACTABLE,
            value: key.extractable ?? false
        },

        ...this.buildUsageTemplate(key)
    ];

    // AES requires the key length in bytes.
    // DES key length is implied by the mechanism.

    if (keyType === pkcs11js.CKK_AES) {

        template.push({
            type: pkcs11js.CKA_VALUE_LEN,
            value: key.keylen
        });
    }

    const keyHandle = this.pkcs11.C_GenerateKey(
        session,
        {
            mechanism: key.mechanism
        },
        template
    );

    console.log(
        `HSM key generated: ${key.label}`
    );

    return keyHandle;
}



public importSymmetricKey(
    session: Buffer,
    key: GenerateKeyParams,
    keyValue: Buffer
): Buffer {

        this.checkInitialized();

        let keyType: number;
        let expectedLength: number;

        switch (key.algoritmo.toUpperCase()) {

            case "DES":
                keyType = pkcs11js.CKK_DES;
                expectedLength = 8;
                break;

            case "DES2":
                keyType = pkcs11js.CKK_DES2;
                expectedLength = 16;
                break;

            case "DES3":
                keyType = pkcs11js.CKK_DES3;
                expectedLength = 24;
                break;

            case "AES128":
                keyType = pkcs11js.CKK_AES;
                expectedLength = 16;
                break;

            case "AES192":
                keyType = pkcs11js.CKK_AES;
                expectedLength = 24;
                break;

            case "AES256":
                keyType = pkcs11js.CKK_AES;
                expectedLength = 32;
                break;

            default:
                throw new Error(
                    `Unsupported algorithm: ${key.algoritmo}`
                );
        }

        if (
            keyValue.length !== expectedLength ||
            key.keylen !== expectedLength
        ) {
            throw new Error(
                `Invalid key length for ${key.algoritmo}. ` +
                `Expected ${expectedLength} bytes.`
            );
        }

        const template: pkcs11js.Template = [

            {
                type: pkcs11js.CKA_CLASS,
                value: pkcs11js.CKO_SECRET_KEY
            },
            {
                type: pkcs11js.CKA_KEY_TYPE,
                value: keyType
            },
            {
                type: pkcs11js.CKA_LABEL,
                value: key.label
            },
            {
                type: pkcs11js.CKA_ID,
                value: key.id
            },
            {
                type: pkcs11js.CKA_TOKEN,
                value: true
            },
            {
                type: pkcs11js.CKA_PRIVATE,
                value: key.private ?? true
            },
            {
                type: pkcs11js.CKA_SENSITIVE,
                value: key.sensitive ?? true
            },
            {
                type: pkcs11js.CKA_EXTRACTABLE,
                value: key.extractable ?? false
            },
            {
                type: pkcs11js.CKA_VALUE,
                value: keyValue
            },

            ...this.buildUsageTemplate(key)
        ];

        const keyHandle = this.pkcs11.C_CreateObject(
            session,
            template
        );

        console.log(`HSM key imported: ${key.label}`);

        return keyHandle;
    }

    
public findKeyById(
    session: Buffer,
    id: Buffer,
    objectClass: number = pkcs11js.CKO_SECRET_KEY
): Buffer | null {

            this.checkInitialized();

        this.pkcs11.C_FindObjectsInit(session, [
            {
                type: pkcs11js.CKA_ID,
                value: id
            },
            {
                type: pkcs11js.CKA_CLASS,
                value: objectClass
            }
        ]);

        try {

            const objects = this.pkcs11.C_FindObjects(
                session,
                2
            );

            if (objects.length > 1) {
                throw new Error("Duplicate key ID in HSM");
            }

            return objects[0] ?? null;

        } finally {

            this.pkcs11.C_FindObjectsFinal(session);
        }
    }
    public uuidToKeyId(uuid: string): Buffer {

        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uuid)) {
            throw new Error("Invalid UUID");
        }

        return Buffer.from(uuid.replace(/-/g, ""), "hex");
    }
    public deleteKey(
        session: Buffer,
        uuid: string
    ): void {

        this.checkInitialized();

        const id = this.uuidToKeyId(uuid);

        const keyHandle = this.findKeyById(session, id);

        if (!keyHandle) {
            throw new Error(`Key not found in HSM: ${uuid}`);
        }

        this.pkcs11.C_DestroyObject(session, keyHandle);

        console.log(`HSM key deleted: ${uuid}`);
    }


public calculateKCVFromHSM(
    session: Buffer,
    keyHandle: Buffer,
    algoritmo: string
): string {

    this.checkInitialized();

    let mechanism: number;
    let blockSize: number;

    switch (algoritmo.toUpperCase()) {

        case "DES":
            mechanism = pkcs11js.CKM_DES_ECB;
            blockSize = 8;
            break;

        case "DES2":
        case "DES3":
            mechanism = pkcs11js.CKM_DES3_ECB;
            blockSize = 8;
            break;

        case "AES128":
        case "AES192":
        case "AES256":
            mechanism = pkcs11js.CKM_AES_ECB;
            blockSize = 16;
            break;

        default:
            throw new Error(
                `KCV not supported for ${algoritmo}`
            );
    }

    const zeroBlock = Buffer.alloc(blockSize, 0);

    this.pkcs11.C_EncryptInit(
        session,
        { mechanism },
        keyHandle
    );

    const encrypted = this.pkcs11.C_Encrypt(
        session,
        zeroBlock,
        Buffer.alloc(blockSize)
    );

    return encrypted
        .subarray(0, 3)
        .toString("hex")
        .toUpperCase();
}


}

export const hsmService = new HsmService();
