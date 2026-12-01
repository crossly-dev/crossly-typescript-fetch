export interface GetWebhookDeliveryResponseResponse {
	statusCode?: number | null;
	body?: string | null;
	durationMs?: number | null;
}
export function GetWebhookDeliveryResponseResponseFromJSON(json: any): GetWebhookDeliveryResponseResponse {
	return GetWebhookDeliveryResponseResponseFromJSONTyped(json, false);
}
export function GetWebhookDeliveryResponseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWebhookDeliveryResponseResponse {
	if (json == null) return json;
	return {
		'statusCode': json['statusCode'] ?? undefined,
		'body': json['body'] ?? undefined,
		'durationMs': json['durationMs'] ?? undefined,
	};
}
export function GetWebhookDeliveryResponseResponseToJSON(value?: GetWebhookDeliveryResponseResponse | null): any {
	if (value == null) return value;
	return {
		'statusCode': value.statusCode,
		'body': value.body,
		'durationMs': value.durationMs,
	};
}
