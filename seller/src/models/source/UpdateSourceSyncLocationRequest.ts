export interface UpdateSourceSyncLocationRequest {
	locationId: string;
}
export function UpdateSourceSyncLocationRequestFromJSON(json: any): UpdateSourceSyncLocationRequest {
	return UpdateSourceSyncLocationRequestFromJSONTyped(json, false);
}
export function UpdateSourceSyncLocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSourceSyncLocationRequest {
	if (json == null) return json;
	return {
		'locationId': json['locationId'],
	};
}
export function UpdateSourceSyncLocationRequestToJSON(value?: UpdateSourceSyncLocationRequest | null): any {
	if (value == null) return value;
	return {
		'locationId': value.locationId,
	};
}
