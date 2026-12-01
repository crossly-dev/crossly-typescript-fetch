export interface ListStallMineItemBoothTrimmed {
	field: string;
	key: string;
	value: string;
	label: string;
}
export function ListStallMineItemBoothTrimmedFromJSON(json: any): ListStallMineItemBoothTrimmed {
	return ListStallMineItemBoothTrimmedFromJSONTyped(json, false);
}
export function ListStallMineItemBoothTrimmedFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineItemBoothTrimmed {
	if (json == null) return json;
	return {
		'field': json['field'],
		'key': json['key'],
		'value': json['value'],
		'label': json['label'],
	};
}
export function ListStallMineItemBoothTrimmedToJSON(value?: ListStallMineItemBoothTrimmed | null): any {
	if (value == null) return value;
	return {
		'field': value.field,
		'key': value.key,
		'value': value.value,
		'label': value.label,
	};
}
