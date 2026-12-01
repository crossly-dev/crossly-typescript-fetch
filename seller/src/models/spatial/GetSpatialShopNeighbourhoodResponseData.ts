import { ListNeighbourhoodsItem, ListNeighbourhoodsItemFromJSON, ListNeighbourhoodsItemToJSON } from '../common/ListNeighbourhoodsItem.ts';
export interface GetSpatialShopNeighbourhoodResponseData {
	shop: any | null;
	home?: any | null;
	suggested?: GetSpatialShopNeighbourhoodResponseDataSuggestedEnum;
	options: Array<ListNeighbourhoodsItem>;
}
export enum GetSpatialShopNeighbourhoodResponseDataSuggestedEnum {
	SneakerRow = 'sneaker-row',
	CardDistrict = 'card-district',
	VintageAlley = 'vintage-alley',
	VinylLane = 'vinyl-lane'
}
export function GetSpatialShopNeighbourhoodResponseDataFromJSON(json: any): GetSpatialShopNeighbourhoodResponseData {
	return GetSpatialShopNeighbourhoodResponseDataFromJSONTyped(json, false);
}
export function GetSpatialShopNeighbourhoodResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopNeighbourhoodResponseData {
	if (json == null) return json;
	return {
		'shop': json['shop'],
		'home': json['home'] ?? undefined,
		'suggested': json['suggested'] ?? undefined,
		'options': ((json['options'] as Array<any>).map(ListNeighbourhoodsItemFromJSON)),
	};
}
export function GetSpatialShopNeighbourhoodResponseDataToJSON(value?: GetSpatialShopNeighbourhoodResponseData | null): any {
	if (value == null) return value;
	return {
		'shop': value.shop,
		'home': value.home,
		'suggested': value.suggested,
		'options': ((value.options as Array<any>).map(ListNeighbourhoodsItemToJSON)),
	};
}
