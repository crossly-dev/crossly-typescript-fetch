import { GetWorldBadgeMineResponseData, GetWorldBadgeMineResponseDataFromJSON, GetWorldBadgeMineResponseDataToJSON } from './GetWorldBadgeMineResponseData.ts';
export interface GetWorldBadgeMineResponse {
	data: GetWorldBadgeMineResponseData;
}
export function GetWorldBadgeMineResponseFromJSON(json: any): GetWorldBadgeMineResponse {
	return GetWorldBadgeMineResponseFromJSONTyped(json, false);
}
export function GetWorldBadgeMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBadgeMineResponse {
	if (json == null) return json;
	return {
		'data': GetWorldBadgeMineResponseDataFromJSON(json['data']),
	};
}
export function GetWorldBadgeMineResponseToJSON(value?: GetWorldBadgeMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldBadgeMineResponseDataToJSON(value.data),
	};
}
