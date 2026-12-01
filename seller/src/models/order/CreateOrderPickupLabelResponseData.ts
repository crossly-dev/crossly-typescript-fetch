export interface CreateOrderPickupLabelResponseData {
	trackingNumber?: string | null;
	labelUrl?: string | null;
}
export function CreateOrderPickupLabelResponseDataFromJSON(json: any): CreateOrderPickupLabelResponseData {
	return CreateOrderPickupLabelResponseDataFromJSONTyped(json, false);
}
export function CreateOrderPickupLabelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupLabelResponseData {
	if (json == null) return json;
	return {
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
	};
}
export function CreateOrderPickupLabelResponseDataToJSON(value?: CreateOrderPickupLabelResponseData | null): any {
	if (value == null) return value;
	return {
		'trackingNumber': value.trackingNumber,
		'labelUrl': value.labelUrl,
	};
}
