import { WorldExperienceConfigResponseData, WorldExperienceConfigResponseDataFromJSON, WorldExperienceConfigResponseDataToJSON } from './WorldExperienceConfigResponseData.ts';
export interface WorldExperienceConfigResponse {
	data: WorldExperienceConfigResponseData;
}
export function WorldExperienceConfigResponseFromJSON(json: any): WorldExperienceConfigResponse {
	return WorldExperienceConfigResponseFromJSONTyped(json, false);
}
export function WorldExperienceConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceConfigResponse {
	if (json == null) return json;
	return {
		'data': WorldExperienceConfigResponseDataFromJSON(json['data']),
	};
}
export function WorldExperienceConfigResponseToJSON(value?: WorldExperienceConfigResponse | null): any {
	if (value == null) return value;
	return {
		'data': WorldExperienceConfigResponseDataToJSON(value.data),
	};
}
