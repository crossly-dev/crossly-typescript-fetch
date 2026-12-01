import { GetWorldAuroraResponseData, GetWorldAuroraResponseDataFromJSON, GetWorldAuroraResponseDataToJSON } from './GetWorldAuroraResponseData.ts';
export interface GetWorldAuroraResponse {
	data: GetWorldAuroraResponseData;
}
export function GetWorldAuroraResponseFromJSON(json: any): GetWorldAuroraResponse {
	return GetWorldAuroraResponseFromJSONTyped(json, false);
}
export function GetWorldAuroraResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAuroraResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAuroraResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAuroraResponseToJSON(value?: GetWorldAuroraResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAuroraResponseDataToJSON(value.data),
	};
}
