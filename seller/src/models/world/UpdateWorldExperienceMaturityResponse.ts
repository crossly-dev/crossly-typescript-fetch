import { UpdateWorldExperienceMaturityResponseData, UpdateWorldExperienceMaturityResponseDataFromJSON, UpdateWorldExperienceMaturityResponseDataToJSON } from './UpdateWorldExperienceMaturityResponseData.ts';
export interface UpdateWorldExperienceMaturityResponse {
	data: UpdateWorldExperienceMaturityResponseData;
}
export function UpdateWorldExperienceMaturityResponseFromJSON(json: any): UpdateWorldExperienceMaturityResponse {
	return UpdateWorldExperienceMaturityResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperienceMaturityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceMaturityResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperienceMaturityResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperienceMaturityResponseToJSON(value?: UpdateWorldExperienceMaturityResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperienceMaturityResponseDataToJSON(value.data),
	};
}
