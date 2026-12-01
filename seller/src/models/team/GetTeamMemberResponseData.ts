import { GetTeamMemberGovernanceResponseData, GetTeamMemberGovernanceResponseDataFromJSON, GetTeamMemberGovernanceResponseDataToJSON } from './GetTeamMemberGovernanceResponseData.ts';
import { GetTeamMemberResponseDataAddableStores, GetTeamMemberResponseDataAddableStoresFromJSON, GetTeamMemberResponseDataAddableStoresToJSON } from './GetTeamMemberResponseDataAddableStores.ts';
import { GetTeamMemberResponseDataStores, GetTeamMemberResponseDataStoresFromJSON, GetTeamMemberResponseDataStoresToJSON } from './GetTeamMemberResponseDataStores.ts';
export interface GetTeamMemberResponseData {
	/** Stores the caller could add them to (not yet granted, and the caller may manage). */
	addableStores: Array<GetTeamMemberResponseDataAddableStores>;
	/** Whether "All current and future stores" can be added (owner only, not held yet). */
	canAddAllStores: boolean;
	/** Remove from the whole team: the owner's alone. */
	canRemove: boolean;
	/** Per store key: whether the caller may change or remove that store's access. */
	manageable: { [key: string]: any; };
	isSelf: boolean;
	governance: GetTeamMemberGovernanceResponseData;
	id: string;
	memberUserId: string;
	email?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	role: string;
	addedAt: string;
	lastActiveAt?: string | null;
	stores: Array<GetTeamMemberResponseDataStores>;
}
export function GetTeamMemberResponseDataFromJSON(json: any): GetTeamMemberResponseData {
	return GetTeamMemberResponseDataFromJSONTyped(json, false);
}
export function GetTeamMemberResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberResponseData {
	if (json == null) return json;
	return {
		'addableStores': ((json['addableStores'] as Array<any>).map(GetTeamMemberResponseDataAddableStoresFromJSON)),
		'canAddAllStores': json['canAddAllStores'],
		'canRemove': json['canRemove'],
		'manageable': json['manageable'],
		'isSelf': json['isSelf'],
		'governance': GetTeamMemberGovernanceResponseDataFromJSON(json['governance']),
		'id': json['id'],
		'memberUserId': json['memberUserId'],
		'email': json['email'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'role': json['role'],
		'addedAt': json['addedAt'],
		'lastActiveAt': json['lastActiveAt'] ?? undefined,
		'stores': ((json['stores'] as Array<any>).map(GetTeamMemberResponseDataStoresFromJSON)),
	};
}
export function GetTeamMemberResponseDataToJSON(value?: GetTeamMemberResponseData | null): any {
	if (value == null) return value;
	return {
		'addableStores': ((value.addableStores as Array<any>).map(GetTeamMemberResponseDataAddableStoresToJSON)),
		'canAddAllStores': value.canAddAllStores,
		'canRemove': value.canRemove,
		'manageable': value.manageable,
		'isSelf': value.isSelf,
		'governance': GetTeamMemberGovernanceResponseDataToJSON(value.governance),
		'id': value.id,
		'memberUserId': value.memberUserId,
		'email': value.email,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'role': value.role,
		'addedAt': value.addedAt,
		'lastActiveAt': value.lastActiveAt,
		'stores': ((value.stores as Array<any>).map(GetTeamMemberResponseDataStoresToJSON)),
	};
}
