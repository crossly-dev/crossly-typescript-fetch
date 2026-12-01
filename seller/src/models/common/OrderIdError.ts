export interface OrderIdError {
	orderId?: string | null;
	error?: string | null;
}
export function OrderIdErrorFromJSON(json: any): OrderIdError {
	return OrderIdErrorFromJSONTyped(json, false);
}
export function OrderIdErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrderIdError {
	if (json == null) return json;
	return {
		'orderId': json['orderId'] ?? undefined,
		'error': json['error'] ?? undefined,
	};
}
export function OrderIdErrorToJSON(value?: OrderIdError | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'error': value.error,
	};
}
