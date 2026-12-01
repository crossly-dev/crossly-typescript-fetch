export interface ListWeb3SalesItemToken {
	name?: string | null;
	imageUrl?: string | null;
	thumbUrl?: string | null;
}
export function ListWeb3SalesItemTokenFromJSON(json: any): ListWeb3SalesItemToken {
	return ListWeb3SalesItemTokenFromJSONTyped(json, false);
}
export function ListWeb3SalesItemTokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SalesItemToken {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'thumbUrl': json['thumbUrl'] ?? undefined,
	};
}
export function ListWeb3SalesItemTokenToJSON(value?: ListWeb3SalesItemToken | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'imageUrl': value.imageUrl,
		'thumbUrl': value.thumbUrl,
	};
}
