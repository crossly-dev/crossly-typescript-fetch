export interface OrderHashResponse {
	orderHash: string;
}
export function OrderHashResponseFromJSON(json: any): OrderHashResponse {
	return OrderHashResponseFromJSONTyped(json, false);
}
export function OrderHashResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrderHashResponse {
	if (json == null) return json;
	return {
		'orderHash': json['orderHash'],
	};
}
export function OrderHashResponseToJSON(value?: OrderHashResponse | null): any {
	if (value == null) return value;
	return {
		'orderHash': value.orderHash,
	};
}
