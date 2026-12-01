import { CreateWorldExperienceServerShutdownResponseData, CreateWorldExperienceServerShutdownResponseDataFromJSON, CreateWorldExperienceServerShutdownResponseDataToJSON } from './CreateWorldExperienceServerShutdownResponseData.ts';
export interface CreateWorldExperienceServerShutdownResponse {
	data: CreateWorldExperienceServerShutdownResponseData;
}
export function CreateWorldExperienceServerShutdownResponseFromJSON(json: any): CreateWorldExperienceServerShutdownResponse {
	return CreateWorldExperienceServerShutdownResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceServerShutdownResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceServerShutdownResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceServerShutdownResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceServerShutdownResponseToJSON(value?: CreateWorldExperienceServerShutdownResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceServerShutdownResponseDataToJSON(value.data),
	};
}
