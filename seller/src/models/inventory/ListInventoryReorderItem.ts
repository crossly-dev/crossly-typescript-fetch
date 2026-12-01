export interface ListInventoryReorderItem {
	inventoryItemId: string;
	title: string;
	sku?: string | null;
	image?: string | null;
	/** Available now. */
	available: number;
	reorderPoint: number;
	parLevel?: number | null;
	/** parLevel - available; null when no par level is set. */
	suggestedQty?: number | null;
	/** Sales detected for the item in the last 30 days (cancelled and deleted sales excluded). */
	sold30d: number;
	/** sold30d / 30, two decimals. */
	dailyVelocity: number;
	/** How many days the available stock lasts at that velocity; null when nothing sold. */
	daysOfCover?: number | null;
	/** The item's cost of goods per unit, in cents (manual cost, else landed cost); null when unknown. */
	lastCostCents?: number | null;
	preferredSupplier?: string | null;
}
export function ListInventoryReorderItemFromJSON(json: any): ListInventoryReorderItem {
	return ListInventoryReorderItemFromJSONTyped(json, false);
}
export function ListInventoryReorderItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryReorderItem {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'title': json['title'],
		'sku': json['sku'] ?? undefined,
		'image': json['image'] ?? undefined,
		'available': json['available'],
		'reorderPoint': json['reorderPoint'],
		'parLevel': json['parLevel'] ?? undefined,
		'suggestedQty': json['suggestedQty'] ?? undefined,
		'sold30d': json['sold30d'],
		'dailyVelocity': json['dailyVelocity'],
		'daysOfCover': json['daysOfCover'] ?? undefined,
		'lastCostCents': json['lastCostCents'] ?? undefined,
		'preferredSupplier': json['preferredSupplier'] ?? undefined,
	};
}
export function ListInventoryReorderItemToJSON(value?: ListInventoryReorderItem | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'sku': value.sku,
		'image': value.image,
		'available': value.available,
		'reorderPoint': value.reorderPoint,
		'parLevel': value.parLevel,
		'suggestedQty': value.suggestedQty,
		'sold30d': value.sold30d,
		'dailyVelocity': value.dailyVelocity,
		'daysOfCover': value.daysOfCover,
		'lastCostCents': value.lastCostCents,
		'preferredSupplier': value.preferredSupplier,
	};
}
