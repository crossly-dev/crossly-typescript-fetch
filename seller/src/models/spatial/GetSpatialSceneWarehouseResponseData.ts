import { GetSpatialSceneWarehouseResponseDataBounds, GetSpatialSceneWarehouseResponseDataBoundsFromJSON, GetSpatialSceneWarehouseResponseDataBoundsToJSON } from './GetSpatialSceneWarehouseResponseDataBounds.ts';
import { GetSpatialSceneWarehouseResponseDataCamera, GetSpatialSceneWarehouseResponseDataCameraFromJSON, GetSpatialSceneWarehouseResponseDataCameraToJSON } from './GetSpatialSceneWarehouseResponseDataCamera.ts';
import { GetSpatialSceneWarehouseResponseDataRacks, GetSpatialSceneWarehouseResponseDataRacksFromJSON, GetSpatialSceneWarehouseResponseDataRacksToJSON } from './GetSpatialSceneWarehouseResponseDataRacks.ts';
import { GetSpatialSceneWarehouseResponseDataRoom, GetSpatialSceneWarehouseResponseDataRoomFromJSON, GetSpatialSceneWarehouseResponseDataRoomToJSON } from './GetSpatialSceneWarehouseResponseDataRoom.ts';
import { GetSpatialSceneWarehouseResponseDataShell, GetSpatialSceneWarehouseResponseDataShellFromJSON, GetSpatialSceneWarehouseResponseDataShellToJSON } from './GetSpatialSceneWarehouseResponseDataShell.ts';
import { GetSpatialSceneWarehouseResponseDataStats, GetSpatialSceneWarehouseResponseDataStatsFromJSON, GetSpatialSceneWarehouseResponseDataStatsToJSON } from './GetSpatialSceneWarehouseResponseDataStats.ts';
import { GetSpatialSceneWarehouseResponseDataZones, GetSpatialSceneWarehouseResponseDataZonesFromJSON, GetSpatialSceneWarehouseResponseDataZonesToJSON } from './GetSpatialSceneWarehouseResponseDataZones.ts';
export interface GetSpatialSceneWarehouseResponseData {
	version: number;
	kind: string;
	zones: Array<GetSpatialSceneWarehouseResponseDataZones>;
	racks: Array<GetSpatialSceneWarehouseResponseDataRacks>;
	bounds: GetSpatialSceneWarehouseResponseDataBounds;
	camera: GetSpatialSceneWarehouseResponseDataCamera;
	room: GetSpatialSceneWarehouseResponseDataRoom;
	shell: GetSpatialSceneWarehouseResponseDataShell;
	stats: GetSpatialSceneWarehouseResponseDataStats;
}
export function GetSpatialSceneWarehouseResponseDataFromJSON(json: any): GetSpatialSceneWarehouseResponseData {
	return GetSpatialSceneWarehouseResponseDataFromJSONTyped(json, false);
}
export function GetSpatialSceneWarehouseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseData {
	if (json == null) return json;
	return {
		'version': json['version'],
		'kind': json['kind'],
		'zones': ((json['zones'] as Array<any>).map(GetSpatialSceneWarehouseResponseDataZonesFromJSON)),
		'racks': ((json['racks'] as Array<any>).map(GetSpatialSceneWarehouseResponseDataRacksFromJSON)),
		'bounds': GetSpatialSceneWarehouseResponseDataBoundsFromJSON(json['bounds']),
		'camera': GetSpatialSceneWarehouseResponseDataCameraFromJSON(json['camera']),
		'room': GetSpatialSceneWarehouseResponseDataRoomFromJSON(json['room']),
		'shell': GetSpatialSceneWarehouseResponseDataShellFromJSON(json['shell']),
		'stats': GetSpatialSceneWarehouseResponseDataStatsFromJSON(json['stats']),
	};
}
export function GetSpatialSceneWarehouseResponseDataToJSON(value?: GetSpatialSceneWarehouseResponseData | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'kind': value.kind,
		'zones': ((value.zones as Array<any>).map(GetSpatialSceneWarehouseResponseDataZonesToJSON)),
		'racks': ((value.racks as Array<any>).map(GetSpatialSceneWarehouseResponseDataRacksToJSON)),
		'bounds': GetSpatialSceneWarehouseResponseDataBoundsToJSON(value.bounds),
		'camera': GetSpatialSceneWarehouseResponseDataCameraToJSON(value.camera),
		'room': GetSpatialSceneWarehouseResponseDataRoomToJSON(value.room),
		'shell': GetSpatialSceneWarehouseResponseDataShellToJSON(value.shell),
		'stats': GetSpatialSceneWarehouseResponseDataStatsToJSON(value.stats),
	};
}
