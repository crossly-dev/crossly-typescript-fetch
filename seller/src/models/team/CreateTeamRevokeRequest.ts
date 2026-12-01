export interface CreateTeamRevokeRequest {
	invitationId?: string;
	memberId?: string;
}
export function CreateTeamRevokeRequestFromJSON(json: any): CreateTeamRevokeRequest {
	return CreateTeamRevokeRequestFromJSONTyped(json, false);
}
export function CreateTeamRevokeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRevokeRequest {
	if (json == null) return json;
	return {
		'invitationId': json['invitationId'] ?? undefined,
		'memberId': json['memberId'] ?? undefined,
	};
}
export function CreateTeamRevokeRequestToJSON(value?: CreateTeamRevokeRequest | null): any {
	if (value == null) return value;
	return {
		'invitationId': value.invitationId,
		'memberId': value.memberId,
	};
}
