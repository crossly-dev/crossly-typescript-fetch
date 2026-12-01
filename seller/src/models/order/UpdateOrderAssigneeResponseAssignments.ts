export interface UpdateOrderAssigneeResponseAssignments {
	id: string;
	assigneeMemberId?: string | null;
}
export function UpdateOrderAssigneeResponseAssignmentsFromJSON(json: any): UpdateOrderAssigneeResponseAssignments {
	return UpdateOrderAssigneeResponseAssignmentsFromJSONTyped(json, false);
}
export function UpdateOrderAssigneeResponseAssignmentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderAssigneeResponseAssignments {
	if (json == null) return json;
	return {
		'id': json['id'],
		'assigneeMemberId': json['assigneeMemberId'] ?? undefined,
	};
}
export function UpdateOrderAssigneeResponseAssignmentsToJSON(value?: UpdateOrderAssigneeResponseAssignments | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'assigneeMemberId': value.assigneeMemberId,
	};
}
