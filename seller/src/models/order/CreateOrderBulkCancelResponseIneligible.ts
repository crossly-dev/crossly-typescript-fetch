export interface CreateOrderBulkCancelResponseIneligible {
	orderId: string;
	orderNumber?: string | null;
	platform?: string | null;
	reason: string;
}
export function CreateOrderBulkCancelResponseIneligibleFromJSON(json: any): CreateOrderBulkCancelResponseIneligible {
	return CreateOrderBulkCancelResponseIneligibleFromJSONTyped(json, false);
}
export function CreateOrderBulkCancelResponseIneligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkCancelResponseIneligible {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'orderNumber': json['orderNumber'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'reason': json['reason'],
	};
}
export function CreateOrderBulkCancelResponseIneligibleToJSON(value?: CreateOrderBulkCancelResponseIneligible | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'orderNumber': value.orderNumber,
		'platform': value.platform,
		'reason': value.reason,
	};
}
