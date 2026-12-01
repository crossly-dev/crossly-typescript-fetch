export interface CreateBrandingDropRequest {
	name: string;
	config: { [key: string]: any; };
	description?: string | null;
	coverImageUrl?: string | null;
}
export function CreateBrandingDropRequestFromJSON(json: any): CreateBrandingDropRequest {
	return CreateBrandingDropRequestFromJSONTyped(json, false);
}
export function CreateBrandingDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'config': json['config'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
	};
}
export function CreateBrandingDropRequestToJSON(value?: CreateBrandingDropRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'config': value.config,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
	};
}
