export interface UpdateMileagePlaceRequest {
	name?: string;
	address?: string | null;
	lat?: any | null;
	lng?: any | null;
	isHome?: boolean;
}
export function UpdateMileagePlaceRequestFromJSON(json: any): UpdateMileagePlaceRequest {
	return UpdateMileagePlaceRequestFromJSONTyped(json, false);
}
export function UpdateMileagePlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMileagePlaceRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'address': json['address'] ?? undefined,
		'lat': json['lat'] ?? undefined,
		'lng': json['lng'] ?? undefined,
		'isHome': json['isHome'] ?? undefined,
	};
}
export function UpdateMileagePlaceRequestToJSON(value?: UpdateMileagePlaceRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'address': value.address,
		'lat': value.lat,
		'lng': value.lng,
		'isHome': value.isHome,
	};
}
