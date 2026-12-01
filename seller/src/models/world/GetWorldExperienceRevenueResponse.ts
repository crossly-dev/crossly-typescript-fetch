import { GetWorldExperienceRevenueResponseData, GetWorldExperienceRevenueResponseDataFromJSON, GetWorldExperienceRevenueResponseDataToJSON } from './GetWorldExperienceRevenueResponseData.ts';
export interface GetWorldExperienceRevenueResponse {
	data: GetWorldExperienceRevenueResponseData;
}
export function GetWorldExperienceRevenueResponseFromJSON(json: any): GetWorldExperienceRevenueResponse {
	return GetWorldExperienceRevenueResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceRevenueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRevenueResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceRevenueResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceRevenueResponseToJSON(value?: GetWorldExperienceRevenueResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceRevenueResponseDataToJSON(value.data),
	};
}
