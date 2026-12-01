import { GetBuyerCatalogListingPriceResponseData, GetBuyerCatalogListingPriceResponseDataFromJSON, GetBuyerCatalogListingPriceResponseDataToJSON } from './GetBuyerCatalogListingPriceResponseData.ts';
export interface GetBuyerCatalogListingPriceResponse {
	data: GetBuyerCatalogListingPriceResponseData;
}
export function GetBuyerCatalogListingPriceResponseFromJSON(json: any): GetBuyerCatalogListingPriceResponse {
	return GetBuyerCatalogListingPriceResponseFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingPriceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCatalogListingPriceResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCatalogListingPriceResponseToJSON(value?: GetBuyerCatalogListingPriceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCatalogListingPriceResponseDataToJSON(value.data),
	};
}
