export interface UpdateBuyerBoardLayoutRequestItems {
	platformListingId: string;
	x: number;
	y: number;
	w: number;
	z: number;
	note?: string;
}
export function UpdateBuyerBoardLayoutRequestItemsFromJSON(json: any): UpdateBuyerBoardLayoutRequestItems {
	return UpdateBuyerBoardLayoutRequestItemsFromJSONTyped(json, false);
}
export function UpdateBuyerBoardLayoutRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerBoardLayoutRequestItems {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'x': json['x'],
		'y': json['y'],
		'w': json['w'],
		'z': json['z'],
		'note': json['note'] ?? undefined,
	};
}
export function UpdateBuyerBoardLayoutRequestItemsToJSON(value?: UpdateBuyerBoardLayoutRequestItems | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'x': value.x,
		'y': value.y,
		'w': value.w,
		'z': value.z,
		'note': value.note,
	};
}
