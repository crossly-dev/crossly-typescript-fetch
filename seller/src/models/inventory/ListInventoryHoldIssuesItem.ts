export interface ListInventoryHoldIssuesItem {
	kind: ListInventoryHoldIssuesItemKindEnum;
	inventoryItemId: string;
	title?: string | null;
	sku?: string | null;
	/** Units under holds that are still in force (active or lapsed). */
	heldQty: number;
	quantityAvailable: number;
	/** held_but_listed: how many marketplace listings are live. */
	liveListings: number;
	/** expired_hold_unreleased: the lapsed holds. */
	holdIds: Array<string>;
}
export enum ListInventoryHoldIssuesItemKindEnum {
	HeldButListed = 'held_but_listed',
	ExpiredHoldUnreleased = 'expired_hold_unreleased'
}
export function ListInventoryHoldIssuesItemFromJSON(json: any): ListInventoryHoldIssuesItem {
	return ListInventoryHoldIssuesItemFromJSONTyped(json, false);
}
export function ListInventoryHoldIssuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryHoldIssuesItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'heldQty': json['heldQty'],
		'quantityAvailable': json['quantityAvailable'],
		'liveListings': json['liveListings'],
		'holdIds': json['holdIds'],
	};
}
export function ListInventoryHoldIssuesItemToJSON(value?: ListInventoryHoldIssuesItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'sku': value.sku,
		'heldQty': value.heldQty,
		'quantityAvailable': value.quantityAvailable,
		'liveListings': value.liveListings,
		'holdIds': value.holdIds,
	};
}
