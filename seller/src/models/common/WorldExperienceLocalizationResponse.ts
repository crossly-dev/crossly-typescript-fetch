import { WorldExperienceLocalizationResponseData, WorldExperienceLocalizationResponseDataFromJSON, WorldExperienceLocalizationResponseDataToJSON } from './WorldExperienceLocalizationResponseData.ts';
export interface WorldExperienceLocalizationResponse {
	data: WorldExperienceLocalizationResponseData;
}
export function WorldExperienceLocalizationResponseFromJSON(json: any): WorldExperienceLocalizationResponse {
	return WorldExperienceLocalizationResponseFromJSONTyped(json, false);
}
export function WorldExperienceLocalizationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceLocalizationResponse {
	if (json == null) return json;
	return {
		'data': WorldExperienceLocalizationResponseDataFromJSON(json['data']),
	};
}
export function WorldExperienceLocalizationResponseToJSON(value?: WorldExperienceLocalizationResponse | null): any {
	if (value == null) return value;
	return {
		'data': WorldExperienceLocalizationResponseDataToJSON(value.data),
	};
}
