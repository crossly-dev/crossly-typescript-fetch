export interface UpdateOrderAssigneeByIdResponse {
	id: string;
	assigneeMemberId?: string | null;
	changed: boolean;
}
export function UpdateOrderAssigneeByIdResponseFromJSON(json: any): UpdateOrderAssigneeByIdResponse {
	return UpdateOrderAssigneeByIdResponseFromJSONTyped(json, false);
}
export function UpdateOrderAssigneeByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderAssigneeByIdResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'assigneeMemberId': json['assigneeMemberId'] ?? undefined,
		'changed': json['changed'],
	};
}
export function UpdateOrderAssigneeByIdResponseToJSON(value?: UpdateOrderAssigneeByIdResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'assigneeMemberId': value.assigneeMemberId,
		'changed': value.changed,
	};
}
