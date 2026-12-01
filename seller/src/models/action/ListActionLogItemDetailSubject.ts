export interface ListActionLogItemDetailSubject {
	title: string;
	thumbUrl?: string | null;
	listingId?: string | null;
	inventoryItemId?: string | null;
	orderId?: string | null;
	saleId?: string | null;
}
export function ListActionLogItemDetailSubjectFromJSON(json: any): ListActionLogItemDetailSubject {
	return ListActionLogItemDetailSubjectFromJSONTyped(json, false);
}
export function ListActionLogItemDetailSubjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetailSubject {
	if (json == null) return json;
	return {
		'title': json['title'],
		'thumbUrl': json['thumbUrl'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'saleId': json['saleId'] ?? undefined,
	};
}
export function ListActionLogItemDetailSubjectToJSON(value?: ListActionLogItemDetailSubject | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'thumbUrl': value.thumbUrl,
		'listingId': value.listingId,
		'inventoryItemId': value.inventoryItemId,
		'orderId': value.orderId,
		'saleId': value.saleId,
	};
}
