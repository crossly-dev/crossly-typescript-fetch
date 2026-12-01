export interface UpdateShowroomRequestPlacements {
	fixtureId: string;
	unit: number;
	slot: number;
	itemId: string;
	unitId: string | null;
}
export function UpdateShowroomRequestPlacementsFromJSON(json: any): UpdateShowroomRequestPlacements {
	return UpdateShowroomRequestPlacementsFromJSONTyped(json, false);
}
export function UpdateShowroomRequestPlacementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestPlacements {
	if (json == null) return json;
	return {
		'fixtureId': json['fixtureId'],
		'unit': json['unit'],
		'slot': json['slot'],
		'itemId': json['itemId'],
		'unitId': json['unitId'],
	};
}
export function UpdateShowroomRequestPlacementsToJSON(value?: UpdateShowroomRequestPlacements | null): any {
	if (value == null) return value;
	return {
		'fixtureId': value.fixtureId,
		'unit': value.unit,
		'slot': value.slot,
		'itemId': value.itemId,
		'unitId': value.unitId,
	};
}
