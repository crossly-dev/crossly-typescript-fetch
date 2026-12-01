import { ListLocationsItem, ListLocationsItemFromJSON, ListLocationsItemToJSON } from '../location/ListLocationsItem.ts';
export interface LocationResponse {
	data: ListLocationsItem;
}
export function LocationResponseFromJSON(json: any): LocationResponse {
	return LocationResponseFromJSONTyped(json, false);
}
export function LocationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LocationResponse {
	if (json == null) return json;
	return {
		'data': ListLocationsItemFromJSON(json['data']),
	};
}
export function LocationResponseToJSON(value?: LocationResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListLocationsItemToJSON(value.data),
	};
}
