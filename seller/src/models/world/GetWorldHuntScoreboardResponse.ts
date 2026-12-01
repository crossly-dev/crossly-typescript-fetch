import { GetWorldHuntScoreboardResponseData, GetWorldHuntScoreboardResponseDataFromJSON, GetWorldHuntScoreboardResponseDataToJSON } from './GetWorldHuntScoreboardResponseData.ts';
export interface GetWorldHuntScoreboardResponse {
	data: GetWorldHuntScoreboardResponseData;
}
export function GetWorldHuntScoreboardResponseFromJSON(json: any): GetWorldHuntScoreboardResponse {
	return GetWorldHuntScoreboardResponseFromJSONTyped(json, false);
}
export function GetWorldHuntScoreboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntScoreboardResponse {
	if (json == null) return json;
	return {
		'data': GetWorldHuntScoreboardResponseDataFromJSON(json['data']),
	};
}
export function GetWorldHuntScoreboardResponseToJSON(value?: GetWorldHuntScoreboardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldHuntScoreboardResponseDataToJSON(value.data),
	};
}
