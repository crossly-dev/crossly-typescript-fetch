import { ListVaultMarketOpeningItemMark, ListVaultMarketOpeningItemMarkFromJSON, ListVaultMarketOpeningItemMarkToJSON } from './ListVaultMarketOpeningItemMark.ts';
export interface GetVaultMarketProfileByHandleResponseOneOfRecentBuys {
	id: string;
	at: string;
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	mark: ListVaultMarketOpeningItemMark;
	buyHref: string;
}
export function GetVaultMarketProfileByHandleResponseOneOfRecentBuysFromJSON(json: any): GetVaultMarketProfileByHandleResponseOneOfRecentBuys {
	return GetVaultMarketProfileByHandleResponseOneOfRecentBuysFromJSONTyped(json, false);
}
export function GetVaultMarketProfileByHandleResponseOneOfRecentBuysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProfileByHandleResponseOneOfRecentBuys {
	if (json == null) return json;
	return {
		'id': json['id'],
		'at': json['at'],
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
		'buyHref': json['buyHref'],
	};
}
export function GetVaultMarketProfileByHandleResponseOneOfRecentBuysToJSON(value?: GetVaultMarketProfileByHandleResponseOneOfRecentBuys | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'at': value.at,
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
		'buyHref': value.buyHref,
	};
}
