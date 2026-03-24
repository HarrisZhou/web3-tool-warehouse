export type EnsAvailabilityInput = {
    name: string;
};
export type EnsAvailabilityOutput = {
    input: string;
    name: string;
    label: string;
    available: boolean;
};
export declare function checkEnsAvailability(input: EnsAvailabilityInput): Promise<EnsAvailabilityOutput>;
//# sourceMappingURL=service.d.ts.map