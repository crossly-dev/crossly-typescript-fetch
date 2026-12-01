import { GetAnalyticInventoryResponseData, GetAnalyticInventoryResponseDataFromJSON, GetAnalyticInventoryResponseDataToJSON } from './GetAnalyticInventoryResponseData.ts';
export interface GetAnalyticInventoryResponse {
	data: GetAnalyticInventoryResponseData;
}
export function GetAnalyticInventoryResponseFromJSON(json: any): GetAnalyticInventoryResponse {
	return GetAnalyticInventoryResponseFromJSONTyped(json, false);
}
export function GetAnalyticInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticInventoryResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticInventoryResponseToJSON(value?: GetAnalyticInventoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticInventoryResponseDataToJSON(value.data),
	};
}
