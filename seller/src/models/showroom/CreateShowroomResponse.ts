import { ListShowroomsItem, ListShowroomsItemFromJSON, ListShowroomsItemToJSON } from './ListShowroomsItem.ts';
export interface CreateShowroomResponse {
	data: ListShowroomsItem;
}
export function CreateShowroomResponseFromJSON(json: any): CreateShowroomResponse {
	return CreateShowroomResponseFromJSONTyped(json, false);
}
export function CreateShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomResponse {
	if (json == null) return json;
	return {
		'data': ListShowroomsItemFromJSON(json['data']),
	};
}
export function CreateShowroomResponseToJSON(value?: CreateShowroomResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListShowroomsItemToJSON(value.data),
	};
}
