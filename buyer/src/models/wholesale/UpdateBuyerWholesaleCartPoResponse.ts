import { UpdateBuyerWholesaleCartPoResponseData, UpdateBuyerWholesaleCartPoResponseDataFromJSON, UpdateBuyerWholesaleCartPoResponseDataToJSON } from './UpdateBuyerWholesaleCartPoResponseData.ts';
export interface UpdateBuyerWholesaleCartPoResponse {
	data: UpdateBuyerWholesaleCartPoResponseData;
}
export function UpdateBuyerWholesaleCartPoResponseFromJSON(json: any): UpdateBuyerWholesaleCartPoResponse {
	return UpdateBuyerWholesaleCartPoResponseFromJSONTyped(json, false);
}
export function UpdateBuyerWholesaleCartPoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerWholesaleCartPoResponse {
	if (json == null) return json;
	return {
		'data': UpdateBuyerWholesaleCartPoResponseDataFromJSON(json['data']),
	};
}
export function UpdateBuyerWholesaleCartPoResponseToJSON(value?: UpdateBuyerWholesaleCartPoResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBuyerWholesaleCartPoResponseDataToJSON(value.data),
	};
}
