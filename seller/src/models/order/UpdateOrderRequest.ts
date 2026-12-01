export interface UpdateOrderRequest {
	notes?: string;
	trackingNumber?: string;
	carrier?: string;
	status?: UpdateOrderRequestStatusEnum;
	/**
	 * What the seller paid for postage they bought themselves (dollars), with
	 * the tracking number it belongs to — or alone, to correct the cost on the
	 * order's tracking. Recorded on the parcel and counted as cost of sale
	 * (services/orders/shipments.ts recordManualShipment).
	 */
	labelCost?: number;
}
export enum UpdateOrderRequestStatusEnum {
	NeedsFulfillment = 'needs_fulfillment',
	Completed = 'completed',
	Refunded = 'refunded',
	Shipped = 'shipped',
	Delivered = 'delivered',
	Disputed = 'disputed',
	LabelPurchased = 'label_purchased',
	InTransit = 'in_transit'
}
export function UpdateOrderRequestFromJSON(json: any): UpdateOrderRequest {
	return UpdateOrderRequestFromJSONTyped(json, false);
}
export function UpdateOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderRequest {
	if (json == null) return json;
	return {
		'notes': json['notes'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'status': json['status'] ?? undefined,
		'labelCost': json['labelCost'] ?? undefined,
	};
}
export function UpdateOrderRequestToJSON(value?: UpdateOrderRequest | null): any {
	if (value == null) return value;
	return {
		'notes': value.notes,
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
		'status': value.status,
		'labelCost': value.labelCost,
	};
}
