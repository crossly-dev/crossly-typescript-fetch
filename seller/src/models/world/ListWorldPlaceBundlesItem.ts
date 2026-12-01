export interface ListWorldPlaceBundlesItem {
	name?: string | null;
	minItems: number;
	percent: number;
	itemIds?: Array<string> | null;
}
export function ListWorldPlaceBundlesItemFromJSON(json: any): ListWorldPlaceBundlesItem {
	return ListWorldPlaceBundlesItemFromJSONTyped(json, false);
}
export function ListWorldPlaceBundlesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceBundlesItem {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'minItems': json['minItems'],
		'percent': json['percent'],
		'itemIds': json['itemIds'] ?? undefined,
	};
}
export function ListWorldPlaceBundlesItemToJSON(value?: ListWorldPlaceBundlesItem | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'minItems': value.minItems,
		'percent': value.percent,
		'itemIds': value.itemIds,
	};
}
