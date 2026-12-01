import { GetBuyerPurchaseReturnResponseData, GetBuyerPurchaseReturnResponseDataFromJSON, GetBuyerPurchaseReturnResponseDataToJSON } from './GetBuyerPurchaseReturnResponseData.ts';
export interface GetBuyerPurchaseReturnResponse {
	data: GetBuyerPurchaseReturnResponseData;
}
export function GetBuyerPurchaseReturnResponseFromJSON(json: any): GetBuyerPurchaseReturnResponse {
	return GetBuyerPurchaseReturnResponseFromJSONTyped(json, false);
}
export function GetBuyerPurchaseReturnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseReturnResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerPurchaseReturnResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPurchaseReturnResponseToJSON(value?: GetBuyerPurchaseReturnResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPurchaseReturnResponseDataToJSON(value.data),
	};
}
