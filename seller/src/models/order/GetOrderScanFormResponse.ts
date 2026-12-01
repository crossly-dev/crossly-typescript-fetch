import { ListOrderScanFormsItem, ListOrderScanFormsItemFromJSON, ListOrderScanFormsItemToJSON } from './ListOrderScanFormsItem.ts';
export interface GetOrderScanFormResponse {
	data: ListOrderScanFormsItem;
}
export function GetOrderScanFormResponseFromJSON(json: any): GetOrderScanFormResponse {
	return GetOrderScanFormResponseFromJSONTyped(json, false);
}
export function GetOrderScanFormResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderScanFormResponse {
	if (json == null) return json;
	return {
		'data': ListOrderScanFormsItemFromJSON(json['data']),
	};
}
export function GetOrderScanFormResponseToJSON(value?: GetOrderScanFormResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListOrderScanFormsItemToJSON(value.data),
	};
}
