export interface CreateAiExtractReceiptResponseError {
	code: string;
	message?: string | null;
}
export function CreateAiExtractReceiptResponseErrorFromJSON(json: any): CreateAiExtractReceiptResponseError {
	return CreateAiExtractReceiptResponseErrorFromJSONTyped(json, false);
}
export function CreateAiExtractReceiptResponseErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiExtractReceiptResponseError {
	if (json == null) return json;
	return {
		'code': json['code'],
		'message': json['message'] ?? undefined,
	};
}
export function CreateAiExtractReceiptResponseErrorToJSON(value?: CreateAiExtractReceiptResponseError | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'message': value.message,
	};
}
