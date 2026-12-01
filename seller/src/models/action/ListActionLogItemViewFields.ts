export interface ListActionLogItemViewFields {
	label: string;
}
export function ListActionLogItemViewFieldsFromJSON(json: any): ListActionLogItemViewFields {
	return ListActionLogItemViewFieldsFromJSONTyped(json, false);
}
export function ListActionLogItemViewFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewFields {
	if (json == null) return json;
	return {
		'label': json['label'],
	};
}
export function ListActionLogItemViewFieldsToJSON(value?: ListActionLogItemViewFields | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
	};
}
