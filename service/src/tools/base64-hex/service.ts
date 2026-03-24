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

function normalizeHexToBytes(input: string) {
  let hex = input.trim().toLowerCase();
  if (hex.startsWith("0x")) hex = hex.slice(2);
  if (hex === "") return Buffer.from([]);
  if (!/^[0-9a-f]+$/.test(hex)) {
    throw new Error("Invalid hex: only 0-9 and a-f allowed (optional 0x prefix).");
  }
  if (hex.length % 2 === 1) {
    hex = `0${hex}`;
  }
  return Buffer.from(hex, "hex");
}

function normalizeBase64ToBytes(input: string) {
  let s = input.trim();
  if (s === "") return Buffer.from([]);

  // Support URL-safe base64 by mapping to standard alphabet
  s = s.replace(/-/g, "+").replace(/_/g, "/");

  // Add padding if missing
  const pad = s.length % 4;
  if (pad === 2) s += "==";
  else if (pad === 3) s += "=";
  else if (pad === 1) {
    throw new Error("Invalid base64: length is not valid.");
  }

  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(s)) {
    throw new Error("Invalid base64 characters.");
  }

  return Buffer.from(s, "base64");
}

function bytesToHex(bytes: Buffer) {
  return `0x${bytes.toString("hex")}`;
}

function bytesToBase64(bytes: Buffer) {
  return bytes.toString("base64");
}

export function convertBase64Hex(input: Base64HexConvertInput): Base64HexConvertOutput {
  const bytes =
    input.from === "hex" ? normalizeHexToBytes(input.input) : normalizeBase64ToBytes(input.input);

  const output = input.to === "hex" ? bytesToHex(bytes) : bytesToBase64(bytes);

  return {
    input: input.input,
    from: input.from,
    to: input.to,
    bytesLength: bytes.length,
    output,
  };
}

