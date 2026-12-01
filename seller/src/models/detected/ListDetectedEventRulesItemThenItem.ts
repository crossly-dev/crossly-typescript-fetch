export interface ListDetectedEventRulesItemThenItem {
	type: string;
	params?: any | null;
}
export function ListDetectedEventRulesItemThenItemFromJSON(json: any): ListDetectedEventRulesItemThenItem {
	return ListDetectedEventRulesItemThenItemFromJSONTyped(json, false);
}
export function ListDetectedEventRulesItemThenItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItemThenItem {
	if (json == null) return json;
	return {
		'type': json['type'],
		'params': json['params'] ?? undefined,
	};
}
export function ListDetectedEventRulesItemThenItemToJSON(value?: ListDetectedEventRulesItemThenItem | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'params': value.params,
	};
}
