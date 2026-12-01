export interface CreateWorldGamePackageRestoreResponseData {
	restored: boolean;
	deletedAt: any | null;
}
export function CreateWorldGamePackageRestoreResponseDataFromJSON(json: any): CreateWorldGamePackageRestoreResponseData {
	return CreateWorldGamePackageRestoreResponseDataFromJSONTyped(json, false);
}
export function CreateWorldGamePackageRestoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageRestoreResponseData {
	if (json == null) return json;
	return {
		'restored': json['restored'],
		'deletedAt': json['deletedAt'],
	};
}
export function CreateWorldGamePackageRestoreResponseDataToJSON(value?: CreateWorldGamePackageRestoreResponseData | null): any {
	if (value == null) return value;
	return {
		'restored': value.restored,
		'deletedAt': value.deletedAt,
	};
}
