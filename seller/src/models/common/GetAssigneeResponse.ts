import { GetAssigneeResponseMembers, GetAssigneeResponseMembersFromJSON, GetAssigneeResponseMembersToJSON } from './GetAssigneeResponseMembers.ts';
export interface GetAssigneeResponse {
	members: Array<GetAssigneeResponseMembers>;
}
export function GetAssigneeResponseFromJSON(json: any): GetAssigneeResponse {
	return GetAssigneeResponseFromJSONTyped(json, false);
}
export function GetAssigneeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAssigneeResponse {
	if (json == null) return json;
	return {
		'members': ((json['members'] as Array<any>).map(GetAssigneeResponseMembersFromJSON)),
	};
}
export function GetAssigneeResponseToJSON(value?: GetAssigneeResponse | null): any {
	if (value == null) return value;
	return {
		'members': ((value.members as Array<any>).map(GetAssigneeResponseMembersToJSON)),
	};
}
