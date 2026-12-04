import { CELO_SEPOLIA, createClient, signerFromPrivateKey } from "@altananetwork/sdk";

export type AltanaSessionStatus = "active" | "expired" | "revocation_pending" | "revoked" | "unknown";

export class AltanaAdapter {
  private client;

  constructor() {
    this.client = createClient({ chains: [CELO_SEPOLIA], defaultChainId: 11142220 });
  }

  createAgentSigner(privateKey?: string) {
    const normalizedKey = privateKey?.trim();
    if (!normalizedKey) throw new Error("ALTANA_AGENT_PRIVATE_KEY is not configured");
    if (!/^0x[0-9a-fA-F]{64}$/.test(normalizedKey)) {
      throw new Error("ALTANA_AGENT_PRIVATE_KEY must be a 32-byte hexadecimal private key");
    }
    return signerFromPrivateKey(normalizedKey as `0x${string}`);
  }

  async getSessionStatus(): Promise<AltanaSessionStatus> {
    return "unknown";
  }
}
