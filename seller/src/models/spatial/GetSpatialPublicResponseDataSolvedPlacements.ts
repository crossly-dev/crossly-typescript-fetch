export interface GetSpatialPublicResponseDataSolvedPlacements {
	itemId: string;
	unitId?: string | null;
	containerKey: string;
	containerIndex: number;
	slotIndex: number;
	/** Local position inside the container, metres. */
	position: Array<number>;
	groupPath: Array<string>;
	pinned: boolean;
}
export function GetSpatialPublicResponseDataSolvedPlacementsFromJSON(json: any): GetSpatialPublicResponseDataSolvedPlacements {
	return GetSpatialPublicResponseDataSolvedPlacementsFromJSONTyped(json, false);
}
export function GetSpatialPublicResponseDataSolvedPlacementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataSolvedPlacements {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'unitId': json['unitId'] ?? undefined,
		'containerKey': json['containerKey'],
		'containerIndex': json['containerIndex'],
		'slotIndex': json['slotIndex'],
		'position': json['position'],
		'groupPath': json['groupPath'],
		'pinned': json['pinned'],
	};
}
export function GetSpatialPublicResponseDataSolvedPlacementsToJSON(value?: GetSpatialPublicResponseDataSolvedPlacements | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'unitId': value.unitId,
		'containerKey': value.containerKey,
		'containerIndex': value.containerIndex,
		'slotIndex': value.slotIndex,
		'position': value.position,
		'groupPath': value.groupPath,
		'pinned': value.pinned,
	};
}
