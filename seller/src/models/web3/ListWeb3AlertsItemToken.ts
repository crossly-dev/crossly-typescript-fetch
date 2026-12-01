export interface ListWeb3AlertsItemToken {
	name?: string | null;
	imageUrl?: string | null;
}
export function ListWeb3AlertsItemTokenFromJSON(json: any): ListWeb3AlertsItemToken {
	return ListWeb3AlertsItemTokenFromJSONTyped(json, false);
}
export function ListWeb3AlertsItemTokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AlertsItemToken {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListWeb3AlertsItemTokenToJSON(value?: ListWeb3AlertsItemToken | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'imageUrl': value.imageUrl,
	};
}
