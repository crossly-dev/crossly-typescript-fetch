export interface ListActionLogItemViewTechnical {
	label: string;
	value: string;
}
export function ListActionLogItemViewTechnicalFromJSON(json: any): ListActionLogItemViewTechnical {
	return ListActionLogItemViewTechnicalFromJSONTyped(json, false);
}
export function ListActionLogItemViewTechnicalFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewTechnical {
	if (json == null) return json;
	return {
		'label': json['label'],
		'value': json['value'],
	};
}
export function ListActionLogItemViewTechnicalToJSON(value?: ListActionLogItemViewTechnical | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'value': value.value,
	};
}
