import { useState } from "react";
import { checkEnsAvailability, type EnsAvailabilityResponse } from "../../lib/api";

export function EnsAvailabilityChecker() {
  const [name, setName] = useState("example.eth");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EnsAvailabilityResponse | null>(null);

  async function onCheck() {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const out = await checkEnsAvailability({ name });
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
            <div style={{ fontWeight: 800, fontSize: 16 }}>ENS name availability</div>
            <div className="muted" style={{ marginTop: 4 }}>
              Checks <code>.eth</code> availability via the API (requires <code>ETH_RPC_URL</code> on the server).
            </div>
          </div>
          <button className="btn" onClick={onCheck} disabled={loading}>
            {loading ? "Checking..." : "Check"}
          </button>
        </div>

        <div style={{ height: 14 }} />

        <div className="grid">
          <div className="field col-12">
            <label>ENS name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="vitalik.eth" />
          </div>
        </div>

        {error ? <div className="error">{error}</div> : null}

        {result ? (
          <div className="results">
            <div className="grid">
              <div className="col-12 metric">
                <div className="metric__label">Normalized</div>
                <div className="metric__value">
                  <code>{result.name}</code>
                </div>
              </div>
              <div className="col-12 metric">
                <div className="metric__label">Availability</div>
                <div className={`metric__value ${result.available ? "good" : "bad"}`}>
                  {result.available ? "Available" : "Unavailable"}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

