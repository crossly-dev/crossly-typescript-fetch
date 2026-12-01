export interface GetWorldPlaceBoardResponseDataIndexes {
	slug: string;
	name: string;
	value: number;
	changeBps?: number | null;
	keys: number;
}
export function GetWorldPlaceBoardResponseDataIndexesFromJSON(json: any): GetWorldPlaceBoardResponseDataIndexes {
	return GetWorldPlaceBoardResponseDataIndexesFromJSONTyped(json, false);
}
export function GetWorldPlaceBoardResponseDataIndexesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseDataIndexes {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'value': json['value'],
		'changeBps': json['changeBps'] ?? undefined,
		'keys': json['keys'],
	};
}
export function GetWorldPlaceBoardResponseDataIndexesToJSON(value?: GetWorldPlaceBoardResponseDataIndexes | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'value': value.value,
		'changeBps': value.changeBps,
		'keys': value.keys,
	};
}
