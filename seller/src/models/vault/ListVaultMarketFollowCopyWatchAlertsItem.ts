import { ListVaultMarketFollowCopyWatchAlertsItemBy, ListVaultMarketFollowCopyWatchAlertsItemByFromJSON, ListVaultMarketFollowCopyWatchAlertsItemByToJSON } from './ListVaultMarketFollowCopyWatchAlertsItemBy.ts';
export interface ListVaultMarketFollowCopyWatchAlertsItem {
	id: string;
	by: ListVaultMarketFollowCopyWatchAlertsItemBy;
	side: ListVaultMarketFollowCopyWatchAlertsItemSideEnum;
	quantity: number;
	limitCents?: number | null;
	bookKey: string;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	placedAt: string;
	at: string;
	read: boolean;
	stillResting: boolean;
	marketHref: string;
}
export enum ListVaultMarketFollowCopyWatchAlertsItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function ListVaultMarketFollowCopyWatchAlertsItemFromJSON(json: any): ListVaultMarketFollowCopyWatchAlertsItem {
	return ListVaultMarketFollowCopyWatchAlertsItemFromJSONTyped(json, false);
}
export function ListVaultMarketFollowCopyWatchAlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchAlertsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'by': ListVaultMarketFollowCopyWatchAlertsItemByFromJSON(json['by']),
		'side': json['side'],
		'quantity': json['quantity'],
		'limitCents': json['limitCents'] ?? undefined,
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'placedAt': json['placedAt'],
		'at': json['at'],
		'read': json['read'],
		'stillResting': json['stillResting'],
		'marketHref': json['marketHref'],
	};
}
export function ListVaultMarketFollowCopyWatchAlertsItemToJSON(value?: ListVaultMarketFollowCopyWatchAlertsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'by': ListVaultMarketFollowCopyWatchAlertsItemByToJSON(value.by),
		'side': value.side,
		'quantity': value.quantity,
		'limitCents': value.limitCents,
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'placedAt': value.placedAt,
		'at': value.at,
		'read': value.read,
		'stillResting': value.stillResting,
		'marketHref': value.marketHref,
	};
}
