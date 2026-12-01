import { GetWorldWorkMineResponseData, GetWorldWorkMineResponseDataFromJSON, GetWorldWorkMineResponseDataToJSON } from './GetWorldWorkMineResponseData.ts';
export interface GetWorldWorkMineResponse {
	data: GetWorldWorkMineResponseData;
}
export function GetWorldWorkMineResponseFromJSON(json: any): GetWorldWorkMineResponse {
	return GetWorldWorkMineResponseFromJSONTyped(json, false);
}
export function GetWorldWorkMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponse {
	if (json == null) return json;
	return {
		'data': GetWorldWorkMineResponseDataFromJSON(json['data']),
	};
}
export function GetWorldWorkMineResponseToJSON(value?: GetWorldWorkMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldWorkMineResponseDataToJSON(value.data),
	};
}
