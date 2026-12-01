export interface ListActionLogItemDetailChanges {
	field: string;
}
export function ListActionLogItemDetailChangesFromJSON(json: any): ListActionLogItemDetailChanges {
	return ListActionLogItemDetailChangesFromJSONTyped(json, false);
}
export function ListActionLogItemDetailChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetailChanges {
	if (json == null) return json;
	return {
		'field': json['field'],
	};
}
export function ListActionLogItemDetailChangesToJSON(value?: ListActionLogItemDetailChanges | null): any {
	if (value == null) return value;
	return {
		'field': value.field,
	};
}
