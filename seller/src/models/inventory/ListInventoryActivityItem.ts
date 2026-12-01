export interface ListInventoryActivityItem {
	id: string;
	createdAt: Date;
	userId: string;
	platform?: string | null;
	actorUserId?: string | null;
	inventoryItemId?: string | null;
	orderId?: string | null;
	costCents?: number | null;
	note?: string | null;
	reason?: string | null;
	type: string;
	delta?: number | null;
	quantityBefore?: number | null;
	quantityAfter?: number | null;
	saleId?: string | null;
}
export function ListInventoryActivityItemFromJSON(json: any): ListInventoryActivityItem {
	return ListInventoryActivityItemFromJSONTyped(json, false);
}
export function ListInventoryActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryActivityItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'platform': json['platform'] ?? undefined,
		'actorUserId': json['actorUserId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'costCents': json['costCents'] ?? undefined,
		'note': json['note'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'type': json['type'],
		'delta': json['delta'] ?? undefined,
		'quantityBefore': json['quantityBefore'] ?? undefined,
		'quantityAfter': json['quantityAfter'] ?? undefined,
		'saleId': json['saleId'] ?? undefined,
	};
}
export function ListInventoryActivityItemToJSON(value?: ListInventoryActivityItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'platform': value.platform,
		'actorUserId': value.actorUserId,
		'inventoryItemId': value.inventoryItemId,
		'orderId': value.orderId,
		'costCents': value.costCents,
		'note': value.note,
		'reason': value.reason,
		'type': value.type,
		'delta': value.delta,
		'quantityBefore': value.quantityBefore,
		'quantityAfter': value.quantityAfter,
		'saleId': value.saleId,
	};
}
