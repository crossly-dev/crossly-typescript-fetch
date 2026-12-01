import { GetSpatialSceneWarehouseResponseDataRoomFloor, GetSpatialSceneWarehouseResponseDataRoomFloorFromJSON, GetSpatialSceneWarehouseResponseDataRoomFloorToJSON } from './GetSpatialSceneWarehouseResponseDataRoomFloor.ts';
/**
 * The room around the racks — same shape as a resolved scene's `room`, so
 * a client that already draws rooms draws this one the same way.
 */
export interface GetSpatialSceneWarehouseResponseDataRoom {
	floor: GetSpatialSceneWarehouseResponseDataRoomFloor;
	ceiling: number;
}
export function GetSpatialSceneWarehouseResponseDataRoomFromJSON(json: any): GetSpatialSceneWarehouseResponseDataRoom {
	return GetSpatialSceneWarehouseResponseDataRoomFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseDataRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataRoom {
	if (json == null) return json;
	return {
		'floor': GetSpatialSceneWarehouseResponseDataRoomFloorFromJSON(json['floor']),
		'ceiling': json['ceiling'],
	};
}
export function GetSpatialSceneWarehouseResponseDataRoomToJSON(value?: GetSpatialSceneWarehouseResponseDataRoom | null): any {
	if (value == null) return value;
	return {
		'floor': GetSpatialSceneWarehouseResponseDataRoomFloorToJSON(value.floor),
		'ceiling': value.ceiling,
	};
}
