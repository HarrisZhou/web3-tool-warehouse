import { useMemo, useState } from "react";
import { calculateCryptoProfit, type CryptoProfitResponse } from "../../lib/api";

function num(v: string) {
  const x = Number(v);
  return Number.isFinite(x) ? x : 0;
}

function fmtMoney(n: number) {
  return n.toLocaleString(undefined, { maximumFractionDigits: 10 });
}

function fmtPct(n: number) {
  return `${n.toLocaleString(undefined, { maximumFractionDigits: 6 })}%`;
}

export function CryptoProfitCalculator() {
  const [buyPrice, setBuyPrice] = useState("100");
  const [sellPrice, setSellPrice] = useState("120");
  const [quantity, setQuantity] = useState("2");

  const [buyFeePercent, setBuyFeePercent] = useState("0.1");
  const [sellFeePercent, setSellFeePercent] = useState("0.1");
  const [buyFeeFlat, setBuyFeeFlat] = useState("0");
  const [sellFeeFlat, setSellFeeFlat] = useState("0");
  const [taxPercent, setTaxPercent] = useState("0");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CryptoProfitResponse | null>(null);

  const req = useMemo(
    () => ({
      buyPrice: num(buyPrice),
      sellPrice: num(sellPrice),
      quantity: num(quantity),
      buyFeePercent: num(buyFeePercent),
      sellFeePercent: num(sellFeePercent),
      buyFeeFlat: num(buyFeeFlat),
      sellFeeFlat: num(sellFeeFlat),
      taxPercent: num(taxPercent),
    }),
    [buyPrice, sellPrice, quantity, buyFeePercent, sellFeePercent, buyFeeFlat, sellFeeFlat, taxPercent],
  );

  async function onCalculate() {
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const out = await calculateCryptoProfit(req);
      setResult(out);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  const profitClass = result ? (result.profitAfterTax >= 0 ? "good" : "bad") : "";

  return (
    <section className="card">
      <div className="card__body">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>Crypto profit calculator</div>
            <div className="muted" style={{ marginTop: 4 }}>
              Enter prices/quantity, optional fees, plus an optional tax rate estimate. Results come from the Fastify API.
            </div>
          </div>
          <button className="btn" onClick={onCalculate} disabled={loading}>
            {loading ? "Calculating..." : "Calculate"}
          </button>
        </div>

        <div style={{ height: 14 }} />

        <div className="grid">
          <div className="field col-4">
            <label>Buy price</label>
            <input inputMode="decimal" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} />
          </div>
          <div className="field col-4">
            <label>Sell price</label>
            <input inputMode="decimal" value={sellPrice} onChange={(e) => setSellPrice(e.target.value)} />
          </div>
          <div className="field col-4">
            <label>Quantity</label>
            <input inputMode="decimal" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          </div>

          <div className="field col-3">
            <label>Buy fee %</label>
            <input
              inputMode="decimal"
              value={buyFeePercent}
              onChange={(e) => setBuyFeePercent(e.target.value)}
            />
          </div>
          <div className="field col-3">
            <label>Sell fee %</label>
            <input
              inputMode="decimal"
              value={sellFeePercent}
              onChange={(e) => setSellFeePercent(e.target.value)}
            />
          </div>
          <div className="field col-3">
            <label>Buy fee (flat)</label>
            <input inputMode="decimal" value={buyFeeFlat} onChange={(e) => setBuyFeeFlat(e.target.value)} />
          </div>
          <div className="field col-3">
            <label>Sell fee (flat)</label>
            <input
              inputMode="decimal"
              value={sellFeeFlat}
              onChange={(e) => setSellFeeFlat(e.target.value)}
            />
          </div>
          <div className="field col-3">
            <label>Tax % (estimate)</label>
            <input inputMode="decimal" value={taxPercent} onChange={(e) => setTaxPercent(e.target.value)} />
          </div>
        </div>

        {error ? <div className="error">{error}</div> : null}

        {result ? (
          <div className="results">
            <div className="grid">
              <div className="col-6 metric">
                <div className="metric__label">Buy cost</div>
                <div className="metric__value">{fmtMoney(result.buyCost)}</div>
              </div>
              <div className="col-6 metric">
                <div className="metric__label">Sell proceeds</div>
                <div className="metric__value">{fmtMoney(result.sellProceeds)}</div>
              </div>
              <div className="col-6 metric">
                <div className="metric__label">Profit</div>
                <div className={`metric__value ${profitClass}`}>{fmtMoney(result.profit)}</div>
              </div>
              <div className="col-6 metric">
                <div className="metric__label">ROI</div>
                <div className={`metric__value ${profitClass}`}>{fmtPct(result.roiPercent)}</div>
              </div>
              <div className="col-6 metric">
                <div className="metric__label">Estimated tax</div>
                <div className="metric__value">{fmtMoney(result.taxEstimated)}</div>
              </div>
              <div className="col-6 metric">
                <div className="metric__label">Profit after tax</div>
                <div className={`metric__value ${profitClass}`}>{fmtMoney(result.profitAfterTax)}</div>
              </div>
              <div className="col-6 metric">
                <div className="metric__label">ROI after tax</div>
                <div className={`metric__value ${profitClass}`}>{fmtPct(result.roiPercentAfterTax)}</div>
              </div>
              <div className="col-12 metric">
                <div className="metric__label">Break-even sell price</div>
                <div className="metric__value">{fmtMoney(result.breakEvenSellPrice)}</div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}


