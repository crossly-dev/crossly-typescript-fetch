import { GetSpatialPublicResponseDataProfileItemSize, GetSpatialPublicResponseDataProfileItemSizeFromJSON, GetSpatialPublicResponseDataProfileItemSizeToJSON } from './GetSpatialPublicResponseDataProfileItemSize.ts';
export interface GetSpatialSpaceResponseDataWarehouseUnits {
	key: string;
	label: string;
	model: string;
	size: GetSpatialPublicResponseDataProfileItemSize;
	/**
	 * What this unit contributes to a location code. A rack contributes its
	 * number, a shelf its level. A zone contributes a letter.
	 * 
	 * `null` means the unit is scenery and adds nothing — a workbench or a door
	 * is part of the room without being part of an address.
	 */
	segmentKind?: GetSpatialSpaceResponseDataWarehouseUnitsSegmentKindEnum;
	/** How many children of the next level down it accepts. */
	capacity: number;
}
export enum GetSpatialSpaceResponseDataWarehouseUnitsSegmentKindEnum {
	Bin = 'bin',
	Zone = 'zone',
	Level = 'level',
	Aisle = 'aisle',
	Bay = 'bay'
}
export function GetSpatialSpaceResponseDataWarehouseUnitsFromJSON(json: any): GetSpatialSpaceResponseDataWarehouseUnits {
	return GetSpatialSpaceResponseDataWarehouseUnitsFromJSONTyped(json, false);
}
export function GetSpatialSpaceResponseDataWarehouseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponseDataWarehouseUnits {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'model': json['model'],
		'size': GetSpatialPublicResponseDataProfileItemSizeFromJSON(json['size']),
		'segmentKind': json['segmentKind'] ?? undefined,
		'capacity': json['capacity'],
	};
}
export function GetSpatialSpaceResponseDataWarehouseUnitsToJSON(value?: GetSpatialSpaceResponseDataWarehouseUnits | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'model': value.model,
		'size': GetSpatialPublicResponseDataProfileItemSizeToJSON(value.size),
		'segmentKind': value.segmentKind,
		'capacity': value.capacity,
	};
}
