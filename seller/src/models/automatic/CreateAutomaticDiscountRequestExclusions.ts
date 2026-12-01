export interface CreateAutomaticDiscountRequestExclusions {
	saleItems?: boolean;
	listingIds?: Array<string>;
	tags?: Array<string>;
}
export function CreateAutomaticDiscountRequestExclusionsFromJSON(json: any): CreateAutomaticDiscountRequestExclusions {
	return CreateAutomaticDiscountRequestExclusionsFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountRequestExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestExclusions {
	if (json == null) return json;
	return {
		'saleItems': json['saleItems'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'tags': json['tags'] ?? undefined,
	};
}
export function CreateAutomaticDiscountRequestExclusionsToJSON(value?: CreateAutomaticDiscountRequestExclusions | null): any {
	if (value == null) return value;
	return {
		'saleItems': value.saleItems,
		'listingIds': value.listingIds,
		'tags': value.tags,
	};
}
