import { getBytes, hexlify, keccak256, toUtf8Bytes } from "ethers";
function normalizeHex(s) {
    const trimmed = s.trim().toLowerCase();
    if (trimmed === "")
        return "0x";
    if (trimmed.startsWith("0x"))
        return trimmed;
    return `0x${trimmed}`;
}
export function generateKeccak256(input) {
    const encoding = input.encoding ?? "utf8";
    if (encoding === "hex") {
        const bytesHex = normalizeHex(input.input);
        const bytes = getBytes(bytesHex);
        const normalizedBytesHex = hexlify(bytes);
        return {
            input: input.input,
            encoding,
            bytesHex: normalizedBytesHex,
            hash: keccak256(bytes),
        };
    }
    const bytes = toUtf8Bytes(input.input);
    const bytesHex = hexlify(bytes);
    return {
        input: input.input,
        encoding: "utf8",
        bytesHex,
        hash: keccak256(bytes),
    };
}
//# sourceMappingURL=service.js.map