export interface CreateWebhookTestResponse {
	ok: boolean;
	deliveryId?: string | null;
	message?: string | null;
}
export function CreateWebhookTestResponseFromJSON(json: any): CreateWebhookTestResponse {
	return CreateWebhookTestResponseFromJSONTyped(json, false);
}
export function CreateWebhookTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookTestResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'deliveryId': json['deliveryId'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function CreateWebhookTestResponseToJSON(value?: CreateWebhookTestResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'deliveryId': value.deliveryId,
		'message': value.message,
	};
}
