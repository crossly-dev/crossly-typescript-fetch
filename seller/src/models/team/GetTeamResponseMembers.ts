import { exists } from '../../runtime.ts';
export interface GetTeamResponseMembers {
	id: string;
	memberUserId: string;
	memberEmail?: string | null;
	memberDisplayName?: string | null;
	role: string;
	scopes: Array<string>;
	revokedAt?: Date | null;
	createdAt: Date;
}
export function GetTeamResponseMembersFromJSON(json: any): GetTeamResponseMembers {
	return GetTeamResponseMembersFromJSONTyped(json, false);
}
export function GetTeamResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamResponseMembers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'memberUserId': json['memberUserId'],
		'memberEmail': json['memberEmail'] ?? undefined,
		'memberDisplayName': json['memberDisplayName'] ?? undefined,
		'role': json['role'],
		'scopes': json['scopes'],
		'revokedAt': !exists(json, 'revokedAt') ? undefined : (json['revokedAt'] === null ? null : new Date(json['revokedAt'])),
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetTeamResponseMembersToJSON(value?: GetTeamResponseMembers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'memberUserId': value.memberUserId,
		'memberEmail': value.memberEmail,
		'memberDisplayName': value.memberDisplayName,
		'role': value.role,
		'scopes': value.scopes,
		'revokedAt': value.revokedAt === undefined ? undefined : (value.revokedAt === null ? null : value.revokedAt.toISOString()),
		'createdAt': (value.createdAt.toISOString()),
	};
}
