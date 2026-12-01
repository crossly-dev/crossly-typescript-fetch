export interface CreateTeamRoleResponseDataFailed {
	memberId: string;
	storefrontId?: string | null;
	message: string;
}
export function CreateTeamRoleResponseDataFailedFromJSON(json: any): CreateTeamRoleResponseDataFailed {
	return CreateTeamRoleResponseDataFailedFromJSONTyped(json, false);
}
export function CreateTeamRoleResponseDataFailedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleResponseDataFailed {
	if (json == null) return json;
	return {
		'memberId': json['memberId'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'message': json['message'],
	};
}
export function CreateTeamRoleResponseDataFailedToJSON(value?: CreateTeamRoleResponseDataFailed | null): any {
	if (value == null) return value;
	return {
		'memberId': value.memberId,
		'storefrontId': value.storefrontId,
		'message': value.message,
	};
}
