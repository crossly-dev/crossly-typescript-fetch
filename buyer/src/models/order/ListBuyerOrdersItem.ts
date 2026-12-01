export interface ListBuyerOrdersItem {
	id: string;
	orderNumber?: string | null;
	status: string;
	buyerPaidCents: number;
	createdAt: Date;
}
export function ListBuyerOrdersItemFromJSON(json: any): ListBuyerOrdersItem {
	return ListBuyerOrdersItemFromJSONTyped(json, false);
}
export function ListBuyerOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerOrdersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'orderNumber': json['orderNumber'] ?? undefined,
		'status': json['status'],
		'buyerPaidCents': json['buyerPaidCents'],
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListBuyerOrdersItemToJSON(value?: ListBuyerOrdersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'orderNumber': value.orderNumber,
		'status': value.status,
		'buyerPaidCents': value.buyerPaidCents,
		'createdAt': (value.createdAt.toISOString()),
	};
}
