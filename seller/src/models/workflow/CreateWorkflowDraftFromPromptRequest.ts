export interface CreateWorkflowDraftFromPromptRequest {
	/** What the automation should do, in plain words. */
	prompt: string;
	/** IANA zone (America/New_York) the drafted schedules run in, unless the draft names one. Default UTC. */
	timezone?: string;
}
export function CreateWorkflowDraftFromPromptRequestFromJSON(json: any): CreateWorkflowDraftFromPromptRequest {
	return CreateWorkflowDraftFromPromptRequestFromJSONTyped(json, false);
}
export function CreateWorkflowDraftFromPromptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDraftFromPromptRequest {
	if (json == null) return json;
	return {
		'prompt': json['prompt'],
		'timezone': json['timezone'] ?? undefined,
	};
}
export function CreateWorkflowDraftFromPromptRequestToJSON(value?: CreateWorkflowDraftFromPromptRequest | null): any {
	if (value == null) return value;
	return {
		'prompt': value.prompt,
		'timezone': value.timezone,
	};
}
