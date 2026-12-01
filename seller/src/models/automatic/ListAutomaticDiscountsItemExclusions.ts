export interface ListAutomaticDiscountsItemExclusions {
	saleItems: boolean;
	listingIds: Array<string>;
	tags: Array<string>;
}
export function ListAutomaticDiscountsItemExclusionsFromJSON(json: any): ListAutomaticDiscountsItemExclusions {
	return ListAutomaticDiscountsItemExclusionsFromJSONTyped(json, false);
}
export function ListAutomaticDiscountsItemExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsItemExclusions {
	if (json == null) return json;
	return {
		'saleItems': json['saleItems'],
		'listingIds': json['listingIds'],
		'tags': json['tags'],
	};
}
export function ListAutomaticDiscountsItemExclusionsToJSON(value?: ListAutomaticDiscountsItemExclusions | null): any {
	if (value == null) return value;
	return {
		'saleItems': value.saleItems,
		'listingIds': value.listingIds,
		'tags': value.tags,
	};
}
