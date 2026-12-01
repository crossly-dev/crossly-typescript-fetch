export interface UpdateHotspotRequestSpots {
	platformListingId: string;
	x: number;
	y: number;
	label?: string | null;
}
export function UpdateHotspotRequestSpotsFromJSON(json: any): UpdateHotspotRequestSpots {
	return UpdateHotspotRequestSpotsFromJSONTyped(json, false);
}
export function UpdateHotspotRequestSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateHotspotRequestSpots {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'x': json['x'],
		'y': json['y'],
		'label': json['label'] ?? undefined,
	};
}
export function UpdateHotspotRequestSpotsToJSON(value?: UpdateHotspotRequestSpots | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'x': value.x,
		'y': value.y,
		'label': value.label,
	};
}
