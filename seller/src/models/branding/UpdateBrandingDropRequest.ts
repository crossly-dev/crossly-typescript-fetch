export interface UpdateBrandingDropRequest {
	name?: string;
	description?: string | null;
	coverImageUrl?: string | null;
	config?: { [key: string]: any; };
}
export function UpdateBrandingDropRequestFromJSON(json: any): UpdateBrandingDropRequest {
	return UpdateBrandingDropRequestFromJSONTyped(json, false);
}
export function UpdateBrandingDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingDropRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'config': json['config'] ?? undefined,
	};
}
export function UpdateBrandingDropRequestToJSON(value?: UpdateBrandingDropRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'config': value.config,
	};
}
