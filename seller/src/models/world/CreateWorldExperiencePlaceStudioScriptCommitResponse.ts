import { CreateWorldExperiencePlaceStudioScriptCommitResponseData, CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSON, CreateWorldExperiencePlaceStudioScriptCommitResponseDataToJSON } from './CreateWorldExperiencePlaceStudioScriptCommitResponseData.ts';
export interface CreateWorldExperiencePlaceStudioScriptCommitResponse {
	data: CreateWorldExperiencePlaceStudioScriptCommitResponseData;
}
export function CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioScriptCommitResponse {
	return CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioScriptCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioScriptCommitResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceStudioScriptCommitResponseToJSON(value?: CreateWorldExperiencePlaceStudioScriptCommitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceStudioScriptCommitResponseDataToJSON(value.data),
	};
}
