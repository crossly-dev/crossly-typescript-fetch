export interface ListCategorySearchItem {
	id: string;
	/** Root-first, ' > '-joined. */
	path: string;
	label: string;
	breadcrumb: Array<string>;
}
export function ListCategorySearchItemFromJSON(json: any): ListCategorySearchItem {
	return ListCategorySearchItemFromJSONTyped(json, false);
}
export function ListCategorySearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCategorySearchItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'path': json['path'],
		'label': json['label'],
		'breadcrumb': json['breadcrumb'],
	};
}
export function ListCategorySearchItemToJSON(value?: ListCategorySearchItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'path': value.path,
		'label': value.label,
		'breadcrumb': value.breadcrumb,
	};
}
