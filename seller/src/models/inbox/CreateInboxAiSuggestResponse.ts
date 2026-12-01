export interface CreateInboxAiSuggestResponse {
	suggestion: string;
}
export function CreateInboxAiSuggestResponseFromJSON(json: any): CreateInboxAiSuggestResponse {
	return CreateInboxAiSuggestResponseFromJSONTyped(json, false);
}
export function CreateInboxAiSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxAiSuggestResponse {
	if (json == null) return json;
	return {
		'suggestion': json['suggestion'],
	};
}
export function CreateInboxAiSuggestResponseToJSON(value?: CreateInboxAiSuggestResponse | null): any {
	if (value == null) return value;
	return {
		'suggestion': value.suggestion,
	};
}
