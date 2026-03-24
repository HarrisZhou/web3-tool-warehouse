import { useMemo, useState } from "react";
import { generateKeccak256, type Keccak256Response } from "../../lib/api";

export function Keccak256Generator() {
  const [encoding, setEncoding] = useState<"utf8" | "hex">("utf8");
  const [input, setInput] = useState("hello");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Keccak256Response | null>(null);

  const req = useMemo(() => ({ input, encoding }), [input, encoding]);

  async function onHash() {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const out = await generateKeccak256(req);
      setResult(out);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <div className="card__body">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>Keccak256 hash generator</div>
            <div className="muted" style={{ marginTop: 4 }}>
              Hashes UTF-8 text or raw hex bytes using the API.
            </div>
          </div>
          <button className="btn" onClick={onHash} disabled={loading}>
            {loading ? "Hashing..." : "Generate"}
          </button>
        </div>

        <div style={{ height: 14 }} />

        <div className="grid">
          <div className="field col-4">
            <label>Encoding</label>
            <select
              value={encoding}
              onChange={(e) => setEncoding(e.target.value as "utf8" | "hex")}
              className="select"
            >
              <option value="utf8">utf8</option>
              <option value="hex">hex</option>
            </select>
          </div>
          <div className="field col-12">
            <label>Input</label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={encoding === "hex" ? "0x68656c6c6f" : "hello"}
            />
          </div>
        </div>

        {error ? <div className="error">{error}</div> : null}

        {result ? (
          <div className="results">
            <div className="grid">
              <div className="col-12 metric">
                <div className="metric__label">Bytes (hex)</div>
                <div className="metric__value">
                  <code>{result.bytesHex}</code>
                </div>
              </div>
              <div className="col-12 metric">
                <div className="metric__label">Keccak256</div>
                <div className="metric__value">
                  <code>{result.hash}</code>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

