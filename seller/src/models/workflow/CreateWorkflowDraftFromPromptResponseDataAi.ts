export interface CreateWorkflowDraftFromPromptResponseDataAi {
	provider: string;
	model: string;
}
export function CreateWorkflowDraftFromPromptResponseDataAiFromJSON(json: any): CreateWorkflowDraftFromPromptResponseDataAi {
	return CreateWorkflowDraftFromPromptResponseDataAiFromJSONTyped(json, false);
}
export function CreateWorkflowDraftFromPromptResponseDataAiFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptResponseDataAi {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'model': json['model'],
	};
}
export function CreateWorkflowDraftFromPromptResponseDataAiToJSON(value?: CreateWorkflowDraftFromPromptResponseDataAi | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'model': value.model,
	};
}
