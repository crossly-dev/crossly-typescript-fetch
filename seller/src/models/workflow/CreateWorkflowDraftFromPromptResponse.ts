import { CreateWorkflowDraftFromPromptResponseData, CreateWorkflowDraftFromPromptResponseDataFromJSON, CreateWorkflowDraftFromPromptResponseDataToJSON } from './CreateWorkflowDraftFromPromptResponseData.ts';
export interface CreateWorkflowDraftFromPromptResponse {
	data: CreateWorkflowDraftFromPromptResponseData;
}
export function CreateWorkflowDraftFromPromptResponseFromJSON(json: any): CreateWorkflowDraftFromPromptResponse {
	return CreateWorkflowDraftFromPromptResponseFromJSONTyped(json, false);
}
export function CreateWorkflowDraftFromPromptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowDraftFromPromptResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowDraftFromPromptResponseToJSON(value?: CreateWorkflowDraftFromPromptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowDraftFromPromptResponseDataToJSON(value.data),
	};
}
