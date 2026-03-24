export type Base64HexConvertInput = {
    input: string;
    from: "base64" | "hex";
    to: "base64" | "hex";
};
export type Base64HexConvertOutput = {
    input: string;
    from: "base64" | "hex";
    to: "base64" | "hex";
    bytesLength: number;
    output: string;
};
export declare function convertBase64Hex(input: Base64HexConvertInput): Base64HexConvertOutput;
//# sourceMappingURL=service.d.ts.map