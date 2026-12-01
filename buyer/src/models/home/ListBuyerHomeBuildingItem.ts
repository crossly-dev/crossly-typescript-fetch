export interface ListBuyerHomeBuildingItem {
	slug: string;
	ownerName: string;
}
export function ListBuyerHomeBuildingItemFromJSON(json: any): ListBuyerHomeBuildingItem {
	return ListBuyerHomeBuildingItemFromJSONTyped(json, false);
}
export function ListBuyerHomeBuildingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHomeBuildingItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'ownerName': json['ownerName'],
	};
}
export function ListBuyerHomeBuildingItemToJSON(value?: ListBuyerHomeBuildingItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'ownerName': value.ownerName,
	};
}
