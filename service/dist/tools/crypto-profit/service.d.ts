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
export declare function calculateCryptoProfit(input: CryptoProfitInput): CryptoProfitOutput;
//# sourceMappingURL=service.d.ts.map