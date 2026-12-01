export interface CreateTeamInvite2Request {
	inviteeEmail: string;
	scopes: Array<string>;
	role?: CreateTeamInvite2RequestRoleEnum;
}
export enum CreateTeamInvite2RequestRoleEnum {
	Va = 'va',
	Admin = 'admin'
}
export function CreateTeamInvite2RequestFromJSON(json: any): CreateTeamInvite2Request {
	return CreateTeamInvite2RequestFromJSONTyped(json, false);
}
export function CreateTeamInvite2RequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInvite2Request {
	if (json == null) return json;
	return {
		'inviteeEmail': json['inviteeEmail'],
		'scopes': json['scopes'],
		'role': json['role'] ?? undefined,
	};
}
export function CreateTeamInvite2RequestToJSON(value?: CreateTeamInvite2Request | null): any {
	if (value == null) return value;
	return {
		'inviteeEmail': value.inviteeEmail,
		'scopes': value.scopes,
		'role': value.role,
	};
}
