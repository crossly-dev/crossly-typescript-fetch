import { GetBuyerMarketPurchaseOptionResponseData, GetBuyerMarketPurchaseOptionResponseDataFromJSON, GetBuyerMarketPurchaseOptionResponseDataToJSON } from './GetBuyerMarketPurchaseOptionResponseData.ts';
export interface GetBuyerMarketPurchaseOptionResponse {
	data: GetBuyerMarketPurchaseOptionResponseData;
}
export function GetBuyerMarketPurchaseOptionResponseFromJSON(json: any): GetBuyerMarketPurchaseOptionResponse {
	return GetBuyerMarketPurchaseOptionResponseFromJSONTyped(json, false);
}
export function GetBuyerMarketPurchaseOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerMarketPurchaseOptionResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerMarketPurchaseOptionResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerMarketPurchaseOptionResponseToJSON(value?: GetBuyerMarketPurchaseOptionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerMarketPurchaseOptionResponseDataToJSON(value.data),
	};
}
