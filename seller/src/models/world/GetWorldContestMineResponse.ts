import { GetWorldContestMineResponseData, GetWorldContestMineResponseDataFromJSON, GetWorldContestMineResponseDataToJSON } from './GetWorldContestMineResponseData.ts';
export interface GetWorldContestMineResponse {
	data: GetWorldContestMineResponseData;
}
export function GetWorldContestMineResponseFromJSON(json: any): GetWorldContestMineResponse {
	return GetWorldContestMineResponseFromJSONTyped(json, false);
}
export function GetWorldContestMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponse {
	if (json == null) return json;
	return {
		'data': GetWorldContestMineResponseDataFromJSON(json['data']),
	};
}
export function GetWorldContestMineResponseToJSON(value?: GetWorldContestMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldContestMineResponseDataToJSON(value.data),
	};
}
