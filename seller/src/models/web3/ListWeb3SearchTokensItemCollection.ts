export interface ListWeb3SearchTokensItemCollection {
	name?: string | null;
	slug?: string | null;
	verified: boolean;
}
export function ListWeb3SearchTokensItemCollectionFromJSON(json: any): ListWeb3SearchTokensItemCollection {
	return ListWeb3SearchTokensItemCollectionFromJSONTyped(json, false);
}
export function ListWeb3SearchTokensItemCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SearchTokensItemCollection {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'verified': json['verified'],
	};
}
export function ListWeb3SearchTokensItemCollectionToJSON(value?: ListWeb3SearchTokensItemCollection | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'slug': value.slug,
		'verified': value.verified,
	};
}
