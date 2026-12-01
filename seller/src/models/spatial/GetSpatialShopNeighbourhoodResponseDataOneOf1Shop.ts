export interface GetSpatialShopNeighbourhoodResponseDataOneOf1Shop {
	id: string;
	name: string;
	visibility: string;
}
export function GetSpatialShopNeighbourhoodResponseDataOneOf1ShopFromJSON(json: any): GetSpatialShopNeighbourhoodResponseDataOneOf1Shop {
	return GetSpatialShopNeighbourhoodResponseDataOneOf1ShopFromJSONTyped(json, false);
}
export function GetSpatialShopNeighbourhoodResponseDataOneOf1ShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopNeighbourhoodResponseDataOneOf1Shop {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'visibility': json['visibility'],
	};
}
export function GetSpatialShopNeighbourhoodResponseDataOneOf1ShopToJSON(value?: GetSpatialShopNeighbourhoodResponseDataOneOf1Shop | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'visibility': value.visibility,
	};
}
