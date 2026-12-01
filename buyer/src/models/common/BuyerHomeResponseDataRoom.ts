import { BuyerHomeResponseDataRoomFloor, BuyerHomeResponseDataRoomFloorFromJSON, BuyerHomeResponseDataRoomFloorToJSON } from './BuyerHomeResponseDataRoomFloor.ts';
export interface BuyerHomeResponseDataRoom {
	floor: BuyerHomeResponseDataRoomFloor;
	ceiling: number;
	/** Where you arrive (by the door, front wall), and what you look at. */
	spawn: Array<number>;
	target: Array<number>;
	/** Kept clear of furniture so nobody arrives inside a sofa. */
	doorClear: number;
}
export function BuyerHomeResponseDataRoomFromJSON(json: any): BuyerHomeResponseDataRoom {
	return BuyerHomeResponseDataRoomFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataRoom {
	if (json == null) return json;
	return {
		'floor': BuyerHomeResponseDataRoomFloorFromJSON(json['floor']),
		'ceiling': json['ceiling'],
		'spawn': json['spawn'],
		'target': json['target'],
		'doorClear': json['doorClear'],
	};
}
export function BuyerHomeResponseDataRoomToJSON(value?: BuyerHomeResponseDataRoom | null): any {
	if (value == null) return value;
	return {
		'floor': BuyerHomeResponseDataRoomFloorToJSON(value.floor),
		'ceiling': value.ceiling,
		'spawn': value.spawn,
		'target': value.target,
		'doorClear': value.doorClear,
	};
}
