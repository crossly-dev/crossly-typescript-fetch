import { GetWorldExperienceDataUsageResponseData, GetWorldExperienceDataUsageResponseDataFromJSON, GetWorldExperienceDataUsageResponseDataToJSON } from './GetWorldExperienceDataUsageResponseData.ts';
export interface GetWorldExperienceDataUsageResponse {
	data: GetWorldExperienceDataUsageResponseData;
}
export function GetWorldExperienceDataUsageResponseFromJSON(json: any): GetWorldExperienceDataUsageResponse {
	return GetWorldExperienceDataUsageResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceDataUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceDataUsageResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceDataUsageResponseToJSON(value?: GetWorldExperienceDataUsageResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceDataUsageResponseDataToJSON(value.data),
	};
}
