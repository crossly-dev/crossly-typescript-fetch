export interface CreateWorldGamePackageResponseDataVersion {
	id: string;
	semver: string;
	designVersion?: number | null;
	state: string;
}
export function CreateWorldGamePackageResponseDataVersionFromJSON(json: any): CreateWorldGamePackageResponseDataVersion {
	return CreateWorldGamePackageResponseDataVersionFromJSONTyped(json, false);
}
export function CreateWorldGamePackageResponseDataVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponseDataVersion {
	if (json == null) return json;
	return {
		'id': json['id'],
		'semver': json['semver'],
		'designVersion': json['designVersion'] ?? undefined,
		'state': json['state'],
	};
}
export function CreateWorldGamePackageResponseDataVersionToJSON(value?: CreateWorldGamePackageResponseDataVersion | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'semver': value.semver,
		'designVersion': value.designVersion,
		'state': value.state,
	};
}
