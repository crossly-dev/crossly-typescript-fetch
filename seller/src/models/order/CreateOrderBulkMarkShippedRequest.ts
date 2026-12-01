export interface CreateOrderBulkMarkShippedRequest {
	orderIds: Array<string>;
	trackingNumber?: string;
	carrier?: string;
}
export function CreateOrderBulkMarkShippedRequestFromJSON(json: any): CreateOrderBulkMarkShippedRequest {
	return CreateOrderBulkMarkShippedRequestFromJSONTyped(json, false);
}
export function CreateOrderBulkMarkShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMarkShippedRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
	};
}
export function CreateOrderBulkMarkShippedRequestToJSON(value?: CreateOrderBulkMarkShippedRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
	};
}
