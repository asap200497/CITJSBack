export interface GenerateKeyParams {

    label: string;
    id: Buffer;

    algoritmo: string;
    keylen: number;
    mechanism: number;

    sign?: boolean | null;
    verify?: boolean | null;
    encrypt?: boolean | null;
    decrypt?: boolean | null;
    wrap?: boolean | null;
    unwrap?: boolean | null;
    derive?: boolean | null;

    sensitive?: boolean;
    extractable?: boolean;
    private?: boolean;
}
