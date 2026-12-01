export interface GetVaultMarketEntityByIdResponseMembers {
	id: string;
	userId: string;
	email?: string | null;
	name?: string | null;
	role: string;
	status: string;
	invitedAt: string;
	acceptedAt?: string | null;
}
export function GetVaultMarketEntityByIdResponseMembersFromJSON(json: any): GetVaultMarketEntityByIdResponseMembers {
	return GetVaultMarketEntityByIdResponseMembersFromJSONTyped(json, false);
}
export function GetVaultMarketEntityByIdResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseMembers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'userId': json['userId'],
		'email': json['email'] ?? undefined,
		'name': json['name'] ?? undefined,
		'role': json['role'],
		'status': json['status'],
		'invitedAt': json['invitedAt'],
		'acceptedAt': json['acceptedAt'] ?? undefined,
	};
}
export function GetVaultMarketEntityByIdResponseMembersToJSON(value?: GetVaultMarketEntityByIdResponseMembers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'userId': value.userId,
		'email': value.email,
		'name': value.name,
		'role': value.role,
		'status': value.status,
		'invitedAt': value.invitedAt,
		'acceptedAt': value.acceptedAt,
	};
}
