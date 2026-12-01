import { GetWorldGameResponseData, GetWorldGameResponseDataFromJSON, GetWorldGameResponseDataToJSON } from './GetWorldGameResponseData.ts';
export interface GetWorldGameResponse {
	data: GetWorldGameResponseData;
}
export function GetWorldGameResponseFromJSON(json: any): GetWorldGameResponse {
	return GetWorldGameResponseFromJSONTyped(json, false);
}
export function GetWorldGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameResponseToJSON(value?: GetWorldGameResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameResponseDataToJSON(value.data),
	};
}
