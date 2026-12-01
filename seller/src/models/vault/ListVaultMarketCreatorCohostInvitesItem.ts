import { ListVaultMarketCreatorCohostInvitesItemKey, ListVaultMarketCreatorCohostInvitesItemKeyFromJSON, ListVaultMarketCreatorCohostInvitesItemKeyToJSON } from './ListVaultMarketCreatorCohostInvitesItemKey.ts';
export interface ListVaultMarketCreatorCohostInvitesItem {
	key: ListVaultMarketCreatorCohostInvitesItemKey;
	guidance: string;
	id: string;
	keyId: string;
	roomId: string;
	status: ListVaultMarketCreatorCohostInvitesItemStatusEnum;
	note?: string | null;
	invitedAt: string;
	respondedAt?: string | null;
	onShow: boolean;
}
export enum ListVaultMarketCreatorCohostInvitesItemStatusEnum {
	Accepted = 'accepted',
	Declined = 'declined',
	Withdrawn = 'withdrawn',
	Invited = 'invited'
}
export function ListVaultMarketCreatorCohostInvitesItemFromJSON(json: any): ListVaultMarketCreatorCohostInvitesItem {
	return ListVaultMarketCreatorCohostInvitesItemFromJSONTyped(json, false);
}
export function ListVaultMarketCreatorCohostInvitesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCreatorCohostInvitesItem {
	if (json == null) return json;
	return {
		'key': ListVaultMarketCreatorCohostInvitesItemKeyFromJSON(json['key']),
		'guidance': json['guidance'],
		'id': json['id'],
		'keyId': json['keyId'],
		'roomId': json['roomId'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'invitedAt': json['invitedAt'],
		'respondedAt': json['respondedAt'] ?? undefined,
		'onShow': json['onShow'],
	};
}
export function ListVaultMarketCreatorCohostInvitesItemToJSON(value?: ListVaultMarketCreatorCohostInvitesItem | null): any {
	if (value == null) return value;
	return {
		'key': ListVaultMarketCreatorCohostInvitesItemKeyToJSON(value.key),
		'guidance': value.guidance,
		'id': value.id,
		'keyId': value.keyId,
		'roomId': value.roomId,
		'status': value.status,
		'note': value.note,
		'invitedAt': value.invitedAt,
		'respondedAt': value.respondedAt,
		'onShow': value.onShow,
	};
}
