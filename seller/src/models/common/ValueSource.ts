export interface ValueSource {
	value?: number | null;
	source: ValueSourceSourceEnum;
}
export enum ValueSourceSourceEnum {
	Default = 'default',
	Item = 'item',
	Catalog = 'catalog',
	Profile = 'profile'
}
export function ValueSourceFromJSON(json: any): ValueSource {
	return ValueSourceFromJSONTyped(json, false);
}
export function ValueSourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ValueSource {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'source': json['source'],
	};
}
export function ValueSourceToJSON(value?: ValueSource | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'source': value.source,
	};
}
