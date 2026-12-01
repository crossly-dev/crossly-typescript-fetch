export interface ListWorldRoomWantsItem {
	itemId: string;
	wants: number;
}
export function ListWorldRoomWantsItemFromJSON(json: any): ListWorldRoomWantsItem {
	return ListWorldRoomWantsItemFromJSONTyped(json, false);
}
export function ListWorldRoomWantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldRoomWantsItem {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'wants': json['wants'],
	};
}
export function ListWorldRoomWantsItemToJSON(value?: ListWorldRoomWantsItem | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'wants': value.wants,
	};
}
