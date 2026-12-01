import { GetTeamResponseInvitations, GetTeamResponseInvitationsFromJSON, GetTeamResponseInvitationsToJSON } from './GetTeamResponseInvitations.ts';
import { GetTeamResponseMembers, GetTeamResponseMembersFromJSON, GetTeamResponseMembersToJSON } from './GetTeamResponseMembers.ts';
export interface GetTeamResponse {
	invitations: Array<GetTeamResponseInvitations>;
	members: Array<GetTeamResponseMembers>;
}
export function GetTeamResponseFromJSON(json: any): GetTeamResponse {
	return GetTeamResponseFromJSONTyped(json, false);
}
export function GetTeamResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamResponse {
	if (json == null) return json;
	return {
		'invitations': ((json['invitations'] as Array<any>).map(GetTeamResponseInvitationsFromJSON)),
		'members': ((json['members'] as Array<any>).map(GetTeamResponseMembersFromJSON)),
	};
}
export function GetTeamResponseToJSON(value?: GetTeamResponse | null): any {
	if (value == null) return value;
	return {
		'invitations': ((value.invitations as Array<any>).map(GetTeamResponseInvitationsToJSON)),
		'members': ((value.members as Array<any>).map(GetTeamResponseMembersToJSON)),
	};
}
