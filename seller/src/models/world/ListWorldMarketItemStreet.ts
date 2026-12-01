export interface ListWorldMarketItemStreet {
	slug: string;
	name: string;
	theme?: string | null;
}
export function ListWorldMarketItemStreetFromJSON(json: any): ListWorldMarketItemStreet {
	return ListWorldMarketItemStreetFromJSONTyped(json, false);
}
export function ListWorldMarketItemStreetFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMarketItemStreet {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'theme': json['theme'] ?? undefined,
	};
}
export function ListWorldMarketItemStreetToJSON(value?: ListWorldMarketItemStreet | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'theme': value.theme,
	};
}
