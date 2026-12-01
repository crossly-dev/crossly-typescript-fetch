import { ListTeamInvitesItemStores, ListTeamInvitesItemStoresFromJSON, ListTeamInvitesItemStoresToJSON } from './ListTeamInvitesItemStores.ts';
export interface ListTeamInvitesItem {
	id: string;
	email: string;
	role: string;
	status: ListTeamInvitesItemStatusEnum;
	delivery?: string | null;
	createdAt: string;
	expiresAt: string;
	invitedByUserId?: string | null;
	invitedByName?: string | null;
	/** False for an invitation from before stores were picked (its access is account-wide, as it was). */
	perStore: boolean;
	stores: Array<ListTeamInvitesItemStores>;
}
export enum ListTeamInvitesItemStatusEnum {
	Expired = 'expired',
	Pending = 'pending',
	Accepted = 'accepted',
	Revoked = 'revoked'
}
export function ListTeamInvitesItemFromJSON(json: any): ListTeamInvitesItem {
	return ListTeamInvitesItemFromJSONTyped(json, false);
}
export function ListTeamInvitesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamInvitesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'email': json['email'],
		'role': json['role'],
		'status': json['status'],
		'delivery': json['delivery'] ?? undefined,
		'createdAt': json['createdAt'],
		'expiresAt': json['expiresAt'],
		'invitedByUserId': json['invitedByUserId'] ?? undefined,
		'invitedByName': json['invitedByName'] ?? undefined,
		'perStore': json['perStore'],
		'stores': ((json['stores'] as Array<any>).map(ListTeamInvitesItemStoresFromJSON)),
	};
}
export function ListTeamInvitesItemToJSON(value?: ListTeamInvitesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'email': value.email,
		'role': value.role,
		'status': value.status,
		'delivery': value.delivery,
		'createdAt': value.createdAt,
		'expiresAt': value.expiresAt,
		'invitedByUserId': value.invitedByUserId,
		'invitedByName': value.invitedByName,
		'perStore': value.perStore,
		'stores': ((value.stores as Array<any>).map(ListTeamInvitesItemStoresToJSON)),
	};
}
