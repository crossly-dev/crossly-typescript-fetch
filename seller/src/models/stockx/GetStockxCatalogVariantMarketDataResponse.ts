import { GetStockxCatalogVariantMarketDataResponseData, GetStockxCatalogVariantMarketDataResponseDataFromJSON, GetStockxCatalogVariantMarketDataResponseDataToJSON } from './GetStockxCatalogVariantMarketDataResponseData.ts';
export interface GetStockxCatalogVariantMarketDataResponse {
	data: GetStockxCatalogVariantMarketDataResponseData;
}
export function GetStockxCatalogVariantMarketDataResponseFromJSON(json: any): GetStockxCatalogVariantMarketDataResponse {
	return GetStockxCatalogVariantMarketDataResponseFromJSONTyped(json, false);
}
export function GetStockxCatalogVariantMarketDataResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStockxCatalogVariantMarketDataResponse {
	if (json == null) return json;
	return {
		'data': GetStockxCatalogVariantMarketDataResponseDataFromJSON(json['data']),
	};
}
export function GetStockxCatalogVariantMarketDataResponseToJSON(value?: GetStockxCatalogVariantMarketDataResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStockxCatalogVariantMarketDataResponseDataToJSON(value.data),
	};
}
