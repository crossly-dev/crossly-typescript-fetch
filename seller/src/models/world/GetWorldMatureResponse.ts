import { GetWorldMatureResponseData, GetWorldMatureResponseDataFromJSON, GetWorldMatureResponseDataToJSON } from './GetWorldMatureResponseData.ts';
export interface GetWorldMatureResponse {
	data: GetWorldMatureResponseData;
}
export function GetWorldMatureResponseFromJSON(json: any): GetWorldMatureResponse {
	return GetWorldMatureResponseFromJSONTyped(json, false);
}
export function GetWorldMatureResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMatureResponse {
	if (json == null) return json;
	return {
		'data': GetWorldMatureResponseDataFromJSON(json['data']),
	};
}
export function GetWorldMatureResponseToJSON(value?: GetWorldMatureResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldMatureResponseDataToJSON(value.data),
	};
}
