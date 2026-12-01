export interface CreateAiEnhanceTitleResponse {
	enhancedTitle: string;
}
export function CreateAiEnhanceTitleResponseFromJSON(json: any): CreateAiEnhanceTitleResponse {
	return CreateAiEnhanceTitleResponseFromJSONTyped(json, false);
}
export function CreateAiEnhanceTitleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceTitleResponse {
	if (json == null) return json;
	return {
		'enhancedTitle': json['enhancedTitle'],
	};
}
export function CreateAiEnhanceTitleResponseToJSON(value?: CreateAiEnhanceTitleResponse | null): any {
	if (value == null) return value;
	return {
		'enhancedTitle': value.enhancedTitle,
	};
}
