import { CreateEmailProviderWebhookUrlResponseData, CreateEmailProviderWebhookUrlResponseDataFromJSON, CreateEmailProviderWebhookUrlResponseDataToJSON } from './CreateEmailProviderWebhookUrlResponseData.ts';
export interface CreateEmailProviderWebhookUrlResponse {
	data: CreateEmailProviderWebhookUrlResponseData;
}
export function CreateEmailProviderWebhookUrlResponseFromJSON(json: any): CreateEmailProviderWebhookUrlResponse {
	return CreateEmailProviderWebhookUrlResponseFromJSONTyped(json, false);
}
export function CreateEmailProviderWebhookUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderWebhookUrlResponse {
	if (json == null) return json;
	return {
		'data': CreateEmailProviderWebhookUrlResponseDataFromJSON(json['data']),
	};
}
export function CreateEmailProviderWebhookUrlResponseToJSON(value?: CreateEmailProviderWebhookUrlResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateEmailProviderWebhookUrlResponseDataToJSON(value.data),
	};
}
