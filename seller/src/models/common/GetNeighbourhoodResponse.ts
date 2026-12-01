import { ListNeighbourhoodsItem, ListNeighbourhoodsItemFromJSON, ListNeighbourhoodsItemToJSON } from './ListNeighbourhoodsItem.ts';
export interface GetNeighbourhoodResponse {
	data: ListNeighbourhoodsItem;
}
export function GetNeighbourhoodResponseFromJSON(json: any): GetNeighbourhoodResponse {
	return GetNeighbourhoodResponseFromJSONTyped(json, false);
}
export function GetNeighbourhoodResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNeighbourhoodResponse {
	if (json == null) return json;
	return {
		'data': ListNeighbourhoodsItemFromJSON(json['data']),
	};
}
export function GetNeighbourhoodResponseToJSON(value?: GetNeighbourhoodResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListNeighbourhoodsItemToJSON(value.data),
	};
}
