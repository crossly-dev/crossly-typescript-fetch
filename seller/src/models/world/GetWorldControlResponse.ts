import { GetWorldControlResponseData, GetWorldControlResponseDataFromJSON, GetWorldControlResponseDataToJSON } from './GetWorldControlResponseData.ts';
export interface GetWorldControlResponse {
	data: GetWorldControlResponseData;
}
export function GetWorldControlResponseFromJSON(json: any): GetWorldControlResponse {
	return GetWorldControlResponseFromJSONTyped(json, false);
}
export function GetWorldControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldControlResponse {
	if (json == null) return json;
	return {
		'data': GetWorldControlResponseDataFromJSON(json['data']),
	};
}
export function GetWorldControlResponseToJSON(value?: GetWorldControlResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldControlResponseDataToJSON(value.data),
	};
}
