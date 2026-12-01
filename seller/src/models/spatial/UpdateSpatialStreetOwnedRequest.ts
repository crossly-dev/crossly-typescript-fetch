export interface UpdateSpatialStreetOwnedRequest {
	admission: string;
}
export function UpdateSpatialStreetOwnedRequestFromJSON(json: any): UpdateSpatialStreetOwnedRequest {
	return UpdateSpatialStreetOwnedRequestFromJSONTyped(json, false);
}
export function UpdateSpatialStreetOwnedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialStreetOwnedRequest {
	if (json == null) return json;
	return {
		'admission': json['admission'],
	};
}
export function UpdateSpatialStreetOwnedRequestToJSON(value?: UpdateSpatialStreetOwnedRequest | null): any {
	if (value == null) return value;
	return {
		'admission': value.admission,
	};
}
