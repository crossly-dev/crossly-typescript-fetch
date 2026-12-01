import { GetCreatorRewardMeResponseData, GetCreatorRewardMeResponseDataFromJSON, GetCreatorRewardMeResponseDataToJSON } from './GetCreatorRewardMeResponseData.ts';
export interface GetCreatorRewardMeResponse {
	data: GetCreatorRewardMeResponseData;
}
export function GetCreatorRewardMeResponseFromJSON(json: any): GetCreatorRewardMeResponse {
	return GetCreatorRewardMeResponseFromJSONTyped(json, false);
}
export function GetCreatorRewardMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardMeResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorRewardMeResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorRewardMeResponseToJSON(value?: GetCreatorRewardMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorRewardMeResponseDataToJSON(value.data),
	};
}
