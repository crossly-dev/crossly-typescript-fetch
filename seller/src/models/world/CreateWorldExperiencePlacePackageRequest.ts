export interface CreateWorldExperiencePlacePackageRequest {
	packageId: string;
	version?: number;
	parentId?: string;
	autoUpdate?: boolean;
}
export function CreateWorldExperiencePlacePackageRequestFromJSON(json: any): CreateWorldExperiencePlacePackageRequest {
	return CreateWorldExperiencePlacePackageRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlacePackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageRequest {
	if (json == null) return json;
	return {
		'packageId': json['packageId'],
		'version': json['version'] ?? undefined,
		'parentId': json['parentId'] ?? undefined,
		'autoUpdate': json['autoUpdate'] ?? undefined,
	};
}
export function CreateWorldExperiencePlacePackageRequestToJSON(value?: CreateWorldExperiencePlacePackageRequest | null): any {
	if (value == null) return value;
	return {
		'packageId': value.packageId,
		'version': value.version,
		'parentId': value.parentId,
		'autoUpdate': value.autoUpdate,
	};
}
