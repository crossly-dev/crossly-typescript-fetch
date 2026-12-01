export interface CreateWebhookTestRequest {
	event?: string;
}
export function CreateWebhookTestRequestFromJSON(json: any): CreateWebhookTestRequest {
	return CreateWebhookTestRequestFromJSONTyped(json, false);
}
export function CreateWebhookTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookTestRequest {
	if (json == null) return json;
	return {
		'event': json['event'] ?? undefined,
	};
}
export function CreateWebhookTestRequestToJSON(value?: CreateWebhookTestRequest | null): any {
	if (value == null) return value;
	return {
		'event': value.event,
	};
}
