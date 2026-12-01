import { TeamMemberStoreResponseDataAccessLimits, TeamMemberStoreResponseDataAccessLimitsFromJSON, TeamMemberStoreResponseDataAccessLimitsToJSON } from './TeamMemberStoreResponseDataAccessLimits.ts';
/** null when they are not in this store yet (the page then adds them). */
export interface TeamMemberStoreResponseDataAccess {
	/** null = the explicit "All current and future stores" entry. */
	storefrontId?: string | null;
	/** The path key: the store id, or 'all'. */
	key: string;
	storeName: string;
	permissions: Array<string>;
	limits: TeamMemberStoreResponseDataAccessLimits;
	/** The preset the permissions match (viewer…admin), null = custom. */
	preset?: string | null;
	presetLabel?: string | null;
	/** A grant from before fine permissions (its catalogue scopes decide); saving it makes it explicit. */
	legacy: boolean;
	summary: string;
	updatedAt: string;
	/** The saved team role it follows (team-custom-roles), with its name; null = not following one. */
	roleId?: string | null;
	roleName?: string | null;
	/** What it holds on top of the role (empty when not following one). */
	overrides?: Array<string> | null;
}
export function TeamMemberStoreResponseDataAccessFromJSON(json: any): TeamMemberStoreResponseDataAccess {
	return TeamMemberStoreResponseDataAccessFromJSONTyped(json, false);
}
export function TeamMemberStoreResponseDataAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataAccess {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'key': json['key'],
		'storeName': json['storeName'],
		'permissions': json['permissions'],
		'limits': TeamMemberStoreResponseDataAccessLimitsFromJSON(json['limits']),
		'preset': json['preset'] ?? undefined,
		'presetLabel': json['presetLabel'] ?? undefined,
		'legacy': json['legacy'],
		'summary': json['summary'],
		'updatedAt': json['updatedAt'],
		'roleId': json['roleId'] ?? undefined,
		'roleName': json['roleName'] ?? undefined,
		'overrides': json['overrides'] ?? undefined,
	};
}
export function TeamMemberStoreResponseDataAccessToJSON(value?: TeamMemberStoreResponseDataAccess | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'key': value.key,
		'storeName': value.storeName,
		'permissions': value.permissions,
		'limits': TeamMemberStoreResponseDataAccessLimitsToJSON(value.limits),
		'preset': value.preset,
		'presetLabel': value.presetLabel,
		'legacy': value.legacy,
		'summary': value.summary,
		'updatedAt': value.updatedAt,
		'roleId': value.roleId,
		'roleName': value.roleName,
		'overrides': value.overrides,
	};
}
