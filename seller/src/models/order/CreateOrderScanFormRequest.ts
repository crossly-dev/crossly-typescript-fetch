export interface CreateOrderScanFormRequest {
	/** Omit for every label not yet on a form. */
	orderIds?: Array<string>;
	shipDate?: string;
}
export function CreateOrderScanFormRequestFromJSON(json: any): CreateOrderScanFormRequest {
	return CreateOrderScanFormRequestFromJSONTyped(json, false);
}
export function CreateOrderScanFormRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderScanFormRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'] ?? undefined,
		'shipDate': json['shipDate'] ?? undefined,
	};
}
export function CreateOrderScanFormRequestToJSON(value?: CreateOrderScanFormRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'shipDate': value.shipDate,
	};
}
