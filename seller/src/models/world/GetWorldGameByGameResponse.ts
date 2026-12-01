import { GetWorldGameByGameResponseData, GetWorldGameByGameResponseDataFromJSON, GetWorldGameByGameResponseDataToJSON } from './GetWorldGameByGameResponseData.ts';
export interface GetWorldGameByGameResponse {
	data: GetWorldGameByGameResponseData;
}
export function GetWorldGameByGameResponseFromJSON(json: any): GetWorldGameByGameResponse {
	return GetWorldGameByGameResponseFromJSONTyped(json, false);
}
export function GetWorldGameByGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameByGameResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameByGameResponseToJSON(value?: GetWorldGameByGameResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameByGameResponseDataToJSON(value.data),
	};
}
