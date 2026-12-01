export interface GetMileagePlaceRouteResponse {
	legMiles?: number | null;
}
export function GetMileagePlaceRouteResponseFromJSON(json: any): GetMileagePlaceRouteResponse {
	return GetMileagePlaceRouteResponseFromJSONTyped(json, false);
}
export function GetMileagePlaceRouteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMileagePlaceRouteResponse {
	if (json == null) return json;
	return {
		'legMiles': json['legMiles'] ?? undefined,
	};
}
export function GetMileagePlaceRouteResponseToJSON(value?: GetMileagePlaceRouteResponse | null): any {
	if (value == null) return value;
	return {
		'legMiles': value.legMiles,
	};
}
