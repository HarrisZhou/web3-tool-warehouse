import { useState } from "react";
import { CryptoProfitCalculator } from "../tools/crypto-profit/CryptoProfitCalculator";
import { EnsAvailabilityChecker } from "../tools/ens-availability/EnsAvailabilityChecker";
import { Keccak256Generator } from "../tools/keccak256/Keccak256Generator";
import { Base64HexConverter } from "../tools/base64-hex/Base64HexConverter";

export function App() {
  const [tool, setTool] = useState<"crypto-profit" | "ens-availability" | "keccak256" | "base64-hex">("crypto-profit");

  return (
    <div className="page">
      <header className="header">
        <div className="header__title">Web3 Tool Warehouse</div>
        <div className="header__subtitle">A collection of small crypto utilities</div>
      </header>

      <main className="content">
        <div className="shell">
          <nav className="sidebar" role="tablist" aria-label="Tools">
            <button
              className="tab"
              role="tab"
              aria-selected={tool === "crypto-profit"}
              tabIndex={tool === "crypto-profit" ? 0 : -1}
              onClick={() => setTool("crypto-profit")}
            >
              Crypto profit
            </button>
            <button
              className="tab"
              role="tab"
              aria-selected={tool === "ens-availability"}
              tabIndex={tool === "ens-availability" ? 0 : -1}
              onClick={() => setTool("ens-availability")}
            >
              ENS availability
            </button>
            <button
              className="tab"
              role="tab"
              aria-selected={tool === "keccak256"}
              tabIndex={tool === "keccak256" ? 0 : -1}
              onClick={() => setTool("keccak256")}
            >
              Keccak256
            </button>
            <button
              className="tab"
              role="tab"
              aria-selected={tool === "base64-hex"}
              tabIndex={tool === "base64-hex" ? 0 : -1}
              onClick={() => setTool("base64-hex")}
            >
              Base64 ↔ hex
            </button>
          </nav>

          <section className="shell__content" role="tabpanel">
            {tool === "crypto-profit" ? (
              <CryptoProfitCalculator />
            ) : tool === "ens-availability" ? (
              <EnsAvailabilityChecker />
            ) : tool === "base64-hex" ? (
              <Base64HexConverter />
            ) : (
              <Keccak256Generator />
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        API: <code>/api/tools/*</code>
      </footer>
    </div>
  );
}


