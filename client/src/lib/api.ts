export type CryptoProfitRequest = {
  buyPrice: number;
  sellPrice: number;
  quantity: number;
  buyFeePercent?: number;
  sellFeePercent?: number;
  buyFeeFlat?: number;
  sellFeeFlat?: number;
  taxPercent?: number;
};

export type CryptoProfitResponse = {
  buyCost: number;
  sellProceeds: number;
  profit: number;
  roiPercent: number;
  taxEstimated: number;
  profitAfterTax: number;
  roiPercentAfterTax: number;
  breakEvenSellPrice: number;
};

export type EnsAvailabilityRequest = {
  name: string;
};

export type EnsAvailabilityResponse = {
  input: string;
  name: string;
  label: string;
  available: boolean;
};

export type Keccak256Request = {
  input: string;
  encoding?: "utf8" | "hex";
};

export type Keccak256Response = {
  input: string;
  encoding: "utf8" | "hex";
  bytesHex: string;
  hash: string;
};

export type Base64HexConvertRequest = {
  input: string;
  from: "base64" | "hex";
  to: "base64" | "hex";
};

export type Base64HexConvertResponse = {
  input: string;
  from: "base64" | "hex";
  to: "base64" | "hex";
  bytesLength: number;
  output: string;
};

async function readErrorMessage(res: Response) {
  const contentType = res.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const data = (await res.json()) as { message?: string };
    return data.message ?? `Request failed (${res.status})`;
  }
  const text = await res.text();
  return text || `Request failed (${res.status})`;
}

export async function calculateCryptoProfit(body: CryptoProfitRequest): Promise<CryptoProfitResponse> {
  const res = await fetch("/api/tools/crypto-profit/calculate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }

  return (await res.json()) as CryptoProfitResponse;
}

export async function checkEnsAvailability(body: EnsAvailabilityRequest): Promise<EnsAvailabilityResponse> {
  const res = await fetch("/api/tools/ens-availability/check", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }

  return (await res.json()) as EnsAvailabilityResponse;
}

export async function generateKeccak256(body: Keccak256Request): Promise<Keccak256Response> {
  const res = await fetch("/api/tools/keccak256/hash", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }

  return (await res.json()) as Keccak256Response;
}

export async function convertBase64Hex(body: Base64HexConvertRequest): Promise<Base64HexConvertResponse> {
  const res = await fetch("/api/tools/base64-hex/convert", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(await readErrorMessage(res));
  }

  return (await res.json()) as Base64HexConvertResponse;
}


