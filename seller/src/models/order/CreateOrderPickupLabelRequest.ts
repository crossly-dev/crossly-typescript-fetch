export interface CreateOrderPickupLabelRequest {
	allowSecondLabel?: boolean;
}
export function CreateOrderPickupLabelRequestFromJSON(json: any): CreateOrderPickupLabelRequest {
	return CreateOrderPickupLabelRequestFromJSONTyped(json, false);
}
export function CreateOrderPickupLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupLabelRequest {
	if (json == null) return json;
	return {
		'allowSecondLabel': json['allowSecondLabel'] ?? undefined,
	};
}
export function CreateOrderPickupLabelRequestToJSON(value?: CreateOrderPickupLabelRequest | null): any {
	if (value == null) return value;
	return {
		'allowSecondLabel': value.allowSecondLabel,
	};
}
