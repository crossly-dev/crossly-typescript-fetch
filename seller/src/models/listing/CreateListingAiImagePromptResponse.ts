export interface CreateListingAiImagePromptResponse {
	prompt: string;
}
export function CreateListingAiImagePromptResponseFromJSON(json: any): CreateListingAiImagePromptResponse {
	return CreateListingAiImagePromptResponseFromJSONTyped(json, false);
}
export function CreateListingAiImagePromptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAiImagePromptResponse {
	if (json == null) return json;
	return {
		'prompt': json['prompt'],
	};
}
export function CreateListingAiImagePromptResponseToJSON(value?: CreateListingAiImagePromptResponse | null): any {
	if (value == null) return value;
	return {
		'prompt': value.prompt,
	};
}
