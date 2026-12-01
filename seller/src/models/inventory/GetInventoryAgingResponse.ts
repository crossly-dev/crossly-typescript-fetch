import { GetInventoryAgingResponseData, GetInventoryAgingResponseDataFromJSON, GetInventoryAgingResponseDataToJSON } from './GetInventoryAgingResponseData.ts';
export interface GetInventoryAgingResponse {
	data: GetInventoryAgingResponseData;
}
export function GetInventoryAgingResponseFromJSON(json: any): GetInventoryAgingResponse {
	return GetInventoryAgingResponseFromJSONTyped(json, false);
}
export function GetInventoryAgingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryAgingResponse {
	if (json == null) return json;
	return {
		'data': GetInventoryAgingResponseDataFromJSON(json['data']),
	};
}
export function GetInventoryAgingResponseToJSON(value?: GetInventoryAgingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventoryAgingResponseDataToJSON(value.data),
	};
}
