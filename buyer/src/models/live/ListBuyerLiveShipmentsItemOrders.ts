export interface ListBuyerLiveShipmentsItemOrders {
	orderId: string;
	purchaseId: string;
	title?: string | null;
	shippingCents: number;
	orderStatus?: string | null;
}
export function ListBuyerLiveShipmentsItemOrdersFromJSON(json: any): ListBuyerLiveShipmentsItemOrders {
	return ListBuyerLiveShipmentsItemOrdersFromJSONTyped(json, false);
}
export function ListBuyerLiveShipmentsItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLiveShipmentsItemOrders {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'purchaseId': json['purchaseId'],
		'title': json['title'] ?? undefined,
		'shippingCents': json['shippingCents'],
		'orderStatus': json['orderStatus'] ?? undefined,
	};
}
export function ListBuyerLiveShipmentsItemOrdersToJSON(value?: ListBuyerLiveShipmentsItemOrders | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'purchaseId': value.purchaseId,
		'title': value.title,
		'shippingCents': value.shippingCents,
		'orderStatus': value.orderStatus,
	};
}
