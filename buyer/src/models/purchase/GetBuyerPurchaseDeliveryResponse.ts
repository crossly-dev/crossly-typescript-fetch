import { GetBuyerPurchaseDeliveryResponseData, GetBuyerPurchaseDeliveryResponseDataFromJSON, GetBuyerPurchaseDeliveryResponseDataToJSON } from './GetBuyerPurchaseDeliveryResponseData.ts';
export interface GetBuyerPurchaseDeliveryResponse {
	data: GetBuyerPurchaseDeliveryResponseData;
}
export function GetBuyerPurchaseDeliveryResponseFromJSON(json: any): GetBuyerPurchaseDeliveryResponse {
	return GetBuyerPurchaseDeliveryResponseFromJSONTyped(json, false);
}
export function GetBuyerPurchaseDeliveryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseDeliveryResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerPurchaseDeliveryResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPurchaseDeliveryResponseToJSON(value?: GetBuyerPurchaseDeliveryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPurchaseDeliveryResponseDataToJSON(value.data),
	};
}
