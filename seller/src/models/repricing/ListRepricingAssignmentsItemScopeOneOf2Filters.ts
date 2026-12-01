export interface ListRepricingAssignmentsItemScopeOneOf2Filters {
	search?: string | null;
	platforms?: Array<string> | null;
	notOnPlatforms?: Array<string> | null;
	labelsAny?: Array<string> | null;
	tagsAny?: Array<string> | null;
	productSetId?: string | null;
}
export function ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSON(json: any): ListRepricingAssignmentsItemScopeOneOf2Filters {
	return ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSONTyped(json, false);
}
export function ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItemScopeOneOf2Filters {
	if (json == null) return json;
	return {
		'search': json['search'] ?? undefined,
		'platforms': json['platforms'] ?? undefined,
		'notOnPlatforms': json['notOnPlatforms'] ?? undefined,
		'labelsAny': json['labelsAny'] ?? undefined,
		'tagsAny': json['tagsAny'] ?? undefined,
		'productSetId': json['productSetId'] ?? undefined,
	};
}
export function ListRepricingAssignmentsItemScopeOneOf2FiltersToJSON(value?: ListRepricingAssignmentsItemScopeOneOf2Filters | null): any {
	if (value == null) return value;
	return {
		'search': value.search,
		'platforms': value.platforms,
		'notOnPlatforms': value.notOnPlatforms,
		'labelsAny': value.labelsAny,
		'tagsAny': value.tagsAny,
		'productSetId': value.productSetId,
	};
}
