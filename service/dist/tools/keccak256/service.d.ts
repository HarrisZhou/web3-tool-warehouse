export type Keccak256Input = {
    input: string;
    encoding?: "utf8" | "hex" | undefined;
};
export type Keccak256Output = {
    input: string;
    encoding: "utf8" | "hex";
    bytesHex: string;
    hash: string;
};
export declare function generateKeccak256(input: Keccak256Input): Keccak256Output;
//# sourceMappingURL=service.d.ts.map