export interface CreateWebhookDeliveryRedeliverResponse {
	ok: boolean;
	deliveryId: string;
	eventId: string;
}
export function CreateWebhookDeliveryRedeliverResponseFromJSON(json: any): CreateWebhookDeliveryRedeliverResponse {
	return CreateWebhookDeliveryRedeliverResponseFromJSONTyped(json, false);
}
export function CreateWebhookDeliveryRedeliverResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookDeliveryRedeliverResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'deliveryId': json['deliveryId'],
		'eventId': json['eventId'],
	};
}
export function CreateWebhookDeliveryRedeliverResponseToJSON(value?: CreateWebhookDeliveryRedeliverResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'deliveryId': value.deliveryId,
		'eventId': value.eventId,
	};
}
