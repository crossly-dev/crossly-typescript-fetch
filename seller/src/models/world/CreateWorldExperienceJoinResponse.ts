import { CreateWorldExperienceJoinResponseData, CreateWorldExperienceJoinResponseDataFromJSON, CreateWorldExperienceJoinResponseDataToJSON } from './CreateWorldExperienceJoinResponseData.ts';
export interface CreateWorldExperienceJoinResponse {
	data: CreateWorldExperienceJoinResponseData;
}
export function CreateWorldExperienceJoinResponseFromJSON(json: any): CreateWorldExperienceJoinResponse {
	return CreateWorldExperienceJoinResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceJoinResponseToJSON(value?: CreateWorldExperienceJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceJoinResponseDataToJSON(value.data),
	};
}
