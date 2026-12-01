export interface GetWholesaleCategoryResponseDataItems {
	id: string;
	label: string;
	/** A WholesaleCategoryGroup id. */
	group: string;
}
export function GetWholesaleCategoryResponseDataItemsFromJSON(json: any): GetWholesaleCategoryResponseDataItems {
	return GetWholesaleCategoryResponseDataItemsFromJSONTyped(json, false);
}
export function GetWholesaleCategoryResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCategoryResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'group': json['group'],
	};
}
export function GetWholesaleCategoryResponseDataItemsToJSON(value?: GetWholesaleCategoryResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'group': value.group,
	};
}
