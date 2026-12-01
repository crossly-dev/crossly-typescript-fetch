import { ListVaultMarketSupplyInvitesItemKey, ListVaultMarketSupplyInvitesItemKeyFromJSON, ListVaultMarketSupplyInvitesItemKeyToJSON } from './ListVaultMarketSupplyInvitesItemKey.ts';
export interface ListVaultMarketSupplyInvitesItem {
	id: string;
	status: string;
	note?: string | null;
	invitedAt: string;
	key: ListVaultMarketSupplyInvitesItemKey;
	marketHref: string;
}
export function ListVaultMarketSupplyInvitesItemFromJSON(json: any): ListVaultMarketSupplyInvitesItem {
	return ListVaultMarketSupplyInvitesItemFromJSONTyped(json, false);
}
export function ListVaultMarketSupplyInvitesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyInvitesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'invitedAt': json['invitedAt'],
		'key': ListVaultMarketSupplyInvitesItemKeyFromJSON(json['key']),
		'marketHref': json['marketHref'],
	};
}
export function ListVaultMarketSupplyInvitesItemToJSON(value?: ListVaultMarketSupplyInvitesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'note': value.note,
		'invitedAt': value.invitedAt,
		'key': ListVaultMarketSupplyInvitesItemKeyToJSON(value.key),
		'marketHref': value.marketHref,
	};
}
