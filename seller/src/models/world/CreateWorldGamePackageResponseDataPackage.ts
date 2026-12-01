export interface CreateWorldGamePackageResponseDataPackage {
	id: string;
	slug: string;
	designId: string;
}
export function CreateWorldGamePackageResponseDataPackageFromJSON(json: any): CreateWorldGamePackageResponseDataPackage {
	return CreateWorldGamePackageResponseDataPackageFromJSONTyped(json, false);
}
export function CreateWorldGamePackageResponseDataPackageFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponseDataPackage {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'designId': json['designId'],
	};
}
export function CreateWorldGamePackageResponseDataPackageToJSON(value?: CreateWorldGamePackageResponseDataPackage | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'designId': value.designId,
	};
}
