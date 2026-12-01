import { GetWorldGameMineResponseData, GetWorldGameMineResponseDataFromJSON, GetWorldGameMineResponseDataToJSON } from './GetWorldGameMineResponseData.ts';
export interface GetWorldGameMineResponse {
	data: GetWorldGameMineResponseData;
}
export function GetWorldGameMineResponseFromJSON(json: any): GetWorldGameMineResponse {
	return GetWorldGameMineResponseFromJSONTyped(json, false);
}
export function GetWorldGameMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameMineResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameMineResponseToJSON(value?: GetWorldGameMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameMineResponseDataToJSON(value.data),
	};
}
