import { TeamMemberStoreResponseDataAccessLimits, TeamMemberStoreResponseDataAccessLimitsFromJSON, TeamMemberStoreResponseDataAccessLimitsToJSON } from '../common/TeamMemberStoreResponseDataAccessLimits.ts';
export interface ListTeamInvitesItemStores {
	storefrontId?: string | null;
	key: string;
	storeName: string;
	permissions: Array<string>;
	limits: TeamMemberStoreResponseDataAccessLimits;
	summary: string;
	/** The saved team role this store's access will follow (null = custom), kept when the invite is sent again. */
	roleId?: string | null;
}
export function ListTeamInvitesItemStoresFromJSON(json: any): ListTeamInvitesItemStores {
	return ListTeamInvitesItemStoresFromJSONTyped(json, false);
}
export function ListTeamInvitesItemStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamInvitesItemStores {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'key': json['key'],
		'storeName': json['storeName'],
		'permissions': json['permissions'],
		'limits': TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
		'summary': json['summary'],
		'roleId': json['roleId'] ?? undefined,
	};
}
export function ListTeamInvitesItemStoresToJSON(value?: ListTeamInvitesItemStores | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'key': value.key,
		'storeName': value.storeName,
		'permissions': value.permissions,
		'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
		'summary': value.summary,
		'roleId': value.roleId,
	};
}
