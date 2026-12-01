export interface CreateActionLogSearchTranslateRequest {
	/** The question. */
	text: string;
}
export function CreateActionLogSearchTranslateRequestFromJSON(json: any): CreateActionLogSearchTranslateRequest {
	return CreateActionLogSearchTranslateRequestFromJSONTyped(json, false);
}
export function CreateActionLogSearchTranslateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateActionLogSearchTranslateRequest {
	if (json == null) return json;
	return {
		'text': json['text'],
	};
}
export function CreateActionLogSearchTranslateRequestToJSON(value?: CreateActionLogSearchTranslateRequest | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
	};
}
