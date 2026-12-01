export interface GetInventoryStaleResponseDataItems {
	id: string;
	title?: string | null;
	imageUrl?: string | null;
	/** The ask, in cents (null when the listing has no price). */
	priceCents?: number | null;
	currency?: string | null;
	/** When the listing first went live (its earliest channel listed_at, else its creation), ISO. */
	firstLiveAt: string;
	daysListed: number;
	/** Known cost of the linked stock still on the shelf, in cents; null when no linked item has a known cost. */
	costCents?: number | null;
	likes: number;
}
export function GetInventoryStaleResponseDataItemsFromJSON(json: any): GetInventoryStaleResponseDataItems {
	return GetInventoryStaleResponseDataItemsFromJSONTyped(json, false);
}
export function GetInventoryStaleResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStaleResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'firstLiveAt': json['firstLiveAt'],
		'daysListed': json['daysListed'],
		'costCents': json['costCents'] ?? undefined,
		'likes': json['likes'],
	};
}
export function GetInventoryStaleResponseDataItemsToJSON(value?: GetInventoryStaleResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'currency': value.currency,
		'firstLiveAt': value.firstLiveAt,
		'daysListed': value.daysListed,
		'costCents': value.costCents,
		'likes': value.likes,
	};
}
