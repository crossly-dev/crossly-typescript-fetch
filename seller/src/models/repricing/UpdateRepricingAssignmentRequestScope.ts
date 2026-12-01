export interface UpdateRepricingAssignmentRequestScope {
	kind: string;
	listingIds?: Array<string>;
	category?: string;
	savedViewId?: string;
}
export function UpdateRepricingAssignmentRequestScopeFromJSON(json: any): UpdateRepricingAssignmentRequestScope {
	return UpdateRepricingAssignmentRequestScopeFromJSONTyped(json, false);
}
export function UpdateRepricingAssignmentRequestScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRepricingAssignmentRequestScope {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'listingIds': json['listingIds'] ?? undefined,
		'category': json['category'] ?? undefined,
		'savedViewId': json['savedViewId'] ?? undefined,
	};
}
export function UpdateRepricingAssignmentRequestScopeToJSON(value?: UpdateRepricingAssignmentRequestScope | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'listingIds': value.listingIds,
		'category': value.category,
		'savedViewId': value.savedViewId,
	};
}
