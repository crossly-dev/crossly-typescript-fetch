export interface UpdateWorldExperiencePlacePackageRequest {
	autoUpdate: boolean;
}
export function UpdateWorldExperiencePlacePackageRequestFromJSON(json: any): UpdateWorldExperiencePlacePackageRequest {
	return UpdateWorldExperiencePlacePackageRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlacePackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlacePackageRequest {
	if (json == null) return json;
	return {
		'autoUpdate': json['autoUpdate'],
	};
}
export function UpdateWorldExperiencePlacePackageRequestToJSON(value?: UpdateWorldExperiencePlacePackageRequest | null): any {
	if (value == null) return value;
	return {
		'autoUpdate': value.autoUpdate,
	};
}
