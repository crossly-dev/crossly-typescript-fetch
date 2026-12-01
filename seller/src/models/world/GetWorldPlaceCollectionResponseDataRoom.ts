import { GetSpatialSceneWarehouseResponseDataRoomFloor, GetSpatialSceneWarehouseResponseDataRoomFloorFromJSON, GetSpatialSceneWarehouseResponseDataRoomFloorToJSON } from '../spatial/GetSpatialSceneWarehouseResponseDataRoomFloor.ts';
export interface GetWorldPlaceCollectionResponseDataRoom {
	width: number;
	depth: number;
	ceiling: number;
	floor: GetSpatialSceneWarehouseResponseDataRoomFloor;
}
export function GetWorldPlaceCollectionResponseDataRoomFromJSON(json: any): GetWorldPlaceCollectionResponseDataRoom {
	return GetWorldPlaceCollectionResponseDataRoomFromJSONTyped(json, false);
}
export function GetWorldPlaceCollectionResponseDataRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceCollectionResponseDataRoom {
	if (json == null) return json;
	return {
		'width': json['width'],
		'depth': json['depth'],
		'ceiling': json['ceiling'],
		'floor': GetSpatialSceneWarehouseResponseDataRoomFloorFromJSON(json['floor']),
	};
}
export function GetWorldPlaceCollectionResponseDataRoomToJSON(value?: GetWorldPlaceCollectionResponseDataRoom | null): any {
	if (value == null) return value;
	return {
		'width': value.width,
		'depth': value.depth,
		'ceiling': value.ceiling,
		'floor': GetSpatialSceneWarehouseResponseDataRoomFloorToJSON(value.floor),
	};
}
