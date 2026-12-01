export interface ListOrderShipGroupsItemOrders {
	id: string;
	platform: string;
	platformOrderId?: string | null;
	orderNumber?: string | null;
	buyerUsername?: string | null;
	itemTitle?: string | null;
	quantity: number;
	/** What the buyer paid for shipping on this order (dollars), when the sale row knows. */
	shippingCharged?: number | null;
	createdAt: string;
}
export function ListOrderShipGroupsItemOrdersFromJSON(json: any): ListOrderShipGroupsItemOrders {
	return ListOrderShipGroupsItemOrdersFromJSONTyped(json, false);
}
export function ListOrderShipGroupsItemOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderShipGroupsItemOrders {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'orderNumber': json['orderNumber'] ?? undefined,
		'buyerUsername': json['buyerUsername'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'quantity': json['quantity'],
		'shippingCharged': json['shippingCharged'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListOrderShipGroupsItemOrdersToJSON(value?: ListOrderShipGroupsItemOrders | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'orderNumber': value.orderNumber,
		'buyerUsername': value.buyerUsername,
		'itemTitle': value.itemTitle,
		'quantity': value.quantity,
		'shippingCharged': value.shippingCharged,
		'createdAt': value.createdAt,
	};
}
