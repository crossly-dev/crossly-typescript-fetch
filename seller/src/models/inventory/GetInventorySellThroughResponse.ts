import { GetInventorySellThroughResponseData, GetInventorySellThroughResponseDataFromJSON, GetInventorySellThroughResponseDataToJSON } from './GetInventorySellThroughResponseData.ts';
export interface GetInventorySellThroughResponse {
	data: GetInventorySellThroughResponseData;
}
export function GetInventorySellThroughResponseFromJSON(json: any): GetInventorySellThroughResponse {
	return GetInventorySellThroughResponseFromJSONTyped(json, false);
}
export function GetInventorySellThroughResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventorySellThroughResponse {
	if (json == null) return json;
	return {
		'data': GetInventorySellThroughResponseDataFromJSON(json['data']),
	};
}
export function GetInventorySellThroughResponseToJSON(value?: GetInventorySellThroughResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventorySellThroughResponseDataToJSON(value.data),
	};
}
