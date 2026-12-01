import { GetGameLeaderboardResponseData, GetGameLeaderboardResponseDataFromJSON, GetGameLeaderboardResponseDataToJSON } from './GetGameLeaderboardResponseData.ts';
export interface GetGameLeaderboardResponse {
	data: GetGameLeaderboardResponseData;
}
export function GetGameLeaderboardResponseFromJSON(json: any): GetGameLeaderboardResponse {
	return GetGameLeaderboardResponseFromJSONTyped(json, false);
}
export function GetGameLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameLeaderboardResponse {
	if (json == null) return json;
	return {
		'data': GetGameLeaderboardResponseDataFromJSON(json['data']),
	};
}
export function GetGameLeaderboardResponseToJSON(value?: GetGameLeaderboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetGameLeaderboardResponseDataToJSON(value.data),
	};
}
