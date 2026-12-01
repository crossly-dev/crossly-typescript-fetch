export interface BuyerHomeResponseDataRoomFloor {
	minX: number;
	maxX: number;
	minZ: number;
	maxZ: number;
}
export function BuyerHomeResponseDataRoomFloorFromJSON(json: any): BuyerHomeResponseDataRoomFloor {
	return BuyerHomeResponseDataRoomFloorFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataRoomFloorFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataRoomFloor {
	if (json == null) return json;
	return {
		'minX': json['minX'],
		'maxX': json['maxX'],
		'minZ': json['minZ'],
		'maxZ': json['maxZ'],
	};
}
export function BuyerHomeResponseDataRoomFloorToJSON(value?: BuyerHomeResponseDataRoomFloor | null): any {
	if (value == null) return value;
	return {
		'minX': value.minX,
		'maxX': value.maxX,
		'minZ': value.minZ,
		'maxZ': value.maxZ,
	};
}
