export interface ListInventoryAdjustmentsItem {
	id: string;
	inventoryItemId?: string | null;
	itemTitle?: string | null;
	sku?: string | null;
	image?: string | null;
	/** The event type (quantity_adjusted, sale, pos_adjustment…). */
	type: string;
	reason?: ListInventoryAdjustmentsItemReasonEnum;
	note?: string | null;
	delta?: number | null;
	quantityBefore?: number | null;
	quantityAfter?: number | null;
	platform?: string | null;
	actorUserId?: string | null;
	/** A write-off's cost in cents (lost / written_off), the amount Books posts. */
	writeOffCents?: number | null;
	unitIds: Array<string>;
	createdAt: string;
}
export enum ListInventoryAdjustmentsItemReasonEnum {
	Sold = 'sold',
	Lost = 'lost',
	Received = 'received',
	Released = 'released',
	Found = 'found',
	Reserved = 'reserved',
	Returned = 'returned',
	Recount = 'recount',
	Damaged = 'damaged',
	WrittenOff = 'written_off',
	Transfer = 'transfer',
	Correction = 'correction'
}
export function ListInventoryAdjustmentsItemFromJSON(json: any): ListInventoryAdjustmentsItem {
	return ListInventoryAdjustmentsItemFromJSONTyped(json, false);
}
export function ListInventoryAdjustmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryAdjustmentsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'image': json['image'] ?? undefined,
		'type': json['type'],
		'reason': json['reason'] ?? undefined,
		'note': json['note'] ?? undefined,
		'delta': json['delta'] ?? undefined,
		'quantityBefore': json['quantityBefore'] ?? undefined,
		'quantityAfter': json['quantityAfter'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'actorUserId': json['actorUserId'] ?? undefined,
		'writeOffCents': json['writeOffCents'] ?? undefined,
		'unitIds': json['unitIds'],
		'createdAt': json['createdAt'],
	};
}
export function ListInventoryAdjustmentsItemToJSON(value?: ListInventoryAdjustmentsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'itemTitle': value.itemTitle,
		'sku': value.sku,
		'image': value.image,
		'type': value.type,
		'reason': value.reason,
		'note': value.note,
		'delta': value.delta,
		'quantityBefore': value.quantityBefore,
		'quantityAfter': value.quantityAfter,
		'platform': value.platform,
		'actorUserId': value.actorUserId,
		'writeOffCents': value.writeOffCents,
		'unitIds': value.unitIds,
		'createdAt': value.createdAt,
	};
}
