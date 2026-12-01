import { CreateAiHelpRequestContext, CreateAiHelpRequestContextFromJSON, CreateAiHelpRequestContextToJSON } from './CreateAiHelpRequestContext.ts';
export interface CreateAiHelpRequest {
	question: string;
	context: Array<CreateAiHelpRequestContext>;
	model?: string;
}
export function CreateAiHelpRequestFromJSON(json: any): CreateAiHelpRequest {
	return CreateAiHelpRequestFromJSONTyped(json, false);
}
export function CreateAiHelpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiHelpRequest {
	if (json == null) return json;
	return {
		'question': json['question'],
		'context': ((json['context'] as Array<any>).map(CreateAiHelpRequestContextFromJSON)),
		'model': json['model'] ?? undefined,
	};
}
export function CreateAiHelpRequestToJSON(value?: CreateAiHelpRequest | null): any {
	if (value == null) return value;
	return {
		'question': value.question,
		'context': ((value.context as Array<any>).map(CreateAiHelpRequestContextToJSON)),
		'model': value.model,
	};
}
