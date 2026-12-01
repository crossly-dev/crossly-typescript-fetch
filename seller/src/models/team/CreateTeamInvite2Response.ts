export interface CreateTeamInvite2Response {
	id: string;
	inviteeEmail: string;
	role: CreateTeamInvite2ResponseRoleEnum;
	scopes: Array<string>;
	expiresAt: string;
	acceptUrl?: string | null;
}
export enum CreateTeamInvite2ResponseRoleEnum {
	Va = 'va',
	Admin = 'admin'
}
export function CreateTeamInvite2ResponseFromJSON(json: any): CreateTeamInvite2Response {
	return CreateTeamInvite2ResponseFromJSONTyped(json, false);
}
export function CreateTeamInvite2ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInvite2Response {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inviteeEmail': json['inviteeEmail'],
		'role': json['role'],
		'scopes': json['scopes'],
		'expiresAt': json['expiresAt'],
		'acceptUrl': json['acceptUrl'] ?? undefined,
	};
}
export function CreateTeamInvite2ResponseToJSON(value?: CreateTeamInvite2Response | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inviteeEmail': value.inviteeEmail,
		'role': value.role,
		'scopes': value.scopes,
		'expiresAt': value.expiresAt,
		'acceptUrl': value.acceptUrl,
	};
}
