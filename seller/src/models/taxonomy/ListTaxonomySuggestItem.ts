export interface ListTaxonomySuggestItem {
	externalId: string;
	name: string;
	level: number;
	/** "Women > Tops > Blouses", root first. */
	breadcrumb: string;
	/** No category under it: what a listing can actually be filed in. */
	leaf: boolean;
}
export function ListTaxonomySuggestItemFromJSON(json: any): ListTaxonomySuggestItem {
	return ListTaxonomySuggestItemFromJSONTyped(json, false);
}
export function ListTaxonomySuggestItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxonomySuggestItem {
	if (json == null) return json;
	return {
		'externalId': json['externalId'],
		'name': json['name'],
		'level': json['level'],
		'breadcrumb': json['breadcrumb'],
		'leaf': json['leaf'],
	};
}
export function ListTaxonomySuggestItemToJSON(value?: ListTaxonomySuggestItem | null): any {
	if (value == null) return value;
	return {
		'externalId': value.externalId,
		'name': value.name,
		'level': value.level,
		'breadcrumb': value.breadcrumb,
		'leaf': value.leaf,
	};
}
