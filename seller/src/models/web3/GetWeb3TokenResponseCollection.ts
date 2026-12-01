export interface GetWeb3TokenResponseCollection {
	name?: string | null;
	imageUrl?: string | null;
	description?: string | null;
	slug?: string | null;
}
export function GetWeb3TokenResponseCollectionFromJSON(json: any): GetWeb3TokenResponseCollection {
	return GetWeb3TokenResponseCollectionFromJSONTyped(json, false);
}
export function GetWeb3TokenResponseCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3TokenResponseCollection {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'description': json['description'] ?? undefined,
		'slug': json['slug'] ?? undefined,
	};
}
export function GetWeb3TokenResponseCollectionToJSON(value?: GetWeb3TokenResponseCollection | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'imageUrl': value.imageUrl,
		'description': value.description,
		'slug': value.slug,
	};
}
