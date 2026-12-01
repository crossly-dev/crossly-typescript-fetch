export interface UpdateWorldPackageRequest {
	name?: string;
	description?: string;
}
export function UpdateWorldPackageRequestFromJSON(json: any): UpdateWorldPackageRequest {
	return UpdateWorldPackageRequestFromJSONTyped(json, false);
}
export function UpdateWorldPackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPackageRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
	};
}
export function UpdateWorldPackageRequestToJSON(value?: UpdateWorldPackageRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
	};
}
