import { UpdateWorldExperienceHttpSecretResponseData, UpdateWorldExperienceHttpSecretResponseDataFromJSON, UpdateWorldExperienceHttpSecretResponseDataToJSON } from './UpdateWorldExperienceHttpSecretResponseData.ts';
export interface UpdateWorldExperienceHttpSecretResponse {
	data: UpdateWorldExperienceHttpSecretResponseData;
}
export function UpdateWorldExperienceHttpSecretResponseFromJSON(json: any): UpdateWorldExperienceHttpSecretResponse {
	return UpdateWorldExperienceHttpSecretResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperienceHttpSecretResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceHttpSecretResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperienceHttpSecretResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperienceHttpSecretResponseToJSON(value?: UpdateWorldExperienceHttpSecretResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperienceHttpSecretResponseDataToJSON(value.data),
	};
}
