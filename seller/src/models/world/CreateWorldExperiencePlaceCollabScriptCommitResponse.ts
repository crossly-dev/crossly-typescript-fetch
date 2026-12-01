import { CreateWorldExperiencePlaceCollabScriptCommitResponseData, CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSON, CreateWorldExperiencePlaceCollabScriptCommitResponseDataToJSON } from './CreateWorldExperiencePlaceCollabScriptCommitResponseData.ts';
export interface CreateWorldExperiencePlaceCollabScriptCommitResponse {
	data: CreateWorldExperiencePlaceCollabScriptCommitResponseData;
}
export function CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSON(json: any): CreateWorldExperiencePlaceCollabScriptCommitResponse {
	return CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCollabScriptCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabScriptCommitResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceCollabScriptCommitResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceCollabScriptCommitResponseToJSON(value?: CreateWorldExperiencePlaceCollabScriptCommitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceCollabScriptCommitResponseDataToJSON(value.data),
	};
}
