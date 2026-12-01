export interface ListBuyerMonitorMatchesItem {
	listingSlug: string;
	triggerPriceCents: number;
	deliveredAt?: string | null;
	createdAt: string;
}
export function ListBuyerMonitorMatchesItemFromJSON(json: any): ListBuyerMonitorMatchesItem {
	return ListBuyerMonitorMatchesItemFromJSONTyped(json, false);
}
export function ListBuyerMonitorMatchesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerMonitorMatchesItem {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'triggerPriceCents': json['triggerPriceCents'],
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListBuyerMonitorMatchesItemToJSON(value?: ListBuyerMonitorMatchesItem | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'triggerPriceCents': value.triggerPriceCents,
		'deliveredAt': value.deliveredAt,
		'createdAt': value.createdAt,
	};
}
