import { exists } from '../../runtime.ts';
import { ListVaultMarketOpeningItemEarlyAccess, ListVaultMarketOpeningItemEarlyAccessFromJSON, ListVaultMarketOpeningItemEarlyAccessToJSON } from './ListVaultMarketOpeningItemEarlyAccess.ts';
import { ListVaultMarketOpeningItemKey, ListVaultMarketOpeningItemKeyFromJSON, ListVaultMarketOpeningItemKeyToJSON } from './ListVaultMarketOpeningItemKey.ts';
import { ListVaultMarketOpeningItemMark, ListVaultMarketOpeningItemMarkFromJSON, ListVaultMarketOpeningItemMarkToJSON } from './ListVaultMarketOpeningItemMark.ts';
import { ListVaultMarketOpeningItemMe, ListVaultMarketOpeningItemMeFromJSON, ListVaultMarketOpeningItemMeToJSON } from './ListVaultMarketOpeningItemMe.ts';
export interface ListVaultMarketOpeningItem {
	slug: string;
	title: string;
	blurb?: string | null;
	status: ListVaultMarketOpeningItemStatusEnum;
	bookKey: string;
	key: ListVaultMarketOpeningItemKey;
	name?: string | null;
	variantLabel?: string | null;
	imageUrl?: string | null;
	opensAt?: string | null;
	unitsOnShelf: number;
	dealersQuoting: number;
	waitlist: number;
	mark: ListVaultMarketOpeningItemMark;
	marketHref: string;
	me?: ListVaultMarketOpeningItemMe | null;
	earlyAccess?: ListVaultMarketOpeningItemEarlyAccess | null;
}
export enum ListVaultMarketOpeningItemStatusEnum {
	Live = 'live',
	Cancelled = 'cancelled',
	Opening = 'opening',
	Planned = 'planned',
	Inviting = 'inviting'
}
export function ListVaultMarketOpeningItemFromJSON(json: any): ListVaultMarketOpeningItem {
	return ListVaultMarketOpeningItemFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'blurb': json['blurb'] ?? undefined,
		'status': json['status'],
		'bookKey': json['bookKey'],
		'key': ListVaultMarketOpeningItemKeyFromJSON(json['key']),
		'name': json['name'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'opensAt': json['opensAt'] ?? undefined,
		'unitsOnShelf': json['unitsOnShelf'],
		'dealersQuoting': json['dealersQuoting'],
		'waitlist': json['waitlist'],
		'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
		'marketHref': json['marketHref'],
		'me': !exists(json, 'me') ? undefined : ListVaultMarketOpeningItemMeFromJSON(json['me']),
		'earlyAccess': !exists(json, 'earlyAccess') ? undefined : ListVaultMarketOpeningItemEarlyAccessFromJSON(json['earlyAccess']),
	};
}
export function ListVaultMarketOpeningItemToJSON(value?: ListVaultMarketOpeningItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'blurb': value.blurb,
		'status': value.status,
		'bookKey': value.bookKey,
		'key': ListVaultMarketOpeningItemKeyToJSON(value.key),
		'name': value.name,
		'variantLabel': value.variantLabel,
		'imageUrl': value.imageUrl,
		'opensAt': value.opensAt,
		'unitsOnShelf': value.unitsOnShelf,
		'dealersQuoting': value.dealersQuoting,
		'waitlist': value.waitlist,
		'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
		'marketHref': value.marketHref,
		'me': ListVaultMarketOpeningItemMeToJSON(value.me),
		'earlyAccess': ListVaultMarketOpeningItemEarlyAccessToJSON(value.earlyAccess),
	};
}
