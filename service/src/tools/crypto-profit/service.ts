import Big from "big.js";

export type CryptoProfitInput = {
  buyPrice: number;
  sellPrice: number;
  quantity: number;
  buyFeePercent?: number | undefined;
  sellFeePercent?: number | undefined;
  buyFeeFlat?: number | undefined;
  sellFeeFlat?: number | undefined;
  taxPercent?: number | undefined;
};

export type CryptoProfitOutput = {
  buyCost: number;
  sellProceeds: number;
  profit: number;
  roiPercent: number;
  taxEstimated: number;
  profitAfterTax: number;
  roiPercentAfterTax: number;
  breakEvenSellPrice: number;
};

function pct(p: number | undefined) {
  return Big(p ?? 0).div(100);
}

function n(x: Big) {
  // Keep responses JSON-number friendly while avoiding long float tails.
  return Number(x.round(12, Big.roundHalfUp).toString());
}

export function calculateCryptoProfit(input: CryptoProfitInput): CryptoProfitOutput {
  const q = Big(input.quantity);
  const buyPrice = Big(input.buyPrice);
  const sellPrice = Big(input.sellPrice);

  const buyNotional = buyPrice.times(q);
  const sellNotional = sellPrice.times(q);

  const buyFee = buyNotional.times(pct(input.buyFeePercent)).plus(input.buyFeeFlat ?? 0);
  const sellFee = sellNotional.times(pct(input.sellFeePercent)).plus(input.sellFeeFlat ?? 0);

  const buyCost = buyNotional.plus(buyFee);
  const sellProceeds = sellNotional.minus(sellFee);
  const profit = sellProceeds.minus(buyCost);
  const roiPercent = buyCost.eq(0) ? Big(0) : profit.div(buyCost).times(100);

  const taxableProfit = profit.gt(0) ? profit : Big(0);
  const taxEstimated = taxableProfit.times(pct(input.taxPercent));
  const profitAfterTax = profit.minus(taxEstimated);
  const roiPercentAfterTax = buyCost.eq(0) ? Big(0) : profitAfterTax.div(buyCost).times(100);

  const sellPct = pct(input.sellFeePercent);
  const denom = q.times(Big(1).minus(sellPct));
  const breakEvenSellPrice = denom.lte(0)
    ? Big(0)
    : buyCost.plus(input.sellFeeFlat ?? 0).div(denom);

  return {
    buyCost: n(buyCost),
    sellProceeds: n(sellProceeds),
    profit: n(profit),
    roiPercent: n(roiPercent),
    taxEstimated: n(taxEstimated),
    profitAfterTax: n(profitAfterTax),
    roiPercentAfterTax: n(roiPercentAfterTax),
    breakEvenSellPrice: n(breakEvenSellPrice),
  };
}


