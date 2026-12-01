export interface ListInventoryUnitsItemIdentifiers {
	namespace: string;
	value: string;
	source: string;
	recordedAt: Date;
	strength: ListInventoryUnitsItemIdentifiersStrengthEnum;
}
export enum ListInventoryUnitsItemIdentifiersStrengthEnum {
	Strong = 'strong',
	Good = 'good',
	Weak = 'weak'
}
export function ListInventoryUnitsItemIdentifiersFromJSON(json: any): ListInventoryUnitsItemIdentifiers {
	return ListInventoryUnitsItemIdentifiersFromJSONTyped(json, false);
}
export function ListInventoryUnitsItemIdentifiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryUnitsItemIdentifiers {
	if (json == null) return json;
	return {
		'namespace': json['namespace'],
		'value': json['value'],
		'source': json['source'],
		'recordedAt': (new Date(json['recordedAt'])),
		'strength': json['strength'],
	};
}
export function ListInventoryUnitsItemIdentifiersToJSON(value?: ListInventoryUnitsItemIdentifiers | null): any {
	if (value == null) return value;
	return {
		'namespace': value.namespace,
		'value': value.value,
		'source': value.source,
		'recordedAt': (value.recordedAt.toISOString()),
		'strength': value.strength,
	};
}
