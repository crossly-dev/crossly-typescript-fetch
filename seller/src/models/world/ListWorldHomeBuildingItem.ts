export interface ListWorldHomeBuildingItem {
	slug: string;
	ownerName: string;
}
export function ListWorldHomeBuildingItemFromJSON(json: any): ListWorldHomeBuildingItem {
	return ListWorldHomeBuildingItemFromJSONTyped(json, false);
}
export function ListWorldHomeBuildingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldHomeBuildingItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'ownerName': json['ownerName'],
	};
}
export function ListWorldHomeBuildingItemToJSON(value?: ListWorldHomeBuildingItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'ownerName': value.ownerName,
	};
}
