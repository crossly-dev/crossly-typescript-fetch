export interface ListLiveShipmentsItemOrders {
	orderId: string;
	purchaseId: string;
	title?: string | null;
	shippingCents: number;
	orderStatus?: string | null;
}
export function ListLiveShipmentsItemOrdersFromJSON(json: any): ListLiveShipmentsItemOrders {
	return ListLiveShipmentsItemOrdersFromJSONTyped(json, false);
}
export function ListLiveShipmentsItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveShipmentsItemOrders {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'purchaseId': json['purchaseId'],
		'title': json['title'] ?? undefined,
		'shippingCents': json['shippingCents'],
		'orderStatus': json['orderStatus'] ?? undefined,
	};
}
export function ListLiveShipmentsItemOrdersToJSON(value?: ListLiveShipmentsItemOrders | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'purchaseId': value.purchaseId,
		'title': value.title,
		'shippingCents': value.shippingCents,
		'orderStatus': value.orderStatus,
	};
}
