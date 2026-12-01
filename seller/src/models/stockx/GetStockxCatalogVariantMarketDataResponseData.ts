export interface GetStockxCatalogVariantMarketDataResponseData {
	currencyCode: string;
	lowestAsk?: number | null;
	highestBid?: number | null;
	sellFaster?: number | null;
	earnMore?: number | null;
}
export function GetStockxCatalogVariantMarketDataResponseDataFromJSON(json: any): GetStockxCatalogVariantMarketDataResponseData {
	return GetStockxCatalogVariantMarketDataResponseDataFromJSONTyped(json, false);
}
export function GetStockxCatalogVariantMarketDataResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogVariantMarketDataResponseData {
	if (json == null) return json;
	return {
		'currencyCode': json['currencyCode'],
		'lowestAsk': json['lowestAsk'] ?? undefined,
		'highestBid': json['highestBid'] ?? undefined,
		'sellFaster': json['sellFaster'] ?? undefined,
		'earnMore': json['earnMore'] ?? undefined,
	};
}
export function GetStockxCatalogVariantMarketDataResponseDataToJSON(value?: GetStockxCatalogVariantMarketDataResponseData | null): any {
	if (value == null) return value;
	return {
		'currencyCode': value.currencyCode,
		'lowestAsk': value.lowestAsk,
		'highestBid': value.highestBid,
		'sellFaster': value.sellFaster,
		'earnMore': value.earnMore,
	};
}
