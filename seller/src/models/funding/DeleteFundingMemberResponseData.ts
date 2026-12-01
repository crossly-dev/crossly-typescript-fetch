import { DeleteFundingMemberResponseDataMembers, DeleteFundingMemberResponseDataMembersFromJSON, DeleteFundingMemberResponseDataMembersToJSON } from './DeleteFundingMemberResponseDataMembers.ts';
export interface DeleteFundingMemberResponseData {
	removed: boolean;
	members: Array<DeleteFundingMemberResponseDataMembers>;
}
export function DeleteFundingMemberResponseDataFromJSON(json: any): DeleteFundingMemberResponseData {
	return DeleteFundingMemberResponseDataFromJSONTyped(json, false);
}
export function DeleteFundingMemberResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteFundingMemberResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
		'members': ((json['members'] as Array<any>).map(DeleteFundingMemberResponseDataMembersFromJSON)),
	};
}
export function DeleteFundingMemberResponseDataToJSON(value?: DeleteFundingMemberResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
		'members': ((value.members as Array<any>).map(DeleteFundingMemberResponseDataMembersToJSON)),
	};
}
