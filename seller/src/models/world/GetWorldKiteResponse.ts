import { GetWorldKiteResponseData, GetWorldKiteResponseDataFromJSON, GetWorldKiteResponseDataToJSON } from './GetWorldKiteResponseData.ts';
export interface GetWorldKiteResponse {
	data: GetWorldKiteResponseData;
}
export function GetWorldKiteResponseFromJSON(json: any): GetWorldKiteResponse {
	return GetWorldKiteResponseFromJSONTyped(json, false);
}
export function GetWorldKiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldKiteResponse {
	if (json == null) return json;
	return {
		'data': GetWorldKiteResponseDataFromJSON(json['data']),
	};
}
export function GetWorldKiteResponseToJSON(value?: GetWorldKiteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldKiteResponseDataToJSON(value.data),
	};
}
