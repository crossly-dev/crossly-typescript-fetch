import { DeleteFundingMemberResponseDataMembers, DeleteFundingMemberResponseDataMembersFromJSON, DeleteFundingMemberResponseDataMembersToJSON } from './DeleteFundingMemberResponseDataMembers.ts';
export interface UpdateFundingMemberResponse {
	data: DeleteFundingMemberResponseDataMembers;
}
export function UpdateFundingMemberResponseFromJSON(json: any): UpdateFundingMemberResponse {
	return UpdateFundingMemberResponseFromJSONTyped(json, false);
}
export function UpdateFundingMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingMemberResponse {
	if (json == null) return json;
	return {
		'data': DeleteFundingMemberResponseDataMembersFromJSON(json['data']),
	};
}
export function UpdateFundingMemberResponseToJSON(value?: UpdateFundingMemberResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteFundingMemberResponseDataMembersToJSON(value.data),
	};
}
