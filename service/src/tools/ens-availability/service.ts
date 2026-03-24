import { Contract, JsonRpcProvider } from "ethers";

const ENS_ETH_REGISTRAR_CONTROLLER_MAINNET = "0x253553366Da8546fC250F225fe3d25d0C782303b";

const controllerAbi = ["function available(string name) view returns (bool)"] as const;

export type EnsAvailabilityInput = {
  name: string;
};

export type EnsAvailabilityOutput = {
  input: string;
  name: string;
  label: string;
  available: boolean;
};

function normalizeEthNameInput(input: string) {
  const trimmed = input.trim().toLowerCase();
  const name = trimmed.endsWith(".eth") ? trimmed : `${trimmed}.eth`;
  const label = name.slice(0, -".eth".length);

  if (!/^[a-z0-9-]+\.eth$/.test(name)) {
    throw new Error("Name must be a .eth label using only a-z, 0-9, and hyphen.");
  }

  // Basic ENS restrictions: labels cannot start or end with '-'
  if (label.startsWith("-") || label.endsWith("-")) {
    throw new Error("ENS label cannot start or end with '-'.");
  }

  return { name, label };
}

export async function checkEnsAvailability(input: EnsAvailabilityInput): Promise<EnsAvailabilityOutput> {
  const rpcUrl = process.env.ETH_RPC_URL;
  if (!rpcUrl) {
    throw new Error("Missing ETH_RPC_URL (Ethereum mainnet RPC URL) on the server.");
  }

  const controllerAddress = process.env.ENS_CONTROLLER_ADDRESS ?? ENS_ETH_REGISTRAR_CONTROLLER_MAINNET;

  const { name, label } = normalizeEthNameInput(input.name);

  const provider = new JsonRpcProvider(rpcUrl);
  const controller = new Contract(controllerAddress, controllerAbi, provider);

  // Controller expects the label without ".eth"
  const available = await (controller as unknown as { available: (name: string) => Promise<boolean> }).available(
    label,
  );

  return {
    input: input.name,
    name,
    label,
    available,
  };
}

