export interface ListMarketMetalSpotItem {
	metal: ListMarketMetalSpotItemMetalEnum;
	priceCents?: number | null;
	fetchedAt?: string | null;
	stale: boolean;
}
export enum ListMarketMetalSpotItemMetalEnum {
	Gold = 'gold',
	Silver = 'silver',
	Platinum = 'platinum',
	Palladium = 'palladium'
}
export function ListMarketMetalSpotItemFromJSON(json: any): ListMarketMetalSpotItem {
	return ListMarketMetalSpotItemFromJSONTyped(json, false);
}
export function ListMarketMetalSpotItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketMetalSpotItem {
	if (json == null) return json;
	return {
		'metal': json['metal'],
		'priceCents': json['priceCents'] ?? undefined,
		'fetchedAt': json['fetchedAt'] ?? undefined,
		'stale': json['stale'],
	};
}
export function ListMarketMetalSpotItemToJSON(value?: ListMarketMetalSpotItem | null): any {
	if (value == null) return value;
	return {
		'metal': value.metal,
		'priceCents': value.priceCents,
		'fetchedAt': value.fetchedAt,
		'stale': value.stale,
	};
}
