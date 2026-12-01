export interface CreateRepricingAssignmentRequestScope {
	kind: string;
	listingIds?: Array<string>;
	category?: string;
	savedViewId?: string;
}
export function CreateRepricingAssignmentRequestScopeFromJSON(json: any): CreateRepricingAssignmentRequestScope {
	return CreateRepricingAssignmentRequestScopeFromJSONTyped(json, false);
}
export function CreateRepricingAssignmentRequestScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepricingAssignmentRequestScope {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'listingIds': json['listingIds'] ?? undefined,
		'category': json['category'] ?? undefined,
		'savedViewId': json['savedViewId'] ?? undefined,
	};
}
export function CreateRepricingAssignmentRequestScopeToJSON(value?: CreateRepricingAssignmentRequestScope | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'listingIds': value.listingIds,
		'category': value.category,
		'savedViewId': value.savedViewId,
	};
}
