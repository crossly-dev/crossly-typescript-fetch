export interface GetInventoryResponsePlatformListingsMeasurements {
	kind: string;
	values: { [key: string]: any; };
}
export function GetInventoryResponsePlatformListingsMeasurementsFromJSON(json: any): GetInventoryResponsePlatformListingsMeasurements {
	return GetInventoryResponsePlatformListingsMeasurementsFromJSONTyped(json, false);
}
export function GetInventoryResponsePlatformListingsMeasurementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryResponsePlatformListingsMeasurements {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'values': json['values'],
	};
}
export function GetInventoryResponsePlatformListingsMeasurementsToJSON(value?: GetInventoryResponsePlatformListingsMeasurements | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'values': value.values,
	};
}
