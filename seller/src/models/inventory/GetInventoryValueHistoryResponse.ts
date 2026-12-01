import { GetInventoryValueHistoryResponseData, GetInventoryValueHistoryResponseDataFromJSON, GetInventoryValueHistoryResponseDataToJSON } from './GetInventoryValueHistoryResponseData.ts';
export interface GetInventoryValueHistoryResponse {
	data: GetInventoryValueHistoryResponseData;
}
export function GetInventoryValueHistoryResponseFromJSON(json: any): GetInventoryValueHistoryResponse {
	return GetInventoryValueHistoryResponseFromJSONTyped(json, false);
}
export function GetInventoryValueHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryValueHistoryResponse {
	if (json == null) return json;
	return {
		'data': GetInventoryValueHistoryResponseDataFromJSON(json['data']),
	};
}
export function GetInventoryValueHistoryResponseToJSON(value?: GetInventoryValueHistoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventoryValueHistoryResponseDataToJSON(value.data),
	};
}
