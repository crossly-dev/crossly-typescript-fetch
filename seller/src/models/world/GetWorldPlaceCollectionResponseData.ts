import { GetSpatialSceneWarehouseResponseDataCamera, GetSpatialSceneWarehouseResponseDataCameraFromJSON, GetSpatialSceneWarehouseResponseDataCameraToJSON } from '../spatial/GetSpatialSceneWarehouseResponseDataCamera.ts';
import { GetSpatialSceneWarehouseResponseDataShell, GetSpatialSceneWarehouseResponseDataShellFromJSON, GetSpatialSceneWarehouseResponseDataShellToJSON } from '../spatial/GetSpatialSceneWarehouseResponseDataShell.ts';
import { GetWorldPlaceCollectionResponseDataPieces, GetWorldPlaceCollectionResponseDataPiecesFromJSON, GetWorldPlaceCollectionResponseDataPiecesToJSON } from './GetWorldPlaceCollectionResponseDataPieces.ts';
import { GetWorldPlaceCollectionResponseDataRoom, GetWorldPlaceCollectionResponseDataRoomFromJSON, GetWorldPlaceCollectionResponseDataRoomToJSON } from './GetWorldPlaceCollectionResponseDataRoom.ts';
import { ListWorldPlaceCollectionsItem, ListWorldPlaceCollectionsItemFromJSON, ListWorldPlaceCollectionsItemToJSON } from './ListWorldPlaceCollectionsItem.ts';
export interface GetWorldPlaceCollectionResponseData {
	version: number;
	kind: string;
	group: ListWorldPlaceCollectionsItem;
	room: GetWorldPlaceCollectionResponseDataRoom;
	shell: GetSpatialSceneWarehouseResponseDataShell;
	camera: GetSpatialSceneWarehouseResponseDataCamera;
	pieces: Array<GetWorldPlaceCollectionResponseDataPieces>;
}
export function GetWorldPlaceCollectionResponseDataFromJSON(json: any): GetWorldPlaceCollectionResponseData {
	return GetWorldPlaceCollectionResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlaceCollectionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceCollectionResponseData {
	if (json == null) return json;
	return {
		'version': json['version'],
		'kind': json['kind'],
		'group': ListWorldPlaceCollectionsItemFromJSON(json['group']),
		'room': GetWorldPlaceCollectionResponseDataRoomFromJSON(json['room']),
		'shell': GetSpatialSceneWarehouseResponseDataShellFromJSON(json['shell']),
		'camera': GetSpatialSceneWarehouseResponseDataCameraFromJSON(json['camera']),
		'pieces': ((json['pieces'] as Array<any>).map(GetWorldPlaceCollectionResponseDataPiecesFromJSON)),
	};
}
export function GetWorldPlaceCollectionResponseDataToJSON(value?: GetWorldPlaceCollectionResponseData | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'kind': value.kind,
		'group': ListWorldPlaceCollectionsItemToJSON(value.group),
		'room': GetWorldPlaceCollectionResponseDataRoomToJSON(value.room),
		'shell': GetSpatialSceneWarehouseResponseDataShellToJSON(value.shell),
		'camera': GetSpatialSceneWarehouseResponseDataCameraToJSON(value.camera),
		'pieces': ((value.pieces as Array<any>).map(GetWorldPlaceCollectionResponseDataPiecesToJSON)),
	};
}
