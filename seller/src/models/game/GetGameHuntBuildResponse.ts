import { GetGameHuntBuildResponseData, GetGameHuntBuildResponseDataFromJSON, GetGameHuntBuildResponseDataToJSON } from './GetGameHuntBuildResponseData.ts';
export interface GetGameHuntBuildResponse {
	data: GetGameHuntBuildResponseData;
}
export function GetGameHuntBuildResponseFromJSON(json: any): GetGameHuntBuildResponse {
	return GetGameHuntBuildResponseFromJSONTyped(json, false);
}
export function GetGameHuntBuildResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponse {
	if (json == null) return json;
	return {
		'data': GetGameHuntBuildResponseDataFromJSON(json['data']),
	};
}
export function GetGameHuntBuildResponseToJSON(value?: GetGameHuntBuildResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetGameHuntBuildResponseDataToJSON(value.data),
	};
}
