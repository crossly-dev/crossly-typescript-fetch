export interface ListSpatialStaffingItem {
	wagePaidThrough?: string | null;
	sceneId: string;
	name: string;
	kind: string;
	wageWeeklyCents?: number | null;
}
export function ListSpatialStaffingItemFromJSON(json: any): ListSpatialStaffingItem {
	return ListSpatialStaffingItemFromJSONTyped(json, false);
}
export function ListSpatialStaffingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialStaffingItem {
	if (json == null) return json;
	return {
		'wagePaidThrough': json['wagePaidThrough'] ?? undefined,
		'sceneId': json['sceneId'],
		'name': json['name'],
		'kind': json['kind'],
		'wageWeeklyCents': json['wageWeeklyCents'] ?? undefined,
	};
}
export function ListSpatialStaffingItemToJSON(value?: ListSpatialStaffingItem | null): any {
	if (value == null) return value;
	return {
		'wagePaidThrough': value.wagePaidThrough,
		'sceneId': value.sceneId,
		'name': value.name,
		'kind': value.kind,
		'wageWeeklyCents': value.wageWeeklyCents,
	};
}
