export interface GetVaultMarketAdvanceQuoteResponseSale {
	ref: string;
	askId?: string | null;
	priceCents?: number | null;
}
export function GetVaultMarketAdvanceQuoteResponseSaleFromJSON(json: any): GetVaultMarketAdvanceQuoteResponseSale {
	return GetVaultMarketAdvanceQuoteResponseSaleFromJSONTyped(json, false);
}
export function GetVaultMarketAdvanceQuoteResponseSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdvanceQuoteResponseSale {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'askId': json['askId'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
	};
}
export function GetVaultMarketAdvanceQuoteResponseSaleToJSON(value?: GetVaultMarketAdvanceQuoteResponseSale | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'askId': value.askId,
		'priceCents': value.priceCents,
	};
}
