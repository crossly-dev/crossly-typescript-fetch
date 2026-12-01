import { CreateAiExtractReceiptResponseError, CreateAiExtractReceiptResponseErrorFromJSON, CreateAiExtractReceiptResponseErrorToJSON } from './CreateAiExtractReceiptResponseError.ts';
export interface CreateAiExtractReceiptResponse {
	error: CreateAiExtractReceiptResponseError;
}
export function CreateAiExtractReceiptResponseFromJSON(json: any): CreateAiExtractReceiptResponse {
	return CreateAiExtractReceiptResponseFromJSONTyped(json, false);
}
export function CreateAiExtractReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiExtractReceiptResponse {
	if (json == null) return json;
	return {
		'error': CreateAiExtractReceiptResponseErrorFromJSON(json['error']),
	};
}
export function CreateAiExtractReceiptResponseToJSON(value?: CreateAiExtractReceiptResponse | null): any {
	if (value == null) return value;
	return {
		'error': CreateAiExtractReceiptResponseErrorToJSON(value.error),
	};
}
