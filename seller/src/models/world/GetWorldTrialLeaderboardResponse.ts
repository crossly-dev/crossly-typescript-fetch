import { GetWorldTrialLeaderboardResponseData, GetWorldTrialLeaderboardResponseDataFromJSON, GetWorldTrialLeaderboardResponseDataToJSON } from './GetWorldTrialLeaderboardResponseData.ts';
export interface GetWorldTrialLeaderboardResponse {
	data: GetWorldTrialLeaderboardResponseData;
}
export function GetWorldTrialLeaderboardResponseFromJSON(json: any): GetWorldTrialLeaderboardResponse {
	return GetWorldTrialLeaderboardResponseFromJSONTyped(json, false);
}
export function GetWorldTrialLeaderboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialLeaderboardResponse {
	if (json == null) return json;
	return {
		'data': GetWorldTrialLeaderboardResponseDataFromJSON(json['data']),
	};
}
export function GetWorldTrialLeaderboardResponseToJSON(value?: GetWorldTrialLeaderboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldTrialLeaderboardResponseDataToJSON(value.data),
	};
}
