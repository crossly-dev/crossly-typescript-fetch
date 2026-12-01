import { GetWorldExperienceRewardResponseData, GetWorldExperienceRewardResponseDataFromJSON, GetWorldExperienceRewardResponseDataToJSON } from './GetWorldExperienceRewardResponseData.ts';
export interface GetWorldExperienceRewardResponse {
	data: GetWorldExperienceRewardResponseData;
}
export function GetWorldExperienceRewardResponseFromJSON(json: any): GetWorldExperienceRewardResponse {
	return GetWorldExperienceRewardResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceRewardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceRewardResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceRewardResponseToJSON(value?: GetWorldExperienceRewardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceRewardResponseDataToJSON(value.data),
	};
}
