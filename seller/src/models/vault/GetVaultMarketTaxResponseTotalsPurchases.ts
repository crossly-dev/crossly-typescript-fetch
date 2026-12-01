export interface GetVaultMarketTaxResponseTotalsPurchases {
	count: number;
	costCents: number;
}
export function GetVaultMarketTaxResponseTotalsPurchasesFromJSON(json: any): GetVaultMarketTaxResponseTotalsPurchases {
	return GetVaultMarketTaxResponseTotalsPurchasesFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponseTotalsPurchasesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseTotalsPurchases {
	if (json == null) return json;
	return {
		'count': json['count'],
		'costCents': json['costCents'],
	};
}
export function GetVaultMarketTaxResponseTotalsPurchasesToJSON(value?: GetVaultMarketTaxResponseTotalsPurchases | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'costCents': value.costCents,
	};
}
