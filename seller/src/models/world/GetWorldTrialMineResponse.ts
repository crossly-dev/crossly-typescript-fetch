import { GetWorldTrialMineResponseData, GetWorldTrialMineResponseDataFromJSON, GetWorldTrialMineResponseDataToJSON } from './GetWorldTrialMineResponseData.ts';
export interface GetWorldTrialMineResponse {
	data: GetWorldTrialMineResponseData;
}
export function GetWorldTrialMineResponseFromJSON(json: any): GetWorldTrialMineResponse {
	return GetWorldTrialMineResponseFromJSONTyped(json, false);
}
export function GetWorldTrialMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTrialMineResponse {
	if (json == null) return json;
	return {
		'data': GetWorldTrialMineResponseDataFromJSON(json['data']),
	};
}
export function GetWorldTrialMineResponseToJSON(value?: GetWorldTrialMineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldTrialMineResponseDataToJSON(value.data),
	};
}
