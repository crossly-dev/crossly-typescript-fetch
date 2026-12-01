import { CreateWorldExperienceCollaboratorResponseData, CreateWorldExperienceCollaboratorResponseDataFromJSON, CreateWorldExperienceCollaboratorResponseDataToJSON } from './CreateWorldExperienceCollaboratorResponseData.ts';
export interface CreateWorldExperienceCollaboratorResponse {
	data: CreateWorldExperienceCollaboratorResponseData;
}
export function CreateWorldExperienceCollaboratorResponseFromJSON(json: any): CreateWorldExperienceCollaboratorResponse {
	return CreateWorldExperienceCollaboratorResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceCollaboratorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceCollaboratorResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceCollaboratorResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceCollaboratorResponseToJSON(value?: CreateWorldExperienceCollaboratorResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceCollaboratorResponseDataToJSON(value.data),
	};
}
