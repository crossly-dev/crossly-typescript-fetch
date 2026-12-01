export interface UpdateDeveloperAppStoreRequest {
	storefrontId: string;
}
export function UpdateDeveloperAppStoreRequestFromJSON(json: any): UpdateDeveloperAppStoreRequest {
	return UpdateDeveloperAppStoreRequestFromJSONTyped(json, false);
}
export function UpdateDeveloperAppStoreRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppStoreRequest {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'],
	};
}
export function UpdateDeveloperAppStoreRequestToJSON(value?: UpdateDeveloperAppStoreRequest | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
	};
}
