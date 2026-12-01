export interface CreateWorldGamePackagePublishRequest {
	version: string;
}
export function CreateWorldGamePackagePublishRequestFromJSON(json: any): CreateWorldGamePackagePublishRequest {
	return CreateWorldGamePackagePublishRequestFromJSONTyped(json, false);
}
export function CreateWorldGamePackagePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackagePublishRequest {
	if (json == null) return json;
	return {
		'version': json['version'],
	};
}
export function CreateWorldGamePackagePublishRequestToJSON(value?: CreateWorldGamePackagePublishRequest | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
	};
}
