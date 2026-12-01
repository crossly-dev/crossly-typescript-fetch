export interface CreateOrderLabelResponse {
	trackingNumber?: string | null;
	labelUrl?: string | null;
	carrier?: string | null;
	service?: string | null;
}
export function CreateOrderLabelResponseFromJSON(json: any): CreateOrderLabelResponse {
	return CreateOrderLabelResponseFromJSONTyped(json, false);
}
export function CreateOrderLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelResponse {
	if (json == null) return json;
	return {
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'service': json['service'] ?? undefined,
	};
}
export function CreateOrderLabelResponseToJSON(value?: CreateOrderLabelResponse | null): any {
	if (value == null) return value;
	return {
		'trackingNumber': value.trackingNumber,
		'labelUrl': value.labelUrl,
		'carrier': value.carrier,
		'service': value.service,
	};
}
