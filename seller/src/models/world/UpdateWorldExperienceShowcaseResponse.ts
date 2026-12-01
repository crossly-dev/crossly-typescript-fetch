import { UpdateWorldExperienceShowcaseResponseData, UpdateWorldExperienceShowcaseResponseDataFromJSON, UpdateWorldExperienceShowcaseResponseDataToJSON } from './UpdateWorldExperienceShowcaseResponseData.ts';
export interface UpdateWorldExperienceShowcaseResponse {
	data: UpdateWorldExperienceShowcaseResponseData;
}
export function UpdateWorldExperienceShowcaseResponseFromJSON(json: any): UpdateWorldExperienceShowcaseResponse {
	return UpdateWorldExperienceShowcaseResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperienceShowcaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceShowcaseResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperienceShowcaseResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperienceShowcaseResponseToJSON(value?: UpdateWorldExperienceShowcaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperienceShowcaseResponseDataToJSON(value.data),
	};
}
