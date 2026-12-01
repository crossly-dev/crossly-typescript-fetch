export interface GetVaultMarketSharePreviewResponseTerms {
	totalShares: number;
	priceCents: number;
	retainedShares: number;
	offeredShares: number;
	minRaiseShares: number;
	minRaiseCents: number;
	maxRaiseCents: number;
	/** The offering valuation: price x every share. */
	valuationCents: number;
	reserveCents: number;
	days: number;
	originationFeeBps: number;
}
export function GetVaultMarketSharePreviewResponseTermsFromJSON(json: any): GetVaultMarketSharePreviewResponseTerms {
	return GetVaultMarketSharePreviewResponseTermsFromJSONTyped(json, false);
}
export function GetVaultMarketSharePreviewResponseTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePreviewResponseTerms {
	if (json == null) return json;
	return {
		'totalShares': json['totalShares'],
		'priceCents': json['priceCents'],
		'retainedShares': json['retainedShares'],
		'offeredShares': json['offeredShares'],
		'minRaiseShares': json['minRaiseShares'],
		'minRaiseCents': json['minRaiseCents'],
		'maxRaiseCents': json['maxRaiseCents'],
		'valuationCents': json['valuationCents'],
		'reserveCents': json['reserveCents'],
		'days': json['days'],
		'originationFeeBps': json['originationFeeBps'],
	};
}
export function GetVaultMarketSharePreviewResponseTermsToJSON(value?: GetVaultMarketSharePreviewResponseTerms | null): any {
	if (value == null) return value;
	return {
		'totalShares': value.totalShares,
		'priceCents': value.priceCents,
		'retainedShares': value.retainedShares,
		'offeredShares': value.offeredShares,
		'minRaiseShares': value.minRaiseShares,
		'minRaiseCents': value.minRaiseCents,
		'maxRaiseCents': value.maxRaiseCents,
		'valuationCents': value.valuationCents,
		'reserveCents': value.reserveCents,
		'days': value.days,
		'originationFeeBps': value.originationFeeBps,
	};
}
