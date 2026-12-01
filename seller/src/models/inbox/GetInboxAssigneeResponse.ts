import { GetInboxAssigneeResponseAssignees, GetInboxAssigneeResponseAssigneesFromJSON, GetInboxAssigneeResponseAssigneesToJSON } from './GetInboxAssigneeResponseAssignees.ts';
export interface GetInboxAssigneeResponse {
	assignees: Array<GetInboxAssigneeResponseAssignees>;
}
export function GetInboxAssigneeResponseFromJSON(json: any): GetInboxAssigneeResponse {
	return GetInboxAssigneeResponseFromJSONTyped(json, false);
}
export function GetInboxAssigneeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxAssigneeResponse {
	if (json == null) return json;
	return {
		'assignees': ((json['assignees'] as Array<any>).map(GetInboxAssigneeResponseAssigneesFromJSON)),
	};
}
export function GetInboxAssigneeResponseToJSON(value?: GetInboxAssigneeResponse | null): any {
	if (value == null) return value;
	return {
		'assignees': ((value.assignees as Array<any>).map(GetInboxAssigneeResponseAssigneesToJSON)),
	};
}
