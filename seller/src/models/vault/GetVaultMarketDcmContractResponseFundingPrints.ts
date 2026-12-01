export interface GetVaultMarketDcmContractResponseFundingPrints {
	periodStart: string;
	rateBps: number;
	premiumBps?: number | null;
	indexLevel?: number | null;
	printedAt?: string | null;
}
export function GetVaultMarketDcmContractResponseFundingPrintsFromJSON(json: any): GetVaultMarketDcmContractResponseFundingPrints {
	return GetVaultMarketDcmContractResponseFundingPrintsFromJSONTyped(json, false);
}
export function GetVaultMarketDcmContractResponseFundingPrintsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractResponseFundingPrints {
	if (json == null) return json;
	return {
		'periodStart': json['periodStart'],
		'rateBps': json['rateBps'],
		'premiumBps': json['premiumBps'] ?? undefined,
		'indexLevel': json['indexLevel'] ?? undefined,
		'printedAt': json['printedAt'] ?? undefined,
	};
}
export function GetVaultMarketDcmContractResponseFundingPrintsToJSON(value?: GetVaultMarketDcmContractResponseFundingPrints | null): any {
	if (value == null) return value;
	return {
		'periodStart': value.periodStart,
		'rateBps': value.rateBps,
		'premiumBps': value.premiumBps,
		'indexLevel': value.indexLevel,
		'printedAt': value.printedAt,
	};
}
