import { GetWorldExperienceAnalyticResponseData, GetWorldExperienceAnalyticResponseDataFromJSON, GetWorldExperienceAnalyticResponseDataToJSON } from './GetWorldExperienceAnalyticResponseData.ts';
export interface GetWorldExperienceAnalyticResponse {
	data: GetWorldExperienceAnalyticResponseData;
}
export function GetWorldExperienceAnalyticResponseFromJSON(json: any): GetWorldExperienceAnalyticResponse {
	return GetWorldExperienceAnalyticResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceAnalyticResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceAnalyticResponseToJSON(value?: GetWorldExperienceAnalyticResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceAnalyticResponseDataToJSON(value.data),
	};
}
