export interface CreateEmailProviderWebhookUrlResponseData {
	webhookUrl: string;
}
export function CreateEmailProviderWebhookUrlResponseDataFromJSON(json: any): CreateEmailProviderWebhookUrlResponseData {
	return CreateEmailProviderWebhookUrlResponseDataFromJSONTyped(json, false);
}
export function CreateEmailProviderWebhookUrlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderWebhookUrlResponseData {
	if (json == null) return json;
	return {
		'webhookUrl': json['webhookUrl'],
	};
}
export function CreateEmailProviderWebhookUrlResponseDataToJSON(value?: CreateEmailProviderWebhookUrlResponseData | null): any {
	if (value == null) return value;
	return {
		'webhookUrl': value.webhookUrl,
	};
}
