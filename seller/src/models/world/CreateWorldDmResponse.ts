import { GetWorldDmItem, GetWorldDmItemFromJSON, GetWorldDmItemToJSON } from './GetWorldDmItem.ts';
export interface CreateWorldDmResponse {
	data: GetWorldDmItem;
}
export function CreateWorldDmResponseFromJSON(json: any): CreateWorldDmResponse {
	return CreateWorldDmResponseFromJSONTyped(json, false);
}
export function CreateWorldDmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDmResponse {
	if (json == null) return json;
	return {
		'data': GetWorldDmItemFromJSON(json['data']),
	};
}
export function CreateWorldDmResponseToJSON(value?: CreateWorldDmResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldDmItemToJSON(value.data),
	};
}
