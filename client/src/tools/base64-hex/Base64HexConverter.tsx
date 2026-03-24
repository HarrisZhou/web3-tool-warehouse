import { useMemo, useState } from "react";
import { convertBase64Hex, type Base64HexConvertResponse } from "../../lib/api";

export function Base64HexConverter() {
  const [from, setFrom] = useState<"hex" | "base64">("hex");
  const [to, setTo] = useState<"hex" | "base64">("base64");
  const [input, setInput] = useState("0x68656c6c6f");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Base64HexConvertResponse | null>(null);

  const req = useMemo(() => ({ input, from, to }), [input, from, to]);

  async function onConvert() {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const out = await convertBase64Hex(req);
      setResult(out);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  function swap() {
    setFrom(to);
    setTo(from);
    setInput("");
    setResult(null);
    setError(null);
  }

  return (
    <section className="card">
      <div className="card__body">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>Base64 ↔ hex converter</div>
            <div className="muted" style={{ marginTop: 4 }}>
              Converts between <code>hex</code> bytes (supports optional <code>0x</code>) and <code>base64</code>.
            </div>
          </div>
          <div className="row">
            <button className="btn" onClick={swap} disabled={loading}>
              Swap
            </button>
            <button className="btn" onClick={onConvert} disabled={loading}>
              {loading ? "Converting..." : "Convert"}
            </button>
          </div>
        </div>

        <div style={{ height: 14 }} />

        <div className="grid">
          <div className="field col-4">
            <label>From</label>
            <select value={from} onChange={(e) => setFrom(e.target.value as any)} className="select">
              <option value="hex">hex</option>
              <option value="base64">base64</option>
            </select>
          </div>
          <div className="field col-4">
            <label>To</label>
            <select value={to} onChange={(e) => setTo(e.target.value as any)} className="select">
              <option value="hex">hex</option>
              <option value="base64">base64</option>
            </select>
          </div>

          <div className="field col-12">
            <label>Input</label>
            <textarea
              className="textarea"
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={from === "hex" ? "0x…" : "SGVsbG8="}
            />
          </div>
        </div>

        {error ? <div className="error">{error}</div> : null}

        {result ? (
          <div className="results">
            <div className="grid">
              <div className="col-12 metric">
                <div className="metric__label">Bytes</div>
                <div className="metric__value">{result.bytesLength}</div>
              </div>
              <div className="col-12 metric">
                <div className="metric__label">Output</div>
                <div className="metric__value" style={{ overflow: "auto" }}>
                  <code>{result.output}</code>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

