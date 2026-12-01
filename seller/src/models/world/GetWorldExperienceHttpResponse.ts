import { GetWorldExperienceHttpResponseData, GetWorldExperienceHttpResponseDataFromJSON, GetWorldExperienceHttpResponseDataToJSON } from './GetWorldExperienceHttpResponseData.ts';
export interface GetWorldExperienceHttpResponse {
	data: GetWorldExperienceHttpResponseData;
}
export function GetWorldExperienceHttpResponseFromJSON(json: any): GetWorldExperienceHttpResponse {
	return GetWorldExperienceHttpResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceHttpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceHttpResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceHttpResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceHttpResponseToJSON(value?: GetWorldExperienceHttpResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceHttpResponseDataToJSON(value.data),
	};
}
