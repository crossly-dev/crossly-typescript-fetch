import { ListWorldDecorStreetsItem, ListWorldDecorStreetsItemFromJSON, ListWorldDecorStreetsItemToJSON } from '../world/ListWorldDecorStreetsItem.ts';
export interface GetSpatialStreetDecorResponse {
	data: ListWorldDecorStreetsItem;
}
export function GetSpatialStreetDecorResponseFromJSON(json: any): GetSpatialStreetDecorResponse {
	return GetSpatialStreetDecorResponseFromJSONTyped(json, false);
}
export function GetSpatialStreetDecorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetDecorResponse {
	if (json == null) return json;
	return {
		'data': ListWorldDecorStreetsItemFromJSON(json['data']),
	};
}
export function GetSpatialStreetDecorResponseToJSON(value?: GetSpatialStreetDecorResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldDecorStreetsItemToJSON(value.data),
	};
}
