import { ListPayoutCompareItem, ListPayoutCompareItemFromJSON, ListPayoutCompareItemToJSON } from './ListPayoutCompareItem.ts';
export interface GetPayoutEstimateResponse {
	data: ListPayoutCompareItem;
}
export function GetPayoutEstimateResponseFromJSON(json: any): GetPayoutEstimateResponse {
	return GetPayoutEstimateResponseFromJSONTyped(json, false);
}
export function GetPayoutEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutEstimateResponse {
	if (json == null) return json;
	return {
		'data': ListPayoutCompareItemFromJSON(json['data']),
	};
}
export function GetPayoutEstimateResponseToJSON(value?: GetPayoutEstimateResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListPayoutCompareItemToJSON(value.data),
	};
}
