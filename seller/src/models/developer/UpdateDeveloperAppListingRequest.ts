export interface UpdateDeveloperAppListingRequest {
	listed: boolean;
}
export function UpdateDeveloperAppListingRequestFromJSON(json: any): UpdateDeveloperAppListingRequest {
	return UpdateDeveloperAppListingRequestFromJSONTyped(json, false);
}
export function UpdateDeveloperAppListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingRequest {
	if (json == null) return json;
	return {
		'listed': json['listed'],
	};
}
export function UpdateDeveloperAppListingRequestToJSON(value?: UpdateDeveloperAppListingRequest | null): any {
	if (value == null) return value;
	return {
		'listed': value.listed,
	};
}
