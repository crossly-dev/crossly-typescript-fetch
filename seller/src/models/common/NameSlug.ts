export interface NameSlug {
	name: string;
	slug: string;
}
export function NameSlugFromJSON(json: any): NameSlug {
	return NameSlugFromJSONTyped(json, false);
}
export function NameSlugFromJSONTyped(json: any, ignoreDiscriminator: boolean): NameSlug {
	if (json == null) return json;
	return {
		'name': json['name'],
		'slug': json['slug'],
	};
}
export function NameSlugToJSON(value?: NameSlug | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'slug': value.slug,
	};
}
