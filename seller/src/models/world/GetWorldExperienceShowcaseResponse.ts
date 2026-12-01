import { GetWorldExperienceShowcaseResponseData, GetWorldExperienceShowcaseResponseDataFromJSON, GetWorldExperienceShowcaseResponseDataToJSON } from './GetWorldExperienceShowcaseResponseData.ts';
export interface GetWorldExperienceShowcaseResponse {
	data: GetWorldExperienceShowcaseResponseData;
}
export function GetWorldExperienceShowcaseResponseFromJSON(json: any): GetWorldExperienceShowcaseResponse {
	return GetWorldExperienceShowcaseResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceShowcaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShowcaseResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceShowcaseResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceShowcaseResponseToJSON(value?: GetWorldExperienceShowcaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceShowcaseResponseDataToJSON(value.data),
	};
}
