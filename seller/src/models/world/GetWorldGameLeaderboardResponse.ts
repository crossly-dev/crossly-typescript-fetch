import { GetWorldGameLeaderboardResponseData, GetWorldGameLeaderboardResponseDataFromJSON, GetWorldGameLeaderboardResponseDataToJSON } from './GetWorldGameLeaderboardResponseData.ts';
export interface GetWorldGameLeaderboardResponse {
	data: GetWorldGameLeaderboardResponseData;
}
export function GetWorldGameLeaderboardResponseFromJSON(json: any): GetWorldGameLeaderboardResponse {
	return GetWorldGameLeaderboardResponseFromJSONTyped(json, false);
}
export function GetWorldGameLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameLeaderboardResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameLeaderboardResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameLeaderboardResponseToJSON(value?: GetWorldGameLeaderboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameLeaderboardResponseDataToJSON(value.data),
	};
}
