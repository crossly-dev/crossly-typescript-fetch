import { GetWorldExperienceExperimentResponseData, GetWorldExperienceExperimentResponseDataFromJSON, GetWorldExperienceExperimentResponseDataToJSON } from './GetWorldExperienceExperimentResponseData.ts';
export interface GetWorldExperienceExperimentResponse {
	data: GetWorldExperienceExperimentResponseData;
}
export function GetWorldExperienceExperimentResponseFromJSON(json: any): GetWorldExperienceExperimentResponse {
	return GetWorldExperienceExperimentResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceExperimentResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceExperimentResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceExperimentResponseToJSON(value?: GetWorldExperienceExperimentResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceExperimentResponseDataToJSON(value.data),
	};
}
