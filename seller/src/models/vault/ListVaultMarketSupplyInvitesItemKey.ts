import { ListVaultMarketOpeningItemKey, ListVaultMarketOpeningItemKeyFromJSON, ListVaultMarketOpeningItemKeyToJSON } from './ListVaultMarketOpeningItemKey.ts';
export interface ListVaultMarketSupplyInvitesItemKey {
	id: string;
	slug: string;
	bookKey: string;
	key: ListVaultMarketOpeningItemKey;
	title: string;
	blurb?: string | null;
	status: ListVaultMarketSupplyInvitesItemKeyStatusEnum;
	targetUnits: number;
	targetDealers: number;
	opensAt?: string | null;
	liveStreamId?: string | null;
	createdAt: string;
}
export enum ListVaultMarketSupplyInvitesItemKeyStatusEnum {
	Live = 'live',
	Cancelled = 'cancelled',
	Opening = 'opening',
	Planned = 'planned',
	Inviting = 'inviting'
}
export function ListVaultMarketSupplyInvitesItemKeyFromJSON(json: any): ListVaultMarketSupplyInvitesItemKey {
	return ListVaultMarketSupplyInvitesItemKeyFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyInvitesItemKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyInvitesItemKey {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'bookKey': json['bookKey'],
		'key': ListVaultMarketOpeningItemKeyFromJSON(json['key']),
		'title': json['title'],
		'blurb': json['blurb'] ?? undefined,
		'status': json['status'],
		'targetUnits': json['targetUnits'],
		'targetDealers': json['targetDealers'],
		'opensAt': json['opensAt'] ?? undefined,
		'liveStreamId': json['liveStreamId'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketSupplyInvitesItemKeyToJSON(value?: ListVaultMarketSupplyInvitesItemKey | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'bookKey': value.bookKey,
		'key': ListVaultMarketOpeningItemKeyToJSON(value.key),
		'title': value.title,
		'blurb': value.blurb,
		'status': value.status,
		'targetUnits': value.targetUnits,
		'targetDealers': value.targetDealers,
		'opensAt': value.opensAt,
		'liveStreamId': value.liveStreamId,
		'createdAt': value.createdAt,
	};
}
