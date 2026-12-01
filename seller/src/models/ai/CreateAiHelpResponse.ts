export interface CreateAiHelpResponse {
	answer: string;
	sourceSlugs: Array<string>;
}
export function CreateAiHelpResponseFromJSON(json: any): CreateAiHelpResponse {
	return CreateAiHelpResponseFromJSONTyped(json, false);
}
export function CreateAiHelpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiHelpResponse {
	if (json == null) return json;
	return {
		'answer': json['answer'],
		'sourceSlugs': json['sourceSlugs'],
	};
}
export function CreateAiHelpResponseToJSON(value?: CreateAiHelpResponse | null): any {
	if (value == null) return value;
	return {
		'answer': value.answer,
		'sourceSlugs': value.sourceSlugs,
	};
}
