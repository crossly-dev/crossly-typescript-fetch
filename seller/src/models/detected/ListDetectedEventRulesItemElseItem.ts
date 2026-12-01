export interface ListDetectedEventRulesItemElseItem {
	type: string;
	params?: any | null;
}
export function ListDetectedEventRulesItemElseItemFromJSON(json: any): ListDetectedEventRulesItemElseItem {
	return ListDetectedEventRulesItemElseItemFromJSONTyped(json, false);
}
export function ListDetectedEventRulesItemElseItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItemElseItem {
	if (json == null) return json;
	return {
		'type': json['type'],
		'params': json['params'] ?? undefined,
	};
}
export function ListDetectedEventRulesItemElseItemToJSON(value?: ListDetectedEventRulesItemElseItem | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'params': value.params,
	};
}
